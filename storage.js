class StudentStorage {
    constructor() {
        this.storageKey = 'harvestMathsLabStudentState';
        this.loadState();
    }

    loadState() {
        const savedState = localStorage.getItem(this.storageKey);
        if (savedState) {
            this.state = JSON.parse(savedState);
            if (!this.state.studentName) {
                this.state.studentName = "";
            }
        } else {
            this.state = {
                studentName: "",
                xp: 0,
                tracksUnlocked: {
                    red: false,
                    blue: false,
                    green: false,
                    yellow: false
                },
                currentTrack: null,
                currentSkill: null,
                vocabularyWarmupRequired: false,
                flags: {
                    attempt3: false,
                    stuck12Mins: false,
                    skillId: null
                },
                sessionLog: [],
                screenerCompleted: false,
                screenerScores: null
            };
            this.saveState();
        }
    }

    saveState() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    }

    setStudentName(name) {
        this.state.studentName = name;
        this.saveState();
    }

    addXP(amount) {
        this.state.xp += amount;
        this.saveState();
        return this.state.xp;
    }

    unlockTrack(trackName) {
        if (this.state.tracksUnlocked.hasOwnProperty(trackName)) {
            this.state.tracksUnlocked[trackName] = true;
            this.saveState();
        }
    }

    setVocabularyWarmup(required) {
        this.state.vocabularyWarmupRequired = required;
        this.saveState();
    }

    setFlag(type, skillId = null) {
        if (this.state.flags.hasOwnProperty(type)) {
            this.state.flags[type] = true;
            if (skillId) this.state.flags.skillId = skillId;
            this.saveState();
        }
    }

    clearFlags() {
        this.state.flags.attempt3 = false;
        this.state.flags.stuck12Mins = false;
        this.state.flags.skillId = null;
        this.saveState();
    }

    logSessionEvent(event) {
        this.state.sessionLog.push({ timestamp: new Date().toISOString(), event });
        this.saveState();
    }
}
