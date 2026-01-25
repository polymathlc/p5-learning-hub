// P5 Science Hub - Interactive Textbook
// Main Application Logic

let state = {
    currentScreen: 'home',
    currentTopic: null,
    currentSectionIndex: 0,
    currentQuiz: [],
    currentQuestionIndex: 0,
    score: 0,
    progress: loadProgress()
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTopics();
    updateProgressDisplay();
});

// Progress
function loadProgress() {
    const saved = localStorage.getItem('p5science_progress');
    return saved ? JSON.parse(saved) : {
        completedSections: {},
        quizScores: {},
        totalSectionsRead: 0
    };
}

function saveProgress() {
    localStorage.setItem('p5science_progress', JSON.stringify(state.progress));
}

function updateProgressDisplay() {
    let totalSections = 0;
    let completedSections = 0;
    
    topicsData.forEach(topic => {
        totalSections += topic.sections.length;
        const topicCompleted = state.progress.completedSections[topic.id] || [];
        completedSections += topicCompleted.length;
    });
    
    const percent = Math.round((completedSections / totalSections) * 100);
    document.getElementById('progressFill').style.width = percent + '%';
    document.getElementById('progressText').textContent = percent + '%';
}

// Navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    state.currentScreen = screenId;
    window.scrollTo(0, 0);
}

function goHome() {
    showScreen('homeScreen');
    renderTopics();
}

// Render Topics
function renderTopics() {
    const grid = document.getElementById('topicsGrid');
    grid.innerHTML = '';
    
    topicsData.forEach(topic => {
        const completedSections = state.progress.completedSections[topic.id] || [];
        const totalSections = topic.sections.length;
        const quizScore = state.progress.quizScores[topic.id];
        
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.style.setProperty('--topic-color', topic.color);
        card.onclick = () => openTopic(topic);
        
        let statusText = `${completedSections.length}/${totalSections} sections`;
        if (quizScore !== undefined) {
            statusText += ` • Quiz: ${quizScore}%`;
        }
        
        card.innerHTML = `
            <span class="topic-icon">${topic.icon}</span>
            <h3>${topic.name}</h3>
            <p>${topic.description}</p>
            <div class="topic-progress">
                ${completedSections.length === totalSections ? '✅' : '📖'} ${statusText}
            </div>
        `;
        grid.appendChild(card);
    });
}

// Open Topic
function openTopic(topic) {
    state.currentTopic = topic;
    state.currentSectionIndex = 0;
    
    // Set header
    document.getElementById('topicIcon').textContent = topic.icon;
    document.getElementById('topicTitle').textContent = topic.name;
    
    // Render tabs
    renderTabs();
    
    // Show content
    renderSection();
    
    showScreen('learnScreen');
}

function renderTabs() {
    const tabs = document.getElementById('learnTabs');
    tabs.innerHTML = '';
    
    const completedSections = state.progress.completedSections[state.currentTopic.id] || [];
    
    state.currentTopic.sections.forEach((section, index) => {
        const tab = document.createElement('button');
        tab.className = 'learn-tab';
        if (index === state.currentSectionIndex) tab.classList.add('active');
        if (completedSections.includes(index)) tab.classList.add('completed');
        tab.textContent = section.title;
        tab.onclick = () => goToSection(index);
        tabs.appendChild(tab);
    });
    
    // Add Quiz tab
    const quizTab = document.createElement('button');
    quizTab.className = 'learn-tab';
    quizTab.textContent = '📝 Quiz';
    quizTab.onclick = () => startTopicQuiz();
    tabs.appendChild(quizTab);
}

function goToSection(index) {
    state.currentSectionIndex = index;
    renderTabs();
    renderSection();
}

function renderSection() {
    const section = state.currentTopic.sections[state.currentSectionIndex];
    const content = document.getElementById('learnContent');
    content.innerHTML = section.content;
    
    // Update navigation
    const total = state.currentTopic.sections.length;
    const current = state.currentSectionIndex + 1;
    
    document.getElementById('sectionIndicator').textContent = `${current} / ${total}`;
    document.getElementById('prevBtn').disabled = state.currentSectionIndex === 0;
    
    const nextBtn = document.getElementById('nextBtn');
    if (state.currentSectionIndex === total - 1) {
        nextBtn.textContent = 'Take Quiz →';
    } else {
        nextBtn.textContent = 'Next →';
    }
    
    // Mark section as read
    markSectionComplete(state.currentSectionIndex);
}

function markSectionComplete(index) {
    const topicId = state.currentTopic.id;
    if (!state.progress.completedSections[topicId]) {
        state.progress.completedSections[topicId] = [];
    }
    if (!state.progress.completedSections[topicId].includes(index)) {
        state.progress.completedSections[topicId].push(index);
        state.progress.totalSectionsRead++;
        saveProgress();
        updateProgressDisplay();
        renderTabs();
    }
}

function prevSection() {
    if (state.currentSectionIndex > 0) {
        state.currentSectionIndex--;
        renderTabs();
        renderSection();
    }
}

function nextSection() {
    if (state.currentSectionIndex < state.currentTopic.sections.length - 1) {
        state.currentSectionIndex++;
        renderTabs();
        renderSection();
    } else {
        startTopicQuiz();
    }
}

// Quiz
function startTopicQuiz() {
    state.currentQuiz = [...state.currentTopic.questions].sort(() => Math.random() - 0.5);
    state.currentQuestionIndex = 0;
    state.score = 0;
    
    showScreen('quizScreen');
    displayQuestion();
}

function displayQuestion() {
    const q = state.currentQuiz[state.currentQuestionIndex];
    const total = state.currentQuiz.length;
    const current = state.currentQuestionIndex + 1;
    
    document.getElementById('questionCounter').textContent = `${current}/${total}`;
    document.getElementById('quizProgressFill').style.width = ((current - 1) / total * 100) + '%';
    document.getElementById('questionText').textContent = q.question;
    
    // Hide feedback and next button
    document.getElementById('quizFeedback').classList.remove('show');
    document.getElementById('nextQuizBtn').classList.remove('show');
    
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
    
    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === q.correct) btn.classList.add('correct');
        else if (i === index && !isCorrect) btn.classList.add('incorrect');
    });
    
    if (isCorrect) state.score++;
    
    const feedback = document.getElementById('quizFeedback');
    document.getElementById('feedbackIcon').textContent = isCorrect ? '✅' : '❌';
    document.getElementById('feedbackText').textContent = isCorrect ? 'Correct!' : 'Not quite right';
    document.getElementById('feedbackExplanation').textContent = q.explanation;
    feedback.classList.add('show');
    
    const nextBtn = document.getElementById('nextQuizBtn');
    nextBtn.classList.add('show');
    nextBtn.textContent = state.currentQuestionIndex < state.currentQuiz.length - 1 ? 'Next Question →' : 'See Results →';
}

function nextQuestion() {
    if (state.currentQuestionIndex < state.currentQuiz.length - 1) {
        state.currentQuestionIndex++;
        displayQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    const total = state.currentQuiz.length;
    const score = state.score;
    const percentage = Math.round((score / total) * 100);
    
    // Save score
    state.progress.quizScores[state.currentTopic.id] = percentage;
    saveProgress();
    updateProgressDisplay();
    
    // Display results
    let icon, title, message;
    if (percentage >= 80) {
        icon = '🏆';
        title = 'Excellent!';
        message = "You've mastered this topic!";
    } else if (percentage >= 60) {
        icon = '🎉';
        title = 'Good Job!';
        message = "Keep up the good work!";
    } else {
        icon = '📚';
        title = 'Keep Learning!';
        message = 'Review the notes and try again!';
    }
    
    document.getElementById('resultsIcon').textContent = icon;
    document.getElementById('resultsTitle').textContent = title;
    document.getElementById('resultsMessage').textContent = message;
    document.getElementById('scoreNumber').textContent = score;
    document.querySelector('.score-total').textContent = '/ ' + total;
    
    showScreen('resultsScreen');
}

function retryQuiz() {
    startTopicQuiz();
}

function exitQuiz() {
    openTopic(state.currentTopic);
}
