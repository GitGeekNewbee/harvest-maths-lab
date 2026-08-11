class LearningEngine {
    constructor(studentState, updateDisplayCallback) {
        this.studentState = studentState;
        this.updateDisplayCallback = updateDisplayCallback;
        this.currentTrackId = null;
        this.currentSkillIndex = 0;
        this.sessionStartTime = null;
        this.consecutiveCorrect = 0;
        this.questionsCompleted = 0;
        this.currentQuestion = null;
        this.attemptsOnCurrent = 0;
        this.isMasteryGate = false;

    }

    startTrack(trackId) {
        this.currentTrackId = trackId;
        this.currentSkillIndex = 0; // Start at first skill
        this.studentState.state.currentTrack = trackId;
        this.studentState.saveState();
        this.startSkill();
    }

    startSkill() {
        const track = CURRICULUM[this.currentTrackId];
        if (this.currentSkillIndex >= track.skills.length) {
            // Unlocking logic handled in generateNextQuestion
            return;
        }

        const skill = track.skills[this.currentSkillIndex];
        this.studentState.state.currentSkill = skill.id;
        this.studentState.saveState();
        this.sessionStartTime = Date.now();
        this.consecutiveCorrect = 0;
        this.questionsCompleted = 0;
        this.isMasteryGate = false;

        document.getElementById('learning-title').textContent = `${track.name}: ${skill.title}`;
        this.renderConceptCard(skill);
    }

    renderConceptCard(skill) {
        const container = document.getElementById('concept-card-container');
        const qContainer = document.getElementById('question-container');
        const aArea = document.getElementById('learning-answer-area');
        const fContainer = document.getElementById('feedback-container');

        qContainer.innerHTML = '';
        aArea.style.display = 'none';
        fContainer.innerHTML = '';
        document.getElementById('custom-numpad').classList.add('hidden');

        // Build Concept Card UI
        let currentStep = 0;
        const totalSteps = skill.conceptVisual.length;

        const renderConceptStep = () => {
            let html = `<div class="concept-card">`;
            html += `<div class="concept-visual-section">`;

            // Render steps up to currentStep
            for (let i = 0; i <= currentStep; i++) {
                html += skill.conceptVisual[i];
            }

            html += `</div>`;

            if (currentStep < totalSteps - 1) {
                html += `<button id="btn-next-step" class="btn-secondary" style="margin-top:20px;">Next Step</button>`;
            } else {
                html += `<button id="btn-start-worked-example" class="btn-primary" style="margin-top:20px;">Start Worked Example</button>`;
            }

            html += `</div>`;
            container.innerHTML = html;

            if (currentStep < totalSteps - 1) {
                document.getElementById('btn-next-step').addEventListener('click', () => {
                    currentStep++;
                    renderConceptStep();
                });
            } else {
                document.getElementById('btn-start-worked-example').addEventListener('click', () => {
                    this.startWorkedExample();
                });
            }
        };

        renderConceptStep();
    }

    startWorkedExample() {
        const container = document.getElementById('concept-card-container');
        container.innerHTML = '';
        const qContainer = document.getElementById('question-container');
        document.getElementById('feedback-container').innerHTML = '';

        // Generate a question for the worked example
        const workedExampleQ = ContentGenerator.generateQuestion(this.studentState.state.currentSkill);

        let qText = workedExampleQ.q;
        if (workedExampleQ.isFraction && qText.includes('/')) {
             qText = qText.replace(/(\d+)\/(\d+)/g, '<span class="fraction-display"><span class="fraction-numerator">$1</span><span class="fraction-denominator">$2</span></span>');
        }

        let aText = workedExampleQ.a;
        if (workedExampleQ.isFraction && aText.includes('/')) {
             aText = aText.replace(/(\d+)\/(\d+)/g, '<span class="fraction-display"><span class="fraction-numerator">$1</span><span class="fraction-denominator">$2</span></span>');
        }

        qContainer.innerHTML = `
            <div class="worked-example-box" style="background:#e9ecef; padding:20px; border-radius:8px; border:1px solid #ccc;">
                <h3 style="color:#007bff; margin-bottom:15px;">Worked Example</h3>
                <div class="practice-question">${qText}</div>
                <div class="worked-example-solution" style="margin-top:15px; font-size:1.2rem;">
                    <strong>Solution:</strong> ${workedExampleQ.solution}
                </div>
                <div class="worked-example-answer" style="margin-top:10px; font-weight:bold; font-size:1.5rem; color:#28a745;">
                    Answer: ${aText}
                </div>
                <button id="btn-understand-start" class="btn-primary" style="margin-top:20px;">I Understand - Start Practice</button>
            </div>
        `;

        document.getElementById('btn-understand-start').addEventListener('click', () => {
            qContainer.innerHTML = '';
            document.getElementById('learning-answer-area').style.display = 'block';
            document.getElementById('custom-numpad').classList.remove('hidden');
            this.generateNextQuestion();
        });
    }

    generateNextQuestion() {
        // Check stuck timer (> 12 mins)
        if (Date.now() - this.sessionStartTime > 12 * 60 * 1000) {
            this.studentState.setFlag('stuck12Mins', this.studentState.state.currentSkill);
        }

        if (this.questionsCompleted >= 5 && !this.isMasteryGate) {
            this.isMasteryGate = true;
            this.consecutiveCorrect = 0; // reset for gate
            alert("Entering Mastery Gate! Get 3 right in a row to pass.");
        }

        if (this.isMasteryGate && this.consecutiveCorrect >= 3) {
            this.studentState.addXP(50);
            this.updateBridge();
            alert("Skill Mastered! +50 XP");
            this.currentSkillIndex++;

            // Check if track is completed
            const track = CURRICULUM[this.currentTrackId];
            if (this.currentSkillIndex >= track.skills.length) {
                alert("Track Completed!");
                // Unlock the next track
                const tracks = ['red', 'blue', 'green', 'yellow'];
                const currentIdx = tracks.indexOf(this.currentTrackId);
                if (currentIdx < tracks.length - 1) {
                    const nextTrack = tracks[currentIdx + 1];
                    this.studentState.unlockTrack(nextTrack);
                    alert(`Unlocked the ${nextTrack} track!`);
                    if (window.updateTrackMenu) window.updateTrackMenu();
                }

                document.getElementById('btn-back-tracks').click();
                return;
            } else {
                this.startSkill();
            }
            return;
        }

        this.currentQuestion = ContentGenerator.generateQuestion(this.studentState.state.currentSkill);
        this.attemptsOnCurrent = 0;

        const qContainer = document.getElementById('question-container');
        document.getElementById('feedback-container').innerHTML = '';

        let qText = this.currentQuestion.q;
        if (this.currentQuestion.isFraction && qText.includes('/')) {
             qText = qText.replace(/(\d+)\/(\d+)/g, '<span class="fraction-display"><span class="fraction-numerator">$1</span><span class="fraction-denominator">$2</span></span>');
        }

        qContainer.innerHTML = `<div class="practice-question">${qText}</div>`;
        if (this.isMasteryGate) {
            qContainer.innerHTML += `<div class="gate-status">Mastery Gate: ${this.consecutiveCorrect} / 3</div>`;
        }

        this.updateDisplayCallback(this.currentQuestion.isFraction);
    }

    checkAnswer(userAnswer) {
        if (!this.currentQuestion) return;

        const isCorrect = (userAnswer === this.currentQuestion.a);
        const fContainer = document.getElementById('feedback-container');

        if (isCorrect) {
            fContainer.innerHTML = `<div style="color:green; font-weight:bold; font-size:1.5rem;">Correct!</div>`;

            if (this.attemptsOnCurrent === 0) {
                this.consecutiveCorrect++;
                if (!this.isMasteryGate) this.studentState.addXP(10);
            } else {
                this.consecutiveCorrect = 0;
                if (!this.isMasteryGate) this.studentState.addXP(25); // self-correction
            }

            this.questionsCompleted++;
            this.updateBridge();

            setTimeout(() => this.generateNextQuestion(), 1500);

        } else {
            this.attemptsOnCurrent++;
            this.consecutiveCorrect = 0; // reset on wrong

            if (this.attemptsOnCurrent === 1) {
                fContainer.innerHTML = `<div style="color:red; margin-bottom:10px;">Not quite.</div>
                                        <div class="hint-text">Hint: ${this.currentQuestion.hint}</div>`;
            } else if (this.attemptsOnCurrent === 2) {
                const track = CURRICULUM[this.currentTrackId];
                const skill = track.skills[this.currentSkillIndex];
                fContainer.innerHTML = `<div style="color:red; margin-bottom:10px;">Still incorrect. Let's review the concept steps:</div>
                                        <div class="visual-hint concept-visual-section" style="text-align:left; font-size:0.9em; background:#fff3cd; border:1px solid #ffeeba; padding:10px; border-radius:5px;">
                                            ${skill.conceptVisual.join('')}
                                        </div>`;
            } else {
                // Attempt 3 Logic
                fContainer.innerHTML = `<div style="color:red; font-weight:bold;">Question locked. Flag sent to facilitator. Generating new question...</div>`;
                this.studentState.setFlag('attempt3', this.studentState.state.currentSkill);

                // Disable input briefly
                document.getElementById('learning-answer-area').style.opacity = '0.5';

                setTimeout(() => {
                    document.getElementById('learning-answer-area').style.opacity = '1';
                    this.generateNextQuestion();
                }, 3000);
            }
        }
    }

    updateBridge() {
        const unlocked = this.studentState.state.tracksUnlocked;

        if (unlocked.red) document.getElementById('pillar-red').setAttribute('fill', '#dc3545');
        if (unlocked.blue) document.getElementById('pillar-blue').setAttribute('fill', '#007bff');
        if (unlocked.green) document.getElementById('pillar-green').setAttribute('fill', '#28a745');
        if (unlocked.yellow) document.getElementById('pillar-yellow').setAttribute('fill', '#ffc107');

        // Calculate progress based on unlocked tracks
        let progress = 0;
        if (unlocked.red) progress = 100;
        if (unlocked.blue) progress = 200;
        if (unlocked.green) progress = 300;
        if (unlocked.yellow) progress = 400;

        const bridgeSvg = document.getElementById('math-bridge-svg');

        // Remove old segments if they exist to redraw correctly
        document.querySelectorAll('.bridge-segment').forEach(el => el.remove());

        // Draw colored segments
        if (unlocked.red) {
            const l1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            l1.setAttribute("class", "bridge-segment");
            l1.setAttribute("x1", "0"); l1.setAttribute("y1", "40"); l1.setAttribute("x2", "100"); l1.setAttribute("y2", "40");
            l1.setAttribute("stroke", "#dc3545"); l1.setAttribute("stroke-width", "6");
            bridgeSvg.appendChild(l1);
        }
        if (unlocked.blue) {
            const l2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            l2.setAttribute("class", "bridge-segment");
            l2.setAttribute("x1", "100"); l2.setAttribute("y1", "40"); l2.setAttribute("x2", "200"); l2.setAttribute("y2", "40");
            l2.setAttribute("stroke", "#007bff"); l2.setAttribute("stroke-width", "6");
            bridgeSvg.appendChild(l2);
        }
        if (unlocked.green) {
            const l3 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            l3.setAttribute("class", "bridge-segment");
            l3.setAttribute("x1", "200"); l3.setAttribute("y1", "40"); l3.setAttribute("x2", "300"); l3.setAttribute("y2", "40");
            l3.setAttribute("stroke", "#28a745"); l3.setAttribute("stroke-width", "6");
            bridgeSvg.appendChild(l3);
        }
        if (unlocked.yellow) {
            const l4 = document.createElementNS("http://www.w3.org/2000/svg", "line");
            l4.setAttribute("class", "bridge-segment");
            l4.setAttribute("x1", "300"); l4.setAttribute("y1", "40"); l4.setAttribute("x2", "400"); l4.setAttribute("y2", "40");
            l4.setAttribute("stroke", "#ffc107"); l4.setAttribute("stroke-width", "6");
            bridgeSvg.appendChild(l4);
        }
    }
}
