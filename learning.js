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
        let html = `<div class="concept-card">`;

        // Frayer model if vocabulary warmup required
        let showPracticeBtn = true;
        if (this.studentState.state.vocabularyWarmupRequired) {
            showPracticeBtn = false; // Hide until warmup is completed
            // Basic data for the Frayer model depending on the track/skill
            let vocabTerms = [];
            if (this.currentTrackId === 'red') {
                vocabTerms = [
                    { t: "Definition", v: "The position of a digit in a number." },
                    { t: "Examples", v: "Hundreds, Tens, Units" },
                    { t: "Characteristics", v: "Determines the value" }
                ];
            } else if (this.currentTrackId === 'blue') {
                vocabTerms = [
                    { t: "Definition", v: "A mathematical process like adding." },
                    { t: "Examples", v: "+, -, x, /" },
                    { t: "Characteristics", v: "Combines or separates numbers" }
                ];
            } else if (this.currentTrackId === 'green') {
                vocabTerms = [
                    { t: "Definition", v: "A part of a whole." },
                    { t: "Examples", v: "1/2, 3/4" },
                    { t: "Characteristics", v: "Has a numerator and denominator" }
                ];
            } else {
                 vocabTerms = [
                    { t: "Definition", v: "A whole number, positive or negative." },
                    { t: "Examples", v: "-3, 0, 5" },
                    { t: "Characteristics", v: "No fractions or decimals" }
                ];
            }

            // Shuffle them for the user to select
            let shuffledTerms = [...vocabTerms].sort(() => 0.5 - Math.random());

            html += `
                <div class="frayer-model-warmup">
                    <p style="text-align:center; font-weight:bold; margin-bottom: 10px;">Mandatory Warm-up: Match the terms to the Frayer Model boxes to proceed.</p>
                    <div class="frayer-choices" style="display:flex; justify-content:space-around; margin-bottom:15px;">
                        ${shuffledTerms.map((t, i) => `<button class="frayer-choice-btn btn-secondary" data-val="${t.v}" data-target="${t.t}">${t.v}</button>`).join('')}
                    </div>
                    <div class="frayer-model">
                        <svg viewBox="0 0 400 300" width="100%" height="auto">
                            <rect x="10" y="10" width="380" height="280" fill="none" stroke="#333" stroke-width="2"/>
                            <line x1="200" y1="10" x2="200" y2="290" stroke="#333" stroke-width="2"/>
                            <line x1="10" y1="150" x2="390" y2="150" stroke="#333" stroke-width="2"/>
                            <ellipse cx="200" cy="150" rx="60" ry="40" fill="#fff" stroke="#333" stroke-width="2"/>
                            <text x="200" y="155" text-anchor="middle" font-weight="bold">${skill.title}</text>

                            <!-- Clickable targets -->
                            <rect id="fm-target-Definition" x="20" y="20" width="170" height="120" fill="rgba(0,123,255,0.1)" stroke="#007bff" stroke-dasharray="5,5" style="cursor:pointer;"/>
                            <text x="105" y="40" text-anchor="middle" font-weight="bold">Definition</text>
                            <text id="fm-text-Definition" x="105" y="80" text-anchor="middle" font-size="12" fill="#555">Tap to place...</text>

                            <rect id="fm-target-Characteristics" x="210" y="20" width="170" height="120" fill="rgba(0,123,255,0.1)" stroke="#007bff" stroke-dasharray="5,5" style="cursor:pointer;"/>
                            <text x="295" y="40" text-anchor="middle" font-weight="bold">Characteristics</text>
                            <text id="fm-text-Characteristics" x="295" y="80" text-anchor="middle" font-size="12" fill="#555">Tap to place...</text>

                            <rect id="fm-target-Examples" x="20" y="160" width="170" height="120" fill="rgba(0,123,255,0.1)" stroke="#007bff" stroke-dasharray="5,5" style="cursor:pointer;"/>
                            <text x="105" y="180" text-anchor="middle" font-weight="bold">Examples</text>
                            <text id="fm-text-Examples" x="105" y="220" text-anchor="middle" font-size="12" fill="#555">Tap to place...</text>
                        </svg>
                    </div>
                </div>
            `;
        }

        html += `
            <div class="concept-visual-section">
                ${skill.conceptVisual}
            </div>
            <button id="btn-start-practice" class="btn-primary ${showPracticeBtn ? '' : 'hidden'}" style="margin-top:20px;">Start Practice</button>
        </div>`;

        container.innerHTML = html;

        // Frayer Model Logic
        if (this.studentState.state.vocabularyWarmupRequired) {
            let selectedChoiceBtn = null;
            let matchesFound = 0;

            document.querySelectorAll('.frayer-choice-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.frayer-choice-btn').forEach(b => b.style.backgroundColor = '');
                    selectedChoiceBtn = e.target;
                    selectedChoiceBtn.style.backgroundColor = '#0056b3';
                });
            });

            ['Definition', 'Characteristics', 'Examples'].forEach(targetType => {
                const targetRect = document.getElementById(`fm-target-${targetType}`);
                if (targetRect) {
                    targetRect.addEventListener('click', () => {
                        if (selectedChoiceBtn) {
                            if (selectedChoiceBtn.dataset.target === targetType) {
                                document.getElementById(`fm-text-${targetType}`).textContent = selectedChoiceBtn.dataset.val;
                                document.getElementById(`fm-text-${targetType}`).setAttribute('fill', 'green');
                                targetRect.setAttribute('stroke', 'green');
                                selectedChoiceBtn.style.display = 'none';
                                selectedChoiceBtn = null;
                                matchesFound++;
                                if (matchesFound === 3) {
                                    document.getElementById('btn-start-practice').classList.remove('hidden');
                                    alert("Warm-up complete! You may now begin practice.");
                                }
                            } else {
                                // Wrong match
                                targetRect.setAttribute('stroke', 'red');
                                setTimeout(() => targetRect.setAttribute('stroke', '#007bff'), 500);
                            }
                        }
                    });
                }
            });
        }

        document.getElementById('btn-start-practice').addEventListener('click', () => {
            container.innerHTML = '';
            aArea.style.display = 'block';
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
                fContainer.innerHTML = `<div style="color:red; margin-bottom:10px;">Still incorrect. Look at this visual:</div>
                                        <div class="visual-hint">
                                            <svg width="200" height="50">
                                                <rect width="200" height="40" fill="#f8d7da" stroke="#dc3545"/>
                                                <text x="100" y="25" text-anchor="middle" fill="#dc3545" font-weight="bold">Review the Concept</text>
                                            </svg>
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
