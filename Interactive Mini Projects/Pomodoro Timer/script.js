// Pomodoro Timer Application
class PomodoroTimer {
    constructor() {
        this.sessions = {
            pomodoro: 25,
            shortBreak: 5,
            longBreak: 15
        };
        
        this.currentSession = 'pomodoro';
        this.timeLeft = this.sessions.pomodoro * 60;
        this.isRunning = false;
        this.interval = null;
        this.pomodoroCount = 0;
        this.currentCycle = 1;
        this.totalSeconds = this.sessions.pomodoro * 60;
        
        this.settings = {
            pomodoroDuration: 25,
            shortBreakDuration: 5,
            longBreakDuration: 15,
            longBreakInterval: 4,
            autoStartBreaks: true,
            autoStartPomodoros: true,
            soundEnabled: true,
            notificationsEnabled: true
        };
        
        this.tasks = [];
        this.currentTask = null;
        this.statistics = this.loadStatistics();
        
        this.initializeElements();
        this.attachEventListeners();
        this.loadSettings();
        this.updateDisplay();
        this.updateStatistics();
        this.loadTasks();
    }
    
    initializeElements() {
        // Timer elements
        this.timeDisplay = document.getElementById('timeDisplay');
        this.sessionLabel = document.getElementById('sessionLabel');
        this.cycleInfo = document.getElementById('cycleInfo');
        this.progressBar = document.querySelector('.progress-bar');
        
        // Buttons
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.skipBtn = document.getElementById('skipBtn');
        
        // Session buttons
        this.sessionBtns = document.querySelectorAll('.session-btn');
        
        // Task elements
        this.taskInput = document.getElementById('taskInput');
        this.taskInputContainer = document.getElementById('taskInputContainer');
        this.taskText = document.getElementById('taskText');
        this.taskList = document.getElementById('taskList');
        this.completeTaskBtn = document.getElementById('completeTaskBtn');
        
        // Settings elements
        this.settingsPanel = document.getElementById('settingsPanel');
        this.settingsToggle = document.getElementById('settingsToggle');
        
        // Statistics elements
        this.statsModal = document.getElementById('statsModal');
        this.weeklyChart = document.getElementById('weeklyChart');
        
        // Audio
        this.notificationSound = document.getElementById('notificationSound');
    }
    
    attachEventListeners() {
        // Timer controls
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.skipBtn.addEventListener('click', () => this.skip());
        
        // Session selection
        this.sessionBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchSession(btn.dataset.type));
        });
        
        // Task management
        document.getElementById('addTaskBtn').addEventListener('click', () => this.showTaskInput());
        document.getElementById('saveTaskBtn').addEventListener('click', () => this.saveTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveTask();
        });
        this.completeTaskBtn.addEventListener('click', () => this.completeCurrentTask());
        
        // Settings
        this.settingsToggle.addEventListener('click', () => this.toggleSettings());
        document.getElementById('saveSettingsBtn').addEventListener('click', () => this.saveSettings());
        
        // Statistics
        document.getElementById('statsBtn').addEventListener('click', () => this.showStatistics());
        document.getElementById('closeStatsModal').addEventListener('click', () => this.hideStatistics());
        document.getElementById('clearDataBtn').addEventListener('click', () => this.clearData());
        document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
        
        // Close modal on outside click
        this.statsModal.addEventListener('click', (e) => {
            if (e.target === this.statsModal) this.hideStatistics();
        });
        
        // Settings panel close on outside click
        document.addEventListener('click', (e) => {
            if (!this.settingsPanel.contains(e.target) && 
                !this.settingsToggle.contains(e.target) && 
                this.settingsPanel.classList.contains('show')) {
                this.settingsPanel.classList.remove('show');
            }
        });
    }
    
    start() {
        this.isRunning = true;
        this.startBtn.style.display = 'none';
        this.pauseBtn.style.display = 'flex';
        
        this.interval = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.completeSession();
            }
        }, 1000);
        
        this.updateSessionLabel();
    }
    
    pause() {
        this.isRunning = false;
        clearInterval(this.interval);
        this.startBtn.style.display = 'flex';
        this.pauseBtn.style.display = 'none';
        this.updateSessionLabel();
    }
    
    reset() {
        this.pause();
        this.timeLeft = this.sessions[this.currentSession] * 60;
        this.totalSeconds = this.sessions[this.currentSession] * 60;
        this.updateDisplay();
        this.updateSessionLabel();
    }
    
    skip() {
        this.pause();
        this.completeSession();
    }
    
    completeSession() {
        clearInterval(this.interval);
        this.playSound();
        
        if (this.currentSession === 'pomodoro') {
            this.pomodoroCount++;
            this.currentCycle = (this.pomodoroCount % this.settings.longBreakInterval) + 1;
            this.updateStatistics();
            
            if (this.currentTask) {
                this.currentTask.pomodoros++;
                this.saveTasks();
            }
            
            // Determine next session
            if (this.pomodoroCount % this.settings.longBreakInterval === 0) {
                this.switchSession('longBreak');
                if (this.settings.autoStartBreaks) {
                    setTimeout(() => this.start(), 2000);
                }
            } else {
                this.switchSession('shortBreak');
                if (this.settings.autoStartBreaks) {
                    setTimeout(() => this.start(), 2000);
                }
            }
        } else {
            this.switchSession('pomodoro');
            if (this.settings.autoStartPomodoros) {
                setTimeout(() => this.start(), 2000);
            }
        }
        
        this.showNotification();
    }
    
    switchSession(type) {
        this.pause();
        this.currentSession = type;
        this.timeLeft = this.sessions[type] * 60;
        this.totalSeconds = this.sessions[type] * 60;
        
        // Update active button
        this.sessionBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.type === type);
        });
        
        // Update progress bar color
        const colors = {
            pomodoro: '#e74c3c',
            shortBreak: '#3498db',
            longBreak: '#2ecc71'
        };
        this.progressBar.style.stroke = colors[type];
        
        this.updateDisplay();
        this.updateSessionLabel();
        this.updateCycleInfo();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Update progress bar
        const progress = ((this.totalSeconds - this.timeLeft) / this.totalSeconds) * 816.81;
        this.progressBar.style.strokeDashoffset = 816.81 - progress;
    }
    
    updateSessionLabel() {
        const labels = {
            pomodoro: this.isRunning ? 'Focus on your task!' : 'Time to focus!',
            shortBreak: this.isRunning ? 'Take a break!' : 'Break time!',
            longBreak: this.isRunning ? 'Relax and recharge!' : 'Long break time!'
        };
        this.sessionLabel.textContent = labels[this.currentSession];
    }
    
    updateCycleInfo() {
        if (this.currentSession === 'pomodoro') {
            this.cycleInfo.textContent = `Session ${this.currentCycle} of ${this.settings.longBreakInterval}`;
        } else {
            this.cycleInfo.textContent = '';
        }
    }
    
    // Task Management
    showTaskInput() {
        this.taskInputContainer.style.display = 'flex';
        this.taskInput.focus();
    }
    
    saveTask() {
        const taskName = this.taskInput.value.trim();
        if (!taskName) return;
        
        const task = {
            id: Date.now(),
            name: taskName,
            pomodoros: 0,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.push(task);
        this.currentTask = task;
        this.saveTasks();
        this.renderTasks();
        this.updateCurrentTaskDisplay();
        
        this.taskInput.value = '';
        this.taskInputContainer.style.display = 'none';
    }
    
    completeCurrentTask() {
        if (this.currentTask) {
            this.currentTask.completed = true;
            this.saveTasks();
            this.renderTasks();
            this.updateCurrentTaskDisplay();
        }
    }
    
    selectTask(taskId) {
        this.currentTask = this.tasks.find(t => t.id === taskId);
        this.updateCurrentTaskDisplay();
        this.renderTasks();
    }
    
    updateCurrentTaskDisplay() {
        if (this.currentTask && !this.currentTask.completed) {
            this.taskText.textContent = this.currentTask.name;
            this.completeTaskBtn.style.display = 'block';
        } else {
            this.taskText.textContent = 'No task selected';
            this.completeTaskBtn.style.display = 'none';
        }
    }
    
    renderTasks() {
        this.taskList.innerHTML = '';
        const activeTasks = this.tasks.filter(t => !t.completed);
        
        activeTasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = `task-item ${task === this.currentTask ? 'active' : ''}`;
            taskItem.innerHTML = `
                <span class="task-item-name">${task.name}</span>
                <span class="task-item-pomodoros">${task.pomodoros} pomodoros</span>
            `;
            taskItem.addEventListener('click', () => this.selectTask(task.id));
            this.taskList.appendChild(taskItem);
        });
    }
    
    saveTasks() {
        localStorage.setItem('pomodoroTasks', JSON.stringify(this.tasks));
    }
    
    loadTasks() {
        const saved = localStorage.getItem('pomodoroTasks');
        if (saved) {
            this.tasks = JSON.parse(saved);
            this.renderTasks();
            const activeTask = this.tasks.find(t => !t.completed);
            if (activeTask) {
                this.currentTask = activeTask;
                this.updateCurrentTaskDisplay();
            }
        }
    }
    
    // Settings Management
    toggleSettings() {
        this.settingsPanel.classList.toggle('show');
    }
    
    saveSettings() {
        this.settings.pomodoroDuration = parseInt(document.getElementById('pomodoroDuration').value);
        this.settings.shortBreakDuration = parseInt(document.getElementById('shortBreakDuration').value);
        this.settings.longBreakDuration = parseInt(document.getElementById('longBreakDuration').value);
        this.settings.longBreakInterval = parseInt(document.getElementById('longBreakInterval').value);
        this.settings.autoStartBreaks = document.getElementById('autoStartBreaks').checked;
        this.settings.autoStartPomodoros = document.getElementById('autoStartPomodoros').checked;
        this.settings.soundEnabled = document.getElementById('soundEnabled').checked;
        this.settings.notificationsEnabled = document.getElementById('notificationsEnabled').checked;
        
        // Update session durations
        this.sessions.pomodoro = this.settings.pomodoroDuration;
        this.sessions.shortBreak = this.settings.shortBreakDuration;
        this.sessions.longBreak = this.settings.longBreakDuration;
        
        // Update button labels
        this.sessionBtns[0].querySelector('small').textContent = `${this.settings.pomodoroDuration} min`;
        this.sessionBtns[1].querySelector('small').textContent = `${this.settings.shortBreakDuration} min`;
        this.sessionBtns[2].querySelector('small').textContent = `${this.settings.longBreakDuration} min`;
        
        // Save to localStorage
        localStorage.setItem('pomodoroSettings', JSON.stringify(this.settings));
        
        // Reset current session
        this.reset();
        this.updateCycleInfo();
        
        this.settingsPanel.classList.remove('show');
    }
    
    loadSettings() {
        const saved = localStorage.getItem('pomodoroSettings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
            
            // Update form values
            document.getElementById('pomodoroDuration').value = this.settings.pomodoroDuration;
            document.getElementById('shortBreakDuration').value = this.settings.shortBreakDuration;
            document.getElementById('longBreakDuration').value = this.settings.longBreakDuration;
            document.getElementById('longBreakInterval').value = this.settings.longBreakInterval;
            document.getElementById('autoStartBreaks').checked = this.settings.autoStartBreaks;
            document.getElementById('autoStartPomodoros').checked = this.settings.autoStartPomodoros;
            document.getElementById('soundEnabled').checked = this.settings.soundEnabled;
            document.getElementById('notificationsEnabled').checked = this.settings.notificationsEnabled;
            
            // Update sessions
            this.sessions.pomodoro = this.settings.pomodoroDuration;
            this.sessions.shortBreak = this.settings.shortBreakDuration;
            this.sessions.longBreak = this.settings.longBreakDuration;
            
            // Update button labels
            this.sessionBtns[0].querySelector('small').textContent = `${this.settings.pomodoroDuration} min`;
            this.sessionBtns[1].querySelector('small').textContent = `${this.settings.shortBreakDuration} min`;
            this.sessionBtns[2].querySelector('small').textContent = `${this.settings.longBreakDuration} min`;
        }
    }
    
    // Statistics Management
    updateStatistics() {
        const today = new Date().toDateString();
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        
        // Update today's pomodoros
        if (!this.statistics[today]) {
            this.statistics[today] = 0;
        }
        this.statistics[today]++;
        
        // Update week pomodoros
        let weekPomodoros = 0;
        Object.keys(this.statistics).forEach(date => {
            if (new Date(date) >= weekAgo) {
                weekPomodoros += this.statistics[date];
            }
        });
        
        // Update display
        document.getElementById('todayPomodoros').textContent = this.statistics[today];
        document.getElementById('weekPomodoros').textContent = weekPomodoros;
        
        // Save statistics
        localStorage.setItem('pomodoroStatistics', JSON.stringify(this.statistics));
    }
    
    loadStatistics() {
        const saved = localStorage.getItem('pomodoroStatistics');
        return saved ? JSON.parse(saved) : {};
    }
    
    showStatistics() {
        this.statsModal.classList.add('show');
        
        // Calculate statistics
        const totalPomodoros = Object.values(this.statistics).reduce((a, b) => a + b, 0);
        const totalFocusTime = Math.floor(totalPomodoros * this.settings.pomodoroDuration / 60);
        
        // Calculate streak
        const dates = Object.keys(this.statistics).sort().reverse();
        let currentStreak = 0;
        let bestStreak = 0;
        let tempStreak = 0;
        
        const today = new Date();
        for (let i = 0; i < dates.length; i++) {
            const date = new Date(dates[i]);
            const diffDays = Math.floor((today - date) / (1000 * 60 * 60 * 24));
            
            if (diffDays === i) {
                tempStreak++;
                if (i === 0) currentStreak = tempStreak;
            } else {
                bestStreak = Math.max(bestStreak, tempStreak);
                tempStreak = 0;
            }
        }
        bestStreak = Math.max(bestStreak, tempStreak);
        
        // Update modal
        document.getElementById('totalPomodoros').textContent = totalPomodoros;
        document.getElementById('totalFocusTime').textContent = `${totalFocusTime}h`;
        document.getElementById('currentStreak').textContent = currentStreak;
        document.getElementById('bestStreak').textContent = bestStreak;
        
        // Generate weekly chart
        this.generateWeeklyChart();
    }
    
    hideStatistics() {
        this.statsModal.classList.remove('show');
    }
    
    generateWeeklyChart() {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date();
        const weekData = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            weekData.push(this.statistics[dateStr] || 0);
        }
        
        const maxPomodoros = Math.max(...weekData, 1);
        
        this.weeklyChart.innerHTML = '';
        weekData.forEach((count, index) => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.height = `${(count / maxPomodoros) * 100}%`;
            
            const label = document.createElement('span');
            label.className = 'chart-bar-label';
            label.textContent = days[index];
            bar.appendChild(label);
            
            this.weeklyChart.appendChild(bar);
        });
    }
    
    clearData() {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            localStorage.clear();
            this.statistics = {};
            this.tasks = [];
            this.currentTask = null;
            this.pomodoroCount = 0;
            this.currentCycle = 1;
            
            this.updateStatistics();
            this.loadTasks();
            this.updateCurrentTaskDisplay();
            this.hideStatistics();
        }
    }
    
    exportData() {
        const data = {
            statistics: this.statistics,
            tasks: this.tasks,
            settings: this.settings,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pomodoro-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    // Notifications and Sound
    playSound() {
        if (this.settings.soundEnabled) {
            this.notificationSound.play().catch(e => console.log('Sound play failed:', e));
        }
    }
    
    showNotification() {
        if (!this.settings.notificationsEnabled) return;
        
        if ('Notification' in window && Notification.permission === 'granted') {
            const messages = {
                pomodoro: 'Pomodoro completed! Time for a break.',
                shortBreak: 'Break time is over! Ready for another pomodoro?',
                longBreak: 'Long break is over! Let\'s get back to work.'
            };
            
            new Notification('Pomodoro Timer', {
                body: messages[this.currentSession],
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23e74c3c"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>'
            });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission();
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const timer = new PomodoroTimer();
    
    // Request notification permission on load
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
});