// P5 Learning Hub - Main Application
// Interactive learning app for Primary 5 students

// State management
let state = {
    currentScreen: 'home',
    currentSubject: null,
    currentTopic: null,
    currentQuiz: [],
    currentQuestionIndex: 0,
    score: 0,
    quizStartTime: null,
    timerInterval: null,
    currentFlashcardIndex: 0,
    flashcardFlipped: false,
    progress: loadProgress(),
    streak: loadStreak(),
    achievements: loadAchievements()
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    updateProgressDisplay();
    updateStreakDisplay();
    checkDailyStreak();
});

// Progress persistence
function loadProgress() {
    const saved = localStorage.getItem('p5_progress');
    return saved ? JSON.parse(saved) : {
        math: { completed: [], scores: {} },
        science: { completed: [], scores: {} },
        totalQuizzes: 0,
        flashcardsReviewed: 0
    };
}

function saveProgress() {
    localStorage.setItem('p5_progress', JSON.stringify(state.progress));
}

function loadStreak() {
    const saved = localStorage.getItem('p5_streak');
    return saved ? JSON.parse(saved) : { count: 0, lastDate: null };
}

function saveStreak() {
    localStorage.setItem('p5_streak', JSON.stringify(state.streak));
}

function loadAchievements() {
    const saved = localStorage.getItem('p5_achievements');
    if (saved) {
        return JSON.parse(saved);
    }
    return achievementsData.map(a => ({ ...a }));
}

function saveAchievements() {
    localStorage.setItem('p5_achievements', JSON.stringify(state.achievements));
}

// Streak management
function checkDailyStreak() {
    const today = new Date().toDateString();
    const lastDate = state.streak.lastDate;
    
    if (lastDate) {
        const lastDateObj = new Date(lastDate);
        const todayObj = new Date(today);
        const diffDays = Math.floor((todayObj - lastDateObj) / (1000 * 60 * 60 * 24));
        
        if (diffDays > 1) {
            // Streak broken
            state.streak.count = 0;
        }
    }
    
    updateStreakDisplay();
}

function updateStreak() {
    const today = new Date().toDateString();
    
    if (state.streak.lastDate !== today) {
        if (state.streak.lastDate) {
            const lastDateObj = new Date(state.streak.lastDate);
            const todayObj = new Date(today);
            const diffDays = Math.floor((todayObj - lastDateObj) / (1000 * 60 * 60 * 24));
            
            if (diffDays === 1) {
                state.streak.count++;
            } else if (diffDays > 1) {
                state.streak.count = 1;
            }
        } else {
            state.streak.count = 1;
        }
        
        state.streak.lastDate = today;
        saveStreak();
        updateStreakDisplay();
        
        // Check streak achievements
        if (state.streak.count >= 3) unlockAchievement('streak_3');
        if (state.streak.count >= 7) unlockAchievement('streak_7');
    }
}

function updateStreakDisplay() {
    document.getElementById('streakCount').textContent = state.streak.count;
}

// Progress display
function updateProgressDisplay() {
    const mathTopics = subjectsData.math.topics.length;
    const scienceTopics = subjectsData.science.topics.length;
    const mathCompleted = state.progress.math.completed.length;
    const scienceCompleted = state.progress.science.completed.length;
    
    const mathPercent = Math.round((mathCompleted / mathTopics) * 100);
    const sciencePercent = Math.round((scienceCompleted / scienceTopics) * 100);
    const totalPercent = Math.round(((mathCompleted + scienceCompleted) / (mathTopics + scienceTopics)) * 100);
    
    // Update header progress
    document.getElementById('progressFill').style.width = totalPercent + '%';
    document.getElementById('progressText').textContent = totalPercent + '%';
    
    // Update subject progress
    document.getElementById('mathProgress').style.width = mathPercent + '%';
    document.getElementById('mathProgressText').textContent = mathPercent + '% complete';
    document.getElementById('scienceProgress').style.width = sciencePercent + '%';
    document.getElementById('scienceProgressText').textContent = sciencePercent + '% complete';
}

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    state.currentScreen = screenId;
}

function goHome() {
    showScreen('homeScreen');
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
    }
}

// Subject selection
function selectSubject(subject) {
    state.currentSubject = subject;
    const data = subjectsData[subject];
    
    document.getElementById('subjectTitle').textContent = data.icon + ' ' + data.name;
    
    const grid = document.getElementById('topicsGrid');
    grid.innerHTML = '';
    
    data.topics.forEach(topic => {
        const isCompleted = state.progress[subject].completed.includes(topic.id);
        const score = state.progress[subject].scores[topic.id];
        
        const card = document.createElement('div');
        card.className = 'topic-card' + (isCompleted ? ' completed' : '');
        card.onclick = () => selectTopic(topic);
        card.innerHTML = `
            <h3>${topic.icon} ${topic.name}</h3>
            <p>${topic.description}</p>
            <div class="topic-status">
                ${isCompleted ? `✓ Best: ${score}%` : `${topic.questions.length} questions`}
            </div>
        `;
        grid.appendChild(card);
    });
    
    showScreen('topicScreen');
}

// Topic selection & quiz start
function selectTopic(topic) {
    state.currentTopic = topic;
    startQuiz(topic.questions, topic.name);
}

function startQuickQuiz() {
    // Mix questions from all topics
    const allQuestions = [];
    
    Object.values(subjectsData).forEach(subject => {
        subject.topics.forEach(topic => {
            topic.questions.forEach(q => {
                allQuestions.push({ ...q, topic: topic.name });
            });
        });
    });
    
    // Shuffle and take 10
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);
    
    state.currentTopic = { name: 'Quick Quiz', questions: selected };
    startQuiz(selected, 'Quick Quiz');
}

function startQuiz(questions, topicName) {
    // Shuffle questions
    state.currentQuiz = [...questions].sort(() => Math.random() - 0.5);
    state.currentQuestionIndex = 0;
    state.score = 0;
    state.quizStartTime = Date.now();
    
    showScreen('quizScreen');
    displayQuestion();
    startTimer();
}

function displayQuestion() {
    const q = state.currentQuiz[state.currentQuestionIndex];
    const total = state.currentQuiz.length;
    const current = state.currentQuestionIndex + 1;
    
    // Update progress
    document.getElementById('questionCounter').textContent = `${current}/${total}`;
    document.getElementById('quizProgressFill').style.width = ((current - 1) / total * 100) + '%';
    
    // Update question
    document.getElementById('questionTopic').textContent = q.topic || state.currentTopic.name;
    document.getElementById('questionText').textContent = q.question;
    
    // Hide feedback and next button
    document.getElementById('quizFeedback').classList.remove('show');
    document.getElementById('nextBtn').classList.remove('show');
    
    // Create answer buttons
    const grid = document.getElementById('answersGrid');
    grid.innerHTML = '';
    
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = option;
        btn.onclick = () => selectAnswer(index);
        grid.appendChild(btn);
    });
}

function selectAnswer(index) {
    const q = state.currentQuiz[state.currentQuestionIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    const isCorrect = index === q.correct;
    
    // Disable all buttons
    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === q.correct) {
            btn.classList.add('correct');
        } else if (i === index && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    // Update score
    if (isCorrect) {
        state.score++;
    }
    
    // Show feedback
    const feedback = document.getElementById('quizFeedback');
    document.getElementById('feedbackIcon').textContent = isCorrect ? '✅' : '❌';
    document.getElementById('feedbackText').textContent = isCorrect ? 'Correct!' : 'Not quite right';
    document.getElementById('feedbackExplanation').textContent = q.explanation;
    feedback.classList.add('show');
    
    // Show next button
    document.getElementById('nextBtn').classList.add('show');
    document.getElementById('nextBtn').textContent = 
        state.currentQuestionIndex < state.currentQuiz.length - 1 ? 'Next Question →' : 'See Results →';
}

function nextQuestion() {
    if (state.currentQuestionIndex < state.currentQuiz.length - 1) {
        state.currentQuestionIndex++;
        displayQuestion();
        resetTimer();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    clearInterval(state.timerInterval);
    
    const total = state.currentQuiz.length;
    const score = state.score;
    const percentage = Math.round((score / total) * 100);
    const elapsed = Math.floor((Date.now() - state.quizStartTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Update progress
    if (state.currentSubject && state.currentTopic.id) {
        const topicId = state.currentTopic.id;
        const subject = state.currentSubject;
        
        // Mark as completed if score >= 60%
        if (percentage >= 60 && !state.progress[subject].completed.includes(topicId)) {
            state.progress[subject].completed.push(topicId);
        }
        
        // Save best score
        const prevScore = state.progress[subject].scores[topicId] || 0;
        if (percentage > prevScore) {
            state.progress[subject].scores[topicId] = percentage;
        }
    }
    
    state.progress.totalQuizzes++;
    saveProgress();
    updateProgressDisplay();
    updateStreak();
    
    // Check achievements
    unlockAchievement('first_quiz');
    if (percentage === 100) unlockAchievement('perfect_score');
    if (state.progress.totalQuizzes >= 10) unlockAchievement('quiz_10');
    
    // Check subject completion
    if (state.progress.math.completed.length === subjectsData.math.topics.length) {
        unlockAchievement('math_master');
    }
    if (state.progress.science.completed.length === subjectsData.science.topics.length) {
        unlockAchievement('science_star');
    }
    
    // Display results
    let icon, title, message;
    if (percentage >= 90) {
        icon = '🏆';
        title = 'Outstanding!';
        message = "You're a superstar! Keep up the amazing work!";
    } else if (percentage >= 70) {
        icon = '🎉';
        title = 'Great Job!';
        message = "You're making excellent progress!";
    } else if (percentage >= 50) {
        icon = '👍';
        title = 'Good Try!';
        message = 'Keep practicing and you\'ll improve!';
    } else {
        icon = '💪';
        title = 'Keep Going!';
        message = 'Review the material and try again!';
    }
    
    document.getElementById('resultsIcon').textContent = icon;
    document.getElementById('resultsTitle').textContent = title;
    document.getElementById('resultsMessage').textContent = message;
    document.getElementById('scoreNumber').textContent = score;
    document.querySelector('.score-total').textContent = '/ ' + total;
    document.getElementById('correctCount').textContent = score;
    document.getElementById('incorrectCount').textContent = total - score;
    document.getElementById('timeSpent').textContent = timeStr;
    
    showScreen('resultsScreen');
}

function retryQuiz() {
    if (state.currentTopic) {
        startQuiz(state.currentTopic.questions || state.currentQuiz, state.currentTopic.name);
    }
}

function exitQuiz() {
    clearInterval(state.timerInterval);
    if (state.currentSubject) {
        selectSubject(state.currentSubject);
    } else {
        goHome();
    }
}

// Timer
let timeRemaining = 30;

function startTimer() {
    timeRemaining = 30;
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            // Auto-select wrong answer (or could auto-advance)
            clearInterval(state.timerInterval);
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(state.timerInterval);
    startTimer();
}

function updateTimerDisplay() {
    const timer = document.getElementById('quizTimer');
    timer.textContent = `⏱️ 0:${timeRemaining.toString().padStart(2, '0')}`;
    timer.style.color = timeRemaining <= 10 ? '#ef4444' : '#f59e0b';
}

// Flashcards
function showFlashcards() {
    state.currentFlashcardIndex = 0;
    state.flashcardFlipped = false;
    displayFlashcard();
    showScreen('flashcardsScreen');
}

function displayFlashcard() {
    const card = flashcardsData[state.currentFlashcardIndex];
    document.getElementById('flashcardQuestion').textContent = card.front;
    document.getElementById('flashcardAnswer').textContent = card.back;
    document.getElementById('fcCounter').textContent = 
        `${state.currentFlashcardIndex + 1} / ${flashcardsData.length}`;
    
    // Reset flip state
    document.getElementById('flashcard').classList.remove('flipped');
    state.flashcardFlipped = false;
}

function flipCard() {
    const card = document.getElementById('flashcard');
    card.classList.toggle('flipped');
    state.flashcardFlipped = !state.flashcardFlipped;
}

function prevCard() {
    if (state.currentFlashcardIndex > 0) {
        state.currentFlashcardIndex--;
        displayFlashcard();
    }
}

function nextCard() {
    if (state.currentFlashcardIndex < flashcardsData.length - 1) {
        state.currentFlashcardIndex++;
        displayFlashcard();
    }
}

function markKnown() {
    state.progress.flashcardsReviewed++;
    saveProgress();
    if (state.progress.flashcardsReviewed >= 50) {
        unlockAchievement('flashcard_50');
    }
    nextCard();
}

function markReview() {
    state.progress.flashcardsReviewed++;
    saveProgress();
    nextCard();
}

// Achievements
function showAchievements() {
    const grid = document.getElementById('achievementsGrid');
    grid.innerHTML = '';
    
    state.achievements.forEach(achievement => {
        const card = document.createElement('div');
        card.className = 'achievement-card ' + (achievement.unlocked ? 'unlocked' : 'locked');
        card.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <h3>${achievement.name}</h3>
            <p>${achievement.description}</p>
        `;
        grid.appendChild(card);
    });
    
    showScreen('achievementsScreen');
}

function unlockAchievement(id) {
    const achievement = state.achievements.find(a => a.id === id);
    if (achievement && !achievement.unlocked) {
        achievement.unlocked = true;
        saveAchievements();
        
        // Could show a notification here
        console.log('Achievement unlocked:', achievement.name);
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (state.currentScreen === 'flashcardsScreen') {
        if (e.key === 'ArrowLeft') prevCard();
        if (e.key === 'ArrowRight') nextCard();
        if (e.key === ' ') flipCard();
    }
});
