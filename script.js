class PomodoroTimer {
    constructor() {
        this.timeLeft = 25 * 60; // 25 minutes in seconds
        this.isRunning = false;
        this.currentSession = 'work';
        this.completedSessions = 0;
        this.totalWorkTime = 0;
        this.totalSessions = 0;
        this.timer = null;
        
        // Session durations in minutes
        this.sessionDurations = {
            work: 25,
            'short-break': 5,
            'long-break': 15
        };
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
        this.updateProgressRing();
    }
    
    initializeElements() {
        this.timeDisplay = document.getElementById('time-display');
        this.sessionType = document.getElementById('session-type');
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.completedSessionsDisplay = document.getElementById('completed-sessions');
        this.totalWorkTimeDisplay = document.getElementById('total-work-time');
        this.totalSessionsDisplay = document.getElementById('total-sessions');
        this.progressRing = document.querySelector('.progress-ring-progress');
        
        // Session buttons
        this.workBtn = document.getElementById('work-btn');
        this.shortBreakBtn = document.getElementById('short-break-btn');
        this.longBreakBtn = document.getElementById('long-break-btn');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        
        // Session selector buttons
        this.workBtn.addEventListener('click', () => this.switchSession('work'));
        this.shortBreakBtn.addEventListener('click', () => this.switchSession('short-break'));
        this.longBreakBtn.addEventListener('click', () => this.switchSession('long-break'));
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            
            this.timer = setInterval(() => {
                this.timeLeft--;
                this.updateDisplay();
                this.updateProgressRing();
                
                if (this.timeLeft <= 0) {
                    this.complete();
                }
            }, 1000);
        }
    }
    
    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            clearInterval(this.timer);
        }
    }
    
    reset() {
        this.pause();
        this.timeLeft = this.sessionDurations[this.currentSession] * 60;
        this.updateDisplay();
        this.updateProgressRing();
    }
    
    complete() {
        this.pause();
        this.playNotification();
        this.animateCompletion();
        
        // Update statistics
        if (this.currentSession === 'work') {
            this.completedSessions++;
            this.totalWorkTime += this.sessionDurations[this.currentSession];
        }
        this.totalSessions++;
        
        this.updateStats();
        
        // Auto-switch to appropriate break
        setTimeout(() => {
            if (this.currentSession === 'work') {
                const nextSession = this.completedSessions % 4 === 0 ? 'long-break' : 'short-break';
                this.switchSession(nextSession);
            } else {
                this.switchSession('work');
            }
        }, 2000);
    }
    
    switchSession(sessionType) {
        if (this.isRunning) {
            this.pause();
        }
        
        this.currentSession = sessionType;
        this.timeLeft = this.sessionDurations[sessionType] * 60;
        
        // Update UI
        this.updateSessionButtons();
        this.updateSessionType();
        this.updateDisplay();
        this.updateProgressRing();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    updateSessionType() {
        const sessionNames = {
            work: '作業時間',
            'short-break': '短い休憩',
            'long-break': '長い休憩'
        };
        this.sessionType.textContent = sessionNames[this.currentSession];
    }
    
    updateSessionButtons() {
        document.querySelectorAll('.session-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = {
            work: this.workBtn,
            'short-break': this.shortBreakBtn,
            'long-break': this.longBreakBtn
        };
        
        activeBtn[this.currentSession].classList.add('active');
    }
    
    updateProgressRing() {
        const totalTime = this.sessionDurations[this.currentSession] * 60;
        const progress = (totalTime - this.timeLeft) / totalTime;
        const circumference = 2 * Math.PI * 120; // radius = 120
        const offset = circumference - (progress * circumference);
        
        this.progressRing.style.strokeDashoffset = offset;
        
        // Update ring color based on session type
        this.progressRing.className = `progress-ring-progress ${this.currentSession}`;
    }
    
    updateStats() {
        this.completedSessionsDisplay.textContent = this.completedSessions;
        this.totalWorkTimeDisplay.textContent = this.totalWorkTime;
        this.totalSessionsDisplay.textContent = this.totalSessions;
    }
    
    animateCompletion() {
        const container = document.querySelector('.time-circle');
        container.classList.add('timer-complete');
        
        setTimeout(() => {
            container.classList.remove('timer-complete');
        }, 2000);
    }
    
    playNotification() {
        // Create a simple beep sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            console.log('Audio notification not supported');
        }
        
        // Browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
            const sessionNames = {
                work: '作業時間',
                'short-break': '短い休憩',
                'long-break': '長い休憩'
            };
            
            new Notification('ポモドーロタイマー', {
                body: `${sessionNames[this.currentSession]}が完了しました！`,
                icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE2IDJDOC4yNjggMiAyIDguMjY4IDIgMTZTOC4yNjggMzAgMTYgMzAgMzAgMjMuNzMyIDMwIDE2UzIzLjczMiAyIDE2IDJaTTE2IDI4QzkuMzgzIDI4IDQgMjIuNjE3IDQgMTZTOS4zODMgNCA1IDE2UzIyLjYxNyAyOCAxNiAyOFoiIGZpbGw9IiM2NjdlZWEiLz4KPHBhdGggZD0iTTE2IDhDMTUuNDQ4IDggMTUgOC40NDggMTUgOVYxNkMxNSAxNi41NTIgMTUuNDQ4IDE3IDE2IDE3SDE5QzE5LjU1MiAxNyAyMCAxNi41NTIgMjAgMTZTMTkuNTUyIDE1IDE5IDE1SDE3VjlDMTcgOC40NDggMTYuNTUyIDggMTYgOFoiIGZpbGw9IiM2NjdlZWEiLz4KPC9zdmc+'
            });
        }
    }
    
    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }
}

// Initialize the timer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const pomodoroTimer = new PomodoroTimer();
    
    // Request notification permission
    pomodoroTimer.requestNotificationPermission();
    
    // Load saved data from localStorage
    const savedData = localStorage.getItem('pomodoroData');
    if (savedData) {
        const data = JSON.parse(savedData);
        pomodoroTimer.completedSessions = data.completedSessions || 0;
        pomodoroTimer.totalWorkTime = data.totalWorkTime || 0;
        pomodoroTimer.totalSessions = data.totalSessions || 0;
        pomodoroTimer.updateStats();
    }
    
    // Save data periodically
    setInterval(() => {
        const data = {
            completedSessions: pomodoroTimer.completedSessions,
            totalWorkTime: pomodoroTimer.totalWorkTime,
            totalSessions: pomodoroTimer.totalSessions
        };
        localStorage.setItem('pomodoroData', JSON.stringify(data));
    }, 10000); // Save every 10 seconds
    
    // Save data when page is about to unload
    window.addEventListener('beforeunload', () => {
        const data = {
            completedSessions: pomodoroTimer.completedSessions,
            totalWorkTime: pomodoroTimer.totalWorkTime,
            totalSessions: pomodoroTimer.totalSessions
        };
        localStorage.setItem('pomodoroData', JSON.stringify(data));
    });
});
