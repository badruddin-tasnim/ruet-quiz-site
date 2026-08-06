let questions = [];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const courseBadge = document.getElementById('course-badge');
const currentQSpan = document.getElementById('current-q');
const totalQSpan = document.getElementById('total-q');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const finalScore = document.getElementById('final-score');
const feedbackMsg = document.getElementById('feedback-msg');
const scoreCircle = document.querySelector('.score-circle');

const popup = document.getElementById('feedback-popup');
const popupText = document.getElementById('popup-text');


fetch('questions.json')
    .then(response => response.json())
    .then(data => {
        questions = data;
        totalQSpan.textContent = questions.length;
        const outOfTotal = document.getElementById('out-of-total');
        if (outOfTotal) outOfTotal.textContent = '/ ' + questions.length;
    })
    .catch(error => {
        console.error('Error loading questions:', error);
        alert('Failed to load questions. If opening directly from file://, you may need a local server (like Live Server) due to CORS restrictions.');
    });

startBtn.addEventListener('click', () => {
    switchScreen(startScreen, questionScreen);
    loadQuestion();
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    switchScreen(resultScreen, startScreen);
    scoreCircle.style.background = `conic-gradient(var(--primary-color) 0%, transparent 0%)`;
});

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    courseBadge.textContent = q.course;
    currentQSpan.textContent = currentQuestionIndex + 1;
    questionText.textContent = q.question;
    
    optionsContainer.innerHTML = '';
    nextBtn.classList.add('hidden');

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;
        btn.addEventListener('click', () => handleOptionClick(index, btn));
        optionsContainer.appendChild(btn);
    });
}

function handleOptionClick(selectedIndex, selectedBtn) {
    const q = questions[currentQuestionIndex];
    const isCorrect = selectedIndex === q.correctIndex;
    
    // Disable all options
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
        showPopup('Correct!', 'success');
    } else {
        selectedBtn.classList.add('wrong');
        allOptions[q.correctIndex].classList.add('correct');
        showPopup('Incorrect!', 'error');
    }

    nextBtn.classList.remove('hidden');
}

function showPopup(message, type) {
    popupText.textContent = message;
    popup.className = `popup show ${type}`;
    
    setTimeout(() => {
        popup.className = 'popup';
    }, 1500);
}

function showResults() {
    switchScreen(questionScreen, resultScreen);
    finalScore.textContent = score;
    
    let percentage = (score / questions.length) * 100;
    
    setTimeout(() => {
        scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, transparent ${percentage}%)`;
    }, 100);

    if (percentage === 100) {
        feedbackMsg.textContent = "Perfect! Excellent knowledge.";
    } else if (percentage >= 60) {
        feedbackMsg.textContent = "Great job! You passed.";
    } else {
        feedbackMsg.textContent = "Keep learning! You can do better.";
    }
}

function switchScreen(hideScreen, showScreen) {
    hideScreen.classList.remove('active');
    setTimeout(() => {
        showScreen.classList.add('active');
    }, 50);
}