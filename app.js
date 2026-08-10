// Setup basic initialization logic
document.addEventListener('DOMContentLoaded', () => {
    console.log("Harvest Maths Lab initialized.");

    const studentState = new StudentStorage();
    let learningEngine = null; // initialized after

    // Numpad Logic Placeholder
    const numpad = document.getElementById('custom-numpad');
    const answerDisplay = document.getElementById('answer-display');
    const learningAnswerDisplay = document.getElementById('learning-answer-display');

    let currentInput = "";
    let isFractionMode = false;
    let fractionState = { numerator: "", denominator: "", activePart: "numerator" };

    function updateDisplay(targetDisplay) {
        if (isFractionMode) {
            targetDisplay.innerHTML = `
                <div class="fraction-input-container">
                    <div class="fraction-input-box ${fractionState.activePart === 'numerator' ? 'active' : ''}">${fractionState.numerator}</div>
                    <div class="fraction-divider"></div>
                    <div class="fraction-input-box ${fractionState.activePart === 'denominator' ? 'active' : ''}">${fractionState.denominator}</div>
                </div>
            `;
        } else {
            targetDisplay.textContent = currentInput;
        }
    }

    document.querySelectorAll('.num-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.target.dataset.val;
            const action = e.target.dataset.action;

            // Determine active display based on visible screen
            const activeDisplay = document.getElementById('screen-screener').classList.contains('active') ? answerDisplay : learningAnswerDisplay;

            if (val !== undefined) {
                if (isFractionMode) {
                    if (fractionState.activePart === 'numerator') {
                        fractionState.numerator += val;
                    } else {
                        fractionState.denominator += val;
                    }
                } else {
                    currentInput += val;
                }
            } else if (action === 'backspace') {
                 if (isFractionMode) {
                    if (fractionState.activePart === 'numerator') {
                        fractionState.numerator = fractionState.numerator.slice(0, -1);
                    } else {
                        fractionState.denominator = fractionState.denominator.slice(0, -1);
                        if (fractionState.denominator === "") {
                             // Allow switching back to numerator if denominator is empty and backspace is pressed
                             fractionState.activePart = 'numerator';
                        }
                    }
                 } else {
                    currentInput = currentInput.slice(0, -1);
                 }
            } else if (action === 'fraction') {
                if (!isFractionMode) {
                    isFractionMode = true;
                    fractionState = { numerator: currentInput, denominator: "", activePart: "denominator" };
                    currentInput = "";
                } else {
                     // Toggle active part
                     fractionState.activePart = fractionState.activePart === 'numerator' ? 'denominator' : 'numerator';
                }
            } else if (action === 'enter') {
                let ans = isFractionMode ? `${fractionState.numerator}/${fractionState.denominator}` : currentInput;
                console.log("Submit:", ans);
                if (document.getElementById('screen-screener').classList.contains('active')) {
                    handleScreenerSubmit();
                } else if (document.getElementById('screen-learning').classList.contains('active')) {
                     if (learningEngine) learningEngine.checkAnswer(ans);
                }
            }

            updateDisplay(activeDisplay);
        });
    });

    // Initialize Learning Engine
    learningEngine = new LearningEngine(studentState, (expectFraction) => {
        isFractionMode = expectFraction;
        currentInput = "";
        fractionState = { numerator: "", denominator: "", activePart: "numerator" };
        updateDisplay(learningAnswerDisplay);
        document.getElementById('xp-value').textContent = studentState.state.xp;
    });

    // Hook up Track buttons
    document.querySelectorAll('.track-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if(e.currentTarget.classList.contains('locked')) return;
            let trackId = 'red';
            if(e.currentTarget.classList.contains('track-blue')) trackId = 'blue';
            if(e.currentTarget.classList.contains('track-green')) trackId = 'green';
            if(e.currentTarget.classList.contains('track-yellow')) trackId = 'yellow';

            switchScreen('screen-learning');
            learningEngine.startTrack(trackId);
        });
    });

    // Handle Student Name Logic
    const nameInput = document.getElementById('student-name-input');
    const saveNameBtn = document.getElementById('btn-save-name');
    const welcomeActionContainer = document.getElementById('welcome-action-container');
    const nameDisplayHeader = document.getElementById('student-name-display');
    const nameDisplayWelcome = document.getElementById('welcome-name-display');

    function initializeName() {
        if (studentState.state.studentName) {
            nameInput.style.display = 'none';
            saveNameBtn.style.display = 'none';
            document.querySelector('#screen-welcome > p').style.display = 'none';
            nameDisplayHeader.textContent = studentState.state.studentName;
            nameDisplayWelcome.textContent = studentState.state.studentName;
            welcomeActionContainer.classList.remove('hidden');
        } else {
            nameDisplayHeader.textContent = "Student";
        }
    }

    saveNameBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            studentState.setStudentName(name);
            initializeName();
        } else {
            alert("Please enter your name.");
        }
    });

    initializeName();

    // Initial state setup
    if(studentState.state.screenerCompleted) {
        updateTrackMenu();
        switchScreen('screen-tracks');
    }

    // Screen Switching
    function switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');

        // Show numpad only on specific screens
        if (screenId === 'screen-screener' || screenId === 'screen-learning') {
            numpad.classList.remove('hidden');
        } else {
            numpad.classList.add('hidden');
        }
    }

    // Screener Logic
    let screenerState = {
        part: 1,
        questionIndex: 0,
        scores: { part1: 0, part2: 0, part3: 0, part4: 0 },
        part1Matches: 0,
        part1Incorrect: 0, // Track incorrect attempts to calculate true score
        selectedTerm: null,
        selectedDef: null
    };

    function startScreener() {
        switchScreen('screen-screener');
        screenerState.part = 1;
        screenerState.questionIndex = 0;
        screenerState.scores = { part1: 0, part2: 0, part3: 0, part4: 0 };
        screenerState.part1Incorrect = 0;
        renderScreenerQuestion();
    }

    function shuffle(array) {
        let currentIndex = array.length,  randomIndex;
        while (currentIndex != 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    function renderScreenerQuestion() {
        const container = document.getElementById('screener-question-container');
        const title = document.getElementById('screener-part-title');
        const answerArea = document.getElementById('answer-area');

        container.innerHTML = '';
        currentInput = "";
        isFractionMode = false;
        updateDisplay(answerDisplay);

        if (screenerState.part === 1) {
            title.textContent = "Part 1: Vocabulary Matching";
            answerArea.style.display = 'none'; // Hide numpad/answer box for matching
            numpad.classList.add('hidden');

            const terms = shuffle([...SCREENER_QUESTIONS.part1]);
            const defs = shuffle([...SCREENER_QUESTIONS.part1]);

            let html = '<div class="matching-container"><div class="matching-column" id="terms-col">';
            terms.forEach((t, i) => html += `<div class="matching-item term" data-idx="${i}" data-term="${t.term}">${t.term}</div>`);
            html += '</div><div class="matching-column" id="defs-col">';
            defs.forEach((d, i) => html += `<div class="matching-item def" data-idx="${i}" data-def="${d.definition}">${d.definition}</div>`);
            html += '</div></div>';

            container.innerHTML = html;

            // Matching Logic
            screenerState.selectedTerm = null;
            screenerState.selectedDef = null;
            screenerState.part1Matches = 0;

            document.querySelectorAll('.matching-item.term').forEach(el => {
                el.addEventListener('click', (e) => {
                    if (el.classList.contains('matched')) return;
                    document.querySelectorAll('.matching-item.term').forEach(t => t.classList.remove('selected'));
                    el.classList.add('selected');
                    screenerState.selectedTerm = el;
                    checkMatch();
                });
            });

            document.querySelectorAll('.matching-item.def').forEach(el => {
                el.addEventListener('click', (e) => {
                    if (el.classList.contains('matched')) return;
                    document.querySelectorAll('.matching-item.def').forEach(d => d.classList.remove('selected'));
                    el.classList.add('selected');
                    screenerState.selectedDef = el;
                    checkMatch();
                });
            });

        } else {
            const partKey = `part${screenerState.part}`;
            const questions = SCREENER_QUESTIONS[partKey];

            if (screenerState.questionIndex < questions.length) {
                title.textContent = `Part ${screenerState.part}: Question ${screenerState.questionIndex + 1} of ${questions.length}`;
                answerArea.style.display = 'block';
                numpad.classList.remove('hidden');

                const q = questions[screenerState.questionIndex];

                let qText = q.q;
                if (q.isFraction && qText.includes('/')) {
                     qText = qText.replace(/(\d+)\/(\d+)/g, '<span class="fraction-display"><span class="fraction-numerator">$1</span><span class="fraction-denominator">$2</span></span>');
                }

                container.innerHTML = `<div id="screener-question-text">${qText}</div>`;

                if (q.isFraction) {
                     // Auto-enable fraction mode if the answer expects a fraction
                     isFractionMode = true;
                     fractionState = { numerator: "", denominator: "", activePart: "numerator" };
                     updateDisplay(answerDisplay);
                }
            } else {
                // Move to next part
                screenerState.part++;
                screenerState.questionIndex = 0;
                if (screenerState.part <= 4) {
                    renderScreenerQuestion();
                } else {
                    finishScreener();
                }
            }
        }
    }

    function checkMatch() {
        if (screenerState.selectedTerm && screenerState.selectedDef) {
            const term = screenerState.selectedTerm.dataset.term;
            const def = screenerState.selectedDef.dataset.def;

            const correctDef = SCREENER_QUESTIONS.part1.find(t => t.term === term).definition;

            if (def === correctDef) {
                screenerState.selectedTerm.classList.add('matched');
                screenerState.selectedTerm.classList.remove('selected');
                screenerState.selectedDef.classList.add('matched');
                screenerState.selectedDef.classList.remove('selected');
                screenerState.scores.part1++;
                screenerState.part1Matches++;

                screenerState.selectedTerm = null;
                screenerState.selectedDef = null;

                if (screenerState.part1Matches === SCREENER_QUESTIONS.part1.length) {
                    setTimeout(() => {
                        screenerState.part = 2;
                        renderScreenerQuestion();
                    }, 1000);
                }
            } else {
                // Incorrect match, briefly show error then reset selection
                screenerState.part1Incorrect++;
                screenerState.selectedTerm.style.backgroundColor = '#f8d7da';
                screenerState.selectedDef.style.backgroundColor = '#f8d7da';
                setTimeout(() => {
                    if (screenerState.selectedTerm) {
                        screenerState.selectedTerm.style.backgroundColor = '';
                        screenerState.selectedTerm.classList.remove('selected');
                    }
                    if (screenerState.selectedDef) {
                        screenerState.selectedDef.style.backgroundColor = '';
                        screenerState.selectedDef.classList.remove('selected');
                    }
                    screenerState.selectedTerm = null;
                    screenerState.selectedDef = null;
                }, 500);
            }
        }
    }

    function handleScreenerSubmit() {
        const partKey = `part${screenerState.part}`;
        const questions = SCREENER_QUESTIONS[partKey];
        const q = questions[screenerState.questionIndex];

        let userAnswer = isFractionMode ? `${fractionState.numerator}/${fractionState.denominator}` : currentInput;

        if (userAnswer === q.a) {
            screenerState.scores[partKey]++;
        }

        screenerState.questionIndex++;
        renderScreenerQuestion();
    }

    function finishScreener() {
        studentState.state.screenerCompleted = true;
        studentState.state.screenerScores = screenerState.scores;

        // Calculate true Part 1 score (penalize for wrong attempts)
        const totalAttempts = SCREENER_QUESTIONS.part1.length + screenerState.part1Incorrect;
        const part1Score = totalAttempts > 0 ? screenerState.scores.part1 / totalAttempts : 0;

        const part2Score = screenerState.scores.part2 / SCREENER_QUESTIONS.part2.length;
        const part3Score = screenerState.scores.part3 / SCREENER_QUESTIONS.part3.length;
        const part4Score = screenerState.scores.part4 / SCREENER_QUESTIONS.part4.length;

        studentState.setVocabularyWarmup(part1Score < 0.85);

        if (part2Score < 0.85) {
            studentState.unlockTrack('red');
            studentState.state.currentTrack = 'red';
        } else if (part3Score < 0.85) {
            studentState.unlockTrack('blue');
            studentState.state.currentTrack = 'blue';
        } else if (part4Score < 0.85) {
            studentState.unlockTrack('green');
            studentState.state.currentTrack = 'green';
        } else {
            studentState.unlockTrack('yellow');
            studentState.state.currentTrack = 'yellow';
        }

        studentState.saveState();
        updateTrackMenu();
        switchScreen('screen-tracks');
    }

    function updateTrackMenu() {
        document.querySelectorAll('.track-btn').forEach(btn => btn.classList.add('locked'));
        if (studentState.state.tracksUnlocked.red) document.getElementById('track-red').classList.remove('locked');
        if (studentState.state.tracksUnlocked.blue) document.getElementById('track-blue').classList.remove('locked');
        if (studentState.state.tracksUnlocked.green) document.getElementById('track-green').classList.remove('locked');
        if (studentState.state.tracksUnlocked.yellow) document.getElementById('track-yellow').classList.remove('locked');
    }

    // Make updateTrackMenu globally accessible for learning flow unlocking
    window.updateTrackMenu = updateTrackMenu;

    document.getElementById('btn-start-screener').addEventListener('click', () => {
        startScreener();
    });

    // Handle Enter key for screener

    document.getElementById('btn-back-tracks').addEventListener('click', () => {
        switchScreen('screen-tracks');
    });

    // Dashboard Access via Triple Click on Header Title
    let clickCount = 0;
    let clickTimer = null;

    document.getElementById('main-title').addEventListener('click', () => {
        clickCount++;
        if (clickCount === 1) {
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 1000);
        } else if (clickCount >= 3) {
            clearTimeout(clickTimer);
            clickCount = 0;
            document.getElementById('dashboard-login').classList.remove('hidden');
        }
    });

    document.getElementById('btn-close-login').addEventListener('click', () => {
        document.getElementById('dashboard-login').classList.add('hidden');
        document.getElementById('dashboard-pin').value = '';
    });

    // Update Dashboard UI
    function updateDashboardUI() {
        document.getElementById('dash-xp').textContent = studentState.state.xp;

        let trackStr = "None";
        if (studentState.state.currentTrack) {
            trackStr = studentState.state.currentTrack;
        } else {
            const unlocked = Object.keys(studentState.state.tracksUnlocked).filter(k => studentState.state.tracksUnlocked[k]);
            if (unlocked.length > 0) trackStr = unlocked.join(', ');
        }
        document.getElementById('dash-track').textContent = trackStr;

        const flags = studentState.state.flags;
        let flagStr = "None";
        let prompts = "";
        if (flags.attempt3 || flags.stuck12Mins) {
            flagStr = [];
            if (flags.attempt3) {
                flagStr.push("Failed Attempt 3");
                prompts += "<p class='prompt'>Procedural Prompt: Check student's working paper for errors on attempt 3.</p>";
            }
            if (flags.stuck12Mins) {
                flagStr.push("Stuck > 12 Mins");
                prompts += "<p class='prompt'>Procedural Prompt: Student has been stuck for a long time. Ask them to explain their thinking process.</p>";
            }
            flagStr = flagStr.join(', ') + (flags.skillId ? ` (Skill: ${flags.skillId})` : '');
        }
        document.getElementById('dash-flags').textContent = flagStr;
        document.getElementById('procedural-prompts').innerHTML = prompts;
    }

    document.getElementById('btn-submit-pin').addEventListener('click', () => {
        const pin = document.getElementById('dashboard-pin').value;
        if (pin === '1234') {
            updateDashboardUI();
            document.getElementById('dashboard-login').classList.add('hidden');
            document.getElementById('dashboard-container').classList.remove('hidden');
            document.getElementById('dashboard-container').classList.add('active');
            document.getElementById('dashboard-pin').value = '';
        } else {
            alert('Incorrect PIN');
        }
    });

    document.getElementById('btn-close-dashboard').addEventListener('click', () => {
        document.getElementById('dashboard-container').classList.add('hidden');
        document.getElementById('dashboard-container').classList.remove('active');
    });

    document.getElementById('btn-clear-flags').addEventListener('click', () => {
        studentState.clearFlags();
        updateDashboardUI();
    });

    // Initial UI Update
    document.getElementById('xp-value').textContent = studentState.state.xp;
    if(learningEngine) learningEngine.updateBridge();

    // Print Worksheet Logic
    document.getElementById('print-track-select').addEventListener('change', (e) => {
        const trackId = e.target.value;
        const skillSelect = document.getElementById('print-skill-select');
        skillSelect.innerHTML = '';
        CURRICULUM[trackId].skills.forEach(s => {
            skillSelect.innerHTML += `<option value="${s.id}">${s.title}</option>`;
        });
    });

    document.getElementById('btn-print-worksheet').addEventListener('click', () => {
        const trackId = document.getElementById('print-track-select').value;
        const skillId = document.getElementById('print-skill-select').value;

        const printData = ContentGenerator.generatePrintWorksheet(trackId, skillId);

        const printContainer = document.getElementById('print-container');
        printContainer.innerHTML = `
            <div class="print-page">
                <h1>Harvest Maths Lab - Worksheet</h1>
                <h2>${printData.title}</h2>
                <div class="anchor-chart">
                    <strong>Concept:</strong> ${printData.concept}
                </div>
                <div class="practice-questions">
                    ${printData.questionsHtml}
                </div>
            </div>
            <div class="page-break"></div>
            <div class="print-page">
                <h1>Harvest Maths Lab - Answer Key (Memorandum)</h1>
                <h2>${printData.title}</h2>
                <div class="practice-answers">
                    ${printData.answersHtml}
                </div>
            </div>
        `;

        window.print();

        setTimeout(() => {
            printContainer.innerHTML = '';
        }, 1000);
    });

    // Trigger initial populate
    document.getElementById('print-track-select').dispatchEvent(new Event('change'));
});
