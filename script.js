// ===== QUIZ 1 DATABASE - POLSKI NA NIEMIECKI =====
const quizData = [
    {
        question: "Jak się po niemiecku mówi 'wiosna'?",
        options: ["der Sommer", "der Frühling", "der Herbst", "der Winter", "die Jahreszeit"],
        correct: 1
    },
    {
        question: "Jak się po niemiecku mówi 'lato'?",
        options: ["der Winter", "der Herbst", "der Sommer", "der Frühling", "die Jahreszeit"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'jesień'?",
        options: ["der Sommer", "der Winter", "der Herbst", "der Frühling", "die Jahreszeit"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'zima'?",
        options: ["der Frühling", "der Sommer", "der Herbst", "der Winter", "die Jahreszeit"],
        correct: 3
    },
    {
        question: "Jak się po niemiecku mówi 'płaszcz'?",
        options: ["der Pullover", "der Mantel", "die Jacke", "der Schal", "der Rock"],
        correct: 1
    },
    {
        question: "Jak się po niemiecku mówi 'sweter'?",
        options: ["der Mantel", "der Schal", "der Pullover", "die Jacke", "die Bluse"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'czapka'?",
        options: ["der Schal", "der Rock", "die Mütze", "der Handschuh", "der Schuh"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'sukienka'?",
        options: ["das Kleid", "die Bluse", "die Hose", "die Jeans", "das T-Shirt"],
        correct: 0
    },
    {
        question: "Jak się po niemiecku mówi 'badminton'?",
        options: ["das Badminton", "das Radfahren", "das Rudern", "das Segeln", "das Skilaufen"],
        correct: 0
    },
    {
        question: "Jak się po niemiecku mówi 'jazda na rowerze'?",
        options: ["das Segeln", "das Badminton", "das Radfahren", "das Rudern", "das Skilaufen"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'hokej na lodzie'?",
        options: ["das Skilaufen", "das Rodeln", "das Eishockey", "das Schlittschuhlaufen", "das Badminton"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'jazda na łyżwach'?",
        options: ["das Eishockey", "das Schlittschuhlaufen", "das Rodeln", "das Skilaufen", "das Badminton"],
        correct: 1
    },
    {
        question: "Jak się po niemiecku mówi 'jazda na nartach'?",
        options: ["das Rodeln", "das Eishockey", "das Skilaufen", "das Schlittschuhlaufen", "das Badminton"],
        correct: 2
    },
    {
        question: "Jak się po niemiecku mówi 'bluzka'?",
        options: ["die Jacke", "die Bluse", "die Hose", "die Mütze", "der Rock"],
        correct: 1
    },
    {
        question: "Jak się po niemiecku mówi 'wioślarstwo'?",
        options: ["das Badminton", "das Radfahren", "das Rudern", "das Segeln", "das Skilaufen"],
        correct: 2
    }
];

// ===== QUIZ 2 DATABASE - NIEMIECKI NA POLSKI =====
const quizData2 = [
    {
        question: "Jak się po polsku mówi 'der Frühling'?",
        options: ["lato", "wiosna", "jesień", "zima", "rok"],
        correct: 1
    },
    {
        question: "Jak się po polsku mówi 'der Sommer'?",
        options: ["wiosna", "jesień", "lato", "zima", "rok"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'der Herbst'?",
        options: ["lato", "zima", "jesień", "wiosna", "rok"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'der Winter'?",
        options: ["wiosna", "lato", "jesień", "zima", "rok"],
        correct: 3
    },
    {
        question: "Jak się po polsku mówi 'der Mantel'?",
        options: ["sweter", "płaszcz", "kurtka", "szalik", "spódnica"],
        correct: 1
    },
    {
        question: "Jak się po polsku mówi 'der Pullover'?",
        options: ["płaszcz", "szalik", "sweter", "kurtka", "bluzka"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'die Mütze'?",
        options: ["szalik", "spódnica", "czapka", "rękawiczka", "but"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'das Kleid'?",
        options: ["sukienka", "bluzka", "spodnie", "dżinsy", "T-Shirt"],
        correct: 0
    },
    {
        question: "Jak się po polsku mówi 'das Badminton'?",
        options: ["badminton", "jazda na rowerze", "wioślarstwo", "żeglarstwo", "jazda na nartach"],
        correct: 0
    },
    {
        question: "Jak się po polsku mówi 'das Radfahren'?",
        options: ["żeglarstwo", "badminton", "jazda na rowerze", "wioślarstwo", "jazda na nartach"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'das Eishockey'?",
        options: ["jazda na nartach", "saneczkarstwo", "hokej na lodzie", "jazda na łyżwach", "badminton"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'das Schlittschuhlaufen'?",
        options: ["hokej na lodzie", "jazda na łyżwach", "saneczkarstwo", "jazda na nartach", "badminton"],
        correct: 1
    },
    {
        question: "Jak się po polsku mówi 'das Skilaufen'?",
        options: ["saneczkarstwo", "hokej na lodzie", "jazda na nartach", "jazda na łyżwach", "badminton"],
        correct: 2
    },
    {
        question: "Jak się po polsku mówi 'die Bluse'?",
        options: ["kurtka", "bluzka", "spodnie", "czapka", "spódnica"],
        correct: 1
    },
    {
        question: "Jak się po polsku mówi 'das Rudern'?",
        options: ["badminton", "jazda na rowerze", "wioślarstwo", "żeglarstwo", "jazda na nartach"],
        correct: 2
    }
];

// ===== WHACK-A-MOLE GAME DATA =====
const moleGameData = [
    { german: "Frühling", polish: "wiosna", article: "der", correct: true },
    { german: "Sommer", polish: "lato", article: "der", correct: true },
    { german: "Herbst", polish: "jesień", article: "der", correct: true },
    { german: "Winter", polish: "zima", article: "der", correct: true },
    { german: "Mantel", polish: "płaszcz", article: "der", correct: true },
    { german: "Pullover", polish: "sweter", article: "der", correct: true },
    { german: "Mütze", polish: "czapka", article: "die", correct: true },
    { german: "Kleid", polish: "sukienka", article: "das", correct: true },
    { german: "Badminton", polish: "badminton", article: "das", correct: true },
    { german: "Radfahren", polish: "jazda na rowerze", article: "das", correct: true },
    { german: "Rudern", polish: "wioślarstwo", article: "das", correct: true },
    { german: "Eishockey", polish: "hokej na lodzie", article: "das", correct: true },
    { german: "Skilaufen", polish: "jazda na nartach", article: "das", correct: true },
    { german: "Bluse", polish: "bluzka", article: "die", correct: true },
    { german: "Jacke", polish: "kurtka", article: "die", correct: true }
];

const moleGameWrongData = [
    { german: "Frühling", polish: "lato", article: "der", correct: false },
    { german: "Sommer", polish: "zima", article: "der", correct: false },
    { german: "Herbst", polish: "wiosna", article: "der", correct: false },
    { german: "Winter", polish: "jesień", article: "der", correct: false },
    { german: "Mantel", polish: "sweter", article: "der", correct: false },
    { german: "Pullover", polish: "płaszcz", article: "der", correct: false },
    { german: "Mütze", polish: "szalik", article: "die", correct: false },
    { german: "Kleid", polish: "bluzka", article: "das", correct: false },
    { german: "Badminton", polish: "jazda na nartach", article: "das", correct: false },
    { german: "Radfahren", polish: "żeglarstwo", article: "das", correct: false },
    { german: "Rudern", polish: "jazda na łyżwach", article: "das", correct: false },
    { german: "Eishockey", polish: "jazda na rowerze", article: "das", correct: false },
    { german: "Skilaufen", polish: "saneczkarstwo", article: "das", correct: false },
    { german: "Bluse", polish: "kurtka", article: "die", correct: false },
    { german: "Jacke", polish: "bluzka", article: "die", correct: false }
];

// ===== STATE VARIABLES =====
let currentQuestion = 0;
let score = 0;
let answered = false;
let selectedAnswer = null;
let currentQuizType = 'quiz1'; // 'quiz1' or 'quiz2'

// ===== MOLE GAME STATE =====
let moleLevel = 1;
let moleScore = 0;
let moleTimeLeft = 30;
let moleGameRunning = false;
let moleLevelStartTime = 0;
let activeHoles = [];
let moleGameTimer = null;
let moleLevelScore = 0;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeQuiz('quiz1');
    initializeHamburgerMenu();
    initializeScrollListener();
    initializeMoleGame();
});

// ===== HAMBURGER MENU =====
function initializeHamburgerMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navGrid = document.getElementById('nav-grid');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const navTiles = document.querySelectorAll('.nav-tile');
    
    // Toggle hamburger menu
    hamburgerBtn.addEventListener('click', function() {
        navMenu.classList.toggle('nav-collapsed');
        hamburgerBtn.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
    });
    
    // Close menu when clicking on overlay
    mobileMenuOverlay.addEventListener('click', function() {
        navMenu.classList.remove('nav-collapsed');
        hamburgerBtn.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
    });
    
    // Close menu when clicking on a nav tile
    navTiles.forEach(tile => {
        tile.addEventListener('click', function() {
            if (navMenu.classList.contains('nav-collapsed')) {
                navMenu.classList.remove('nav-collapsed');
                hamburgerBtn.classList.remove('active');
                mobileMenuOverlay.classList.remove('active');
            }
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('nav-collapsed');
            hamburgerBtn.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        }
    });
}

// ===== SCROLL LISTENER FOR DESKTOP HAMBURGER =====
function initializeScrollListener() {
    const navMenu = document.getElementById('nav-menu');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const scrollThreshold = 100; // pixels
    let isScrolledDown = false;
    
    window.addEventListener('scroll', function() {
        // Only apply scroll effect on desktop (> 768px)
        if (window.innerWidth > 768) {
            if (window.scrollY > scrollThreshold && !isScrolledDown) {
                isScrolledDown = true;
                navMenu.classList.add('scrolled');
            } else if (window.scrollY <= scrollThreshold && isScrolledDown) {
                isScrolledDown = false;
                navMenu.classList.remove('scrolled');
                // Close menu when scrolling back up
                navMenu.classList.remove('nav-collapsed');
                hamburgerBtn.classList.remove('active');
            }
        }
    });
}

// ===== NAVIGATION =====
function initializeNavigation() {
    const navTiles = document.querySelectorAll('.nav-tile');
    
    navTiles.forEach(tile => {
        tile.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===== QUIZ INITIALIZATION =====
function initializeQuiz(quizType = 'quiz1') {
    currentQuizType = quizType;
    const quizContainer = document.getElementById('quiz-container');
    const quiz2Container = document.getElementById('quiz2-container');
    
    // Determine which container to use
    const activeContainer = quizType === 'quiz1' ? quizContainer : quiz2Container;
    activeContainer.innerHTML = '';
    
    // Quiz Progress Bar
    const progressContainer = document.createElement('div');
    progressContainer.className = 'quiz-progress';
    const quizLength = quizType === 'quiz1' ? quizData.length : quizData2.length;
    progressContainer.innerHTML = `
        <span>Pytanie <span id="current-question">1</span>/<span id="total-questions">${quizLength}</span></span>
        <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" id="progress-fill" style="width: 0%"></div>
        </div>
    `;
    activeContainer.appendChild(progressContainer);
    
    // Quiz Content Container
    const quizContent = document.createElement('div');
    quizContent.id = 'quiz-content';
    activeContainer.appendChild(quizContent);
    
    currentQuestion = 0;
    score = 0;
    answered = false;
    selectedAnswer = null;
    
    displayQuestion();
}

// ===== DISPLAY QUESTION =====
function displayQuestion() {
    // Find the correct quiz content container based on current quiz type
    const quizzes = { quiz1: quizData, quiz2: quizData2 };
    const containerSelector = currentQuizType === 'quiz1' ? '#quiz-container' : '#quiz2-container';
    const container = document.querySelector(containerSelector);
    let quizContent = container.querySelector('#quiz-content');
    if (!quizContent) {
        quizContent = document.createElement('div');
        quizContent.id = 'quiz-content';
        container.appendChild(quizContent);
    }
    const question = quizzes[currentQuizType][currentQuestion];
    const quizLength = quizzes[currentQuizType].length;
    
    quizContent.innerHTML = `
        <div class="quiz-question">
            <div class="quiz-question-number">Pytanie ${currentQuestion + 1}/${quizLength}</div>
            <div class="quiz-question-text">${question.question}</div>
            <div class="quiz-options" id="quiz-options">
                ${question.options.map((option, index) => `
                    <label class="quiz-option">
                        <input type="radio" name="answer" value="${index}" ${answered ? 'disabled' : ''}>
                        <div class="quiz-label">
                            <span style="font-weight: 700; margin-right: 10px; color: var(--primary-color);">${String.fromCharCode(97 + index)}.</span>
                            <span>${option}</span>
                        </div>
                        <div class="quiz-feedback"></div>
                    </label>
                `).join('')}
            </div>
        </div>
        ${!answered ? `<div style="margin-top: 30px; text-align: center;"><button class="btn-quiz-start" onclick="submitAnswer()" style="opacity: 0.5; cursor: not-allowed;" id="submit-btn" disabled>Wyślij Odpowiedź</button></div>` : ''}
    `;
    
    // Add event listeners to radio buttons
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(button => {
        button.addEventListener('change', function() {
            selectedAnswer = parseInt(this.value);
            const submitBtn = document.getElementById('submit-btn');
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            }
        });
    });
    
    updateProgressBar();
}

// ===== UPDATE PROGRESS BAR =====
function updateProgressBar() {
    const containerSelector = currentQuizType === 'quiz1' ? '#quiz-container' : '#quiz2-container';
    const container = document.querySelector(containerSelector);
    const progressFill = container.querySelector('#progress-fill');
    const currentQuestionSpan = container.querySelector('#current-question');
    const quizzes = { quiz1: quizData, quiz2: quizData2 };
    const quizLength = quizzes[currentQuizType].length;
    const progress = ((currentQuestion + 1) / quizLength) * 100;
    
    if (progressFill) progressFill.style.width = progress + '%';
    if (currentQuestionSpan) currentQuestionSpan.textContent = currentQuestion + 1;
}

// ===== SUBMIT ANSWER =====
function submitAnswer() {
    if (selectedAnswer === null) return;
    
    answered = true;
    const quizzes = { quiz1: quizData, quiz2: quizData2 };
    const question = quizzes[currentQuizType][currentQuestion];
    const quizLength = quizzes[currentQuizType].length;
    const quizOptions = document.querySelectorAll('.quiz-option');
    const isCorrect = selectedAnswer === question.correct;
    
    // Show feedback for all options
    quizOptions.forEach((option, index) => {
        option.classList.add('disabled');
        const input = option.querySelector('input[type="radio"]');
        input.disabled = true;
        
        const feedback = option.querySelector('.quiz-feedback');
        
        if (index === question.correct) {
            option.classList.add('correct');
            feedback.textContent = '✓ Poprawna odpowiedź!';
            feedback.classList.add('show', 'correct');
        } else if (index === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
            feedback.textContent = '✗ Błędna odpowiedź!';
            feedback.classList.add('show', 'incorrect');
        }
    });
    
    // Update score
    if (isCorrect) {
        score++;
    }
    
    // Add next button
    const containerSelector = currentQuizType === 'quiz1' ? '#quiz-container' : '#quiz2-container';
    const container = document.querySelector(containerSelector);
    const quizContent = container.querySelector('#quiz-content');
    const existingButton = quizContent.querySelector('.btn-next');
    if (!existingButton) {
        const nextButton = document.createElement('button');
        nextButton.className = 'btn-quiz-start btn-next';
        nextButton.style.marginTop = '30px';
        nextButton.textContent = currentQuestion === quizLength - 1 ? 'Zobacz Wynik' : 'Następne Pytanie';
        nextButton.onclick = nextQuestion;
        quizContent.appendChild(nextButton);
    }
}

// ===== NEXT QUESTION =====
function nextQuestion() {
    const quizzes = { quiz1: quizData, quiz2: quizData2 };
    const quizLength = quizzes[currentQuizType].length;
    
    currentQuestion++;
    answered = false;
    selectedAnswer = null;
    
    if (currentQuestion < quizLength) {
        displayQuestion();
    } else {
        showResult();
    }
}

// ===== SHOW RESULT =====
function showResult() {
    const quizContainer = document.getElementById('quiz-container');
    const quiz2Container = document.getElementById('quiz2-container');
    const resultContainer = currentQuizType === 'quiz1' 
        ? document.getElementById('quiz-result') 
        : document.getElementById('quiz2-result');
    
    const activeContainer = currentQuizType === 'quiz1' ? quizContainer : quiz2Container;
    activeContainer.style.display = 'none';
    resultContainer.classList.remove('hidden');
    
    const quizzes = { quiz1: quizData, quiz2: quizData2 };
    const quizLength = quizzes[currentQuizType].length;
    const percentage = (score / quizLength) * 100;
    let message = '';
    
    if (percentage === 100) {
        message = '🏆 Muszę przyznać że przeczytałeś strone';
    } else if (percentage >= 90) {
        message = '🎉 Nawet niezle napisałeś';
    } else if (percentage >= 80) {
        message = '👍 Spróbuj poćwiczyć';
    } else if (percentage >= 70) {
        message = '📚 Spodziewałem się że lepiej napiszesz';
    } else {
        message = '💪 Powinieneś się w końcu wziąć za nauke :>';
    }
    
    document.getElementById(currentQuizType === 'quiz1' ? 'score-value' : 'score-value-2').textContent = score;
    document.getElementById(currentQuizType === 'quiz1' ? 'result-message' : 'result-message-2').textContent = message;
}

// ===== NAVIGATION BETWEEN QUIZZES =====
function nextQuiz() {
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('quiz2-container').style.display = 'block';
    
    // Scroll to quiz2
    const quiz2Section = document.getElementById('quiz2');
    quiz2Section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Initialize quiz 2
    setTimeout(() => {
        initializeQuiz('quiz2');
    }, 500);
}

function toMoleGame() {
    document.getElementById('quiz2-result').classList.add('hidden');
    document.getElementById('quiz2-container').style.display = 'none';
    
    // Scroll to mole game
    const moleSection = document.getElementById('mole');
    moleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function initializeMoleGame() {
    const gameContainer = document.getElementById('mole-game-container');
    gameContainer.innerHTML = `
        <div class="mole-game-header">
            <div class="mole-stats">
                <div class="mole-level">Poziom: <span id="mole-level">1</span>/10</div>
                <div class="mole-score">Wynik poziomu: <span id="mole-level-score">0</span>/50</div>
                <div class="mole-time">Czas: <span id="mole-time">30</span>s</div>
            </div>
            <div class="mole-total-score">Łączny wynik: <span id="mole-total-score">0</span></div>
        </div>
        
        <div class="mole-board">
            ${Array.from({length: 9}, (_, i) => `
                <div class="mole-hole" id="hole-${i}">
                    <div class="mole-mole" id="mole-${i}">
                        <div class="mole-content">
                            <div class="mole-text"></div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="mole-controls">
            <button class="btn-quiz-start" id="start-mole-btn" onclick="startMoleLevel()">Rozpocznij Grę</button>
        </div>
        
        <div id="mole-result" class="mole-result hidden">
            <div class="mole-result-content">
                <h3 id="mole-result-title"></h3>
                <p id="mole-result-text"></p>
                <button class="btn-quiz-start" id="next-level-btn" onclick="startMoleLevel()">Następny Poziom</button>
            </div>
        </div>
    `;
    
    moleLevel = 1;
    moleScore = 0;
    updateMoleUI();
}

function startMoleLevel() {
    if (moleLevel > 10) {
        showMoleGameEnd();
        return;
    }
    
    moleGameRunning = true;
    moleTimeLeft = 30 - (moleLevel - 1) * 3; // 30s, 27s, 24s, 21s...
    if (moleTimeLeft < 10) moleTimeLeft = 10;
    
    const startBtn = document.getElementById('start-mole-btn');
    const resultDiv = document.getElementById('mole-result');
    if (startBtn) startBtn.style.display = 'none';
    resultDiv.classList.add('hidden');
    
    // Clear all moles
    document.querySelectorAll('.mole-mole').forEach(m => {
        m.classList.remove('active');
        m.onclick = null;
    });
    activeHoles = [];
    
    moleLevelStartTime = Date.now();
    moleLevelScore = 0;
    document.getElementById('mole-level-score').textContent = moleLevelScore;
    
    // Draw initial moles
    spawnMoles();
    
    // Timer
    clearInterval(moleGameTimer);
    moleGameTimer = setInterval(() => {
        moleTimeLeft--;
        document.getElementById('mole-time').textContent = moleTimeLeft;
        
        if (moleTimeLeft <= 0) {
            endMoleLevel();
        } else {
            // Spawn new moles periodically
            if (moleTimeLeft % 2 === 0) {
                spawnMoles();
            }
        }
    }, 1000);
}

function spawnMoles() {
    if (!moleGameRunning) return;
    
    // Remove some old moles
    activeHoles.forEach(hole => {
        const mole = document.getElementById(`mole-${hole}`);
        if (mole) mole.classList.remove('active');
    });
    activeHoles = [];
    
    // Spawn new moles (1-3 at a time)
    const molesToSpawn = Math.min(3, Math.ceil(moleLevel / 2));
    for (let i = 0; i < molesToSpawn; i++) {
        const holeIndex = Math.floor(Math.random() * 9);
        if (!activeHoles.includes(holeIndex)) {
            activeHoles.push(holeIndex);
            const mole = document.getElementById(`mole-${holeIndex}`);
            
            // 70% chance correct, 30% chance wrong
            const isCorrect = Math.random() > 0.3;
            const dataSource = isCorrect ? moleGameData : moleGameWrongData;
            const wordData = dataSource[Math.floor(Math.random() * dataSource.length)];
            
            // Randomly choose German or Polish
            const isGerman = Math.random() > 0.5;
            const mainText = isGerman ? wordData.german : wordData.polish;
            const article = isGerman ? wordData.article : '';
            
            mole.querySelector('.mole-text').innerHTML = `${article ? article + ' ' : ''}<strong>${mainText}</strong>`;
            mole.classList.add('active');
            mole.dataset.isCorrect = isCorrect;
            
            // Click handler
            mole.onclick = (e) => {
                e.stopPropagation();
                hitMole(holeIndex, isCorrect);
            };
        }
    }
}

function hitMole(holeIndex, isCorrect) {
    const mole = document.getElementById(`mole-${holeIndex}`);
    if (!mole.classList.contains('active')) return;
    
    mole.classList.remove('active');
    mole.classList.add('hit');
    
    if (isCorrect) {
        // Correct click - add points
        moleLevelScore += 5;
        moleScore += 5;
        document.getElementById('mole-level-score').textContent = moleLevelScore;
        document.getElementById('mole-total-score').textContent = moleScore;
    } else {
        // Wrong click - reduce time by 1 second
        moleTimeLeft -= 1;
        if (moleTimeLeft < 0) moleTimeLeft = 0;
        document.getElementById('mole-time').textContent = moleTimeLeft;
    }
    
    // Check if level is complete
    if (moleLevelScore >= 50) {
        endMoleLevel();
    }
    
    setTimeout(() => mole.classList.remove('hit'), 300);
}

function endMoleLevel() {
    moleGameRunning = false;
    clearInterval(moleGameTimer);
    
    const levelScore = moleLevelScore;
    const resultDiv = document.getElementById('mole-result');
    const titleEl = document.getElementById('mole-result-title');
    const textEl = document.getElementById('mole-result-text');
    const nextBtn = document.getElementById('next-level-btn');
    
    if (levelScore >= 50) {
        titleEl.textContent = `🎉 Poziom ${moleLevel} Ukończony!`;
        textEl.textContent = `+67 punktów bonus! Łącznie: ${moleScore + 67} punktów`;
        moleScore += 67;
        document.getElementById('mole-total-score').textContent = moleScore;
        moleLevel++;
        document.getElementById('mole-level').textContent = moleLevel;
        nextBtn.textContent = moleLevel > 10 ? 'Koniec Gry' : `Poziom ${moleLevel}`;
    } else {
        titleEl.textContent = `😔 Poziom ${moleLevel} Niezaliczony`;
        textEl.textContent = `Zdobyłeś ${levelScore}/50 punktów. Spróbuj ponownie!`;
        nextBtn.textContent = 'Spróbuj Ponownie';
    }
    
    resultDiv.classList.remove('hidden');
}

function showMoleGameEnd() {
    const resultDiv = document.getElementById('mole-result');
    const titleEl = document.getElementById('mole-result-title');
    const textEl = document.getElementById('mole-result-text');
    const nextBtn = document.getElementById('next-level-btn');
    
    titleEl.textContent = '🏆 Gra Ukończona!';
    textEl.textContent = `Twój ostateczny wynik: ${moleScore} punktów!`;
    nextBtn.textContent = 'Wróć do Menu';
    nextBtn.onclick = () => {
        location.reload();
    };
    
    resultDiv.classList.remove('hidden');
}

function updateMoleUI() {
    document.getElementById('mole-level').textContent = moleLevel;
    document.getElementById('mole-time').textContent = moleTimeLeft;
    document.getElementById('mole-total-score').textContent = moleScore;
}

// ===== SMOOTH SCROLL POLYFILL =====
if (!CSS.supports('scroll-behavior', 'smooth')) {
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(e.target.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

// ===== ACCESSIBILITY IMPROVEMENTS =====
// Keyboard navigation for quiz
document.addEventListener('keydown', function(e) {
    const quizzes = { quiz1: quizData, quiz2: quizData2 };
    const quizLength = quizzes[currentQuizType].length;
    
    if (!answered && currentQuestion < quizLength) {
        const key = e.key.toLowerCase();
        if (key >= 'a' && key <= 'e') {
            const index = key.charCodeAt(0) - 97;
            if (index < quizzes[currentQuizType][currentQuestion].options.length) {
                const radio = document.querySelector(`input[name="answer"][value="${index}"]`);
                if (radio) {
                    radio.click();
                }
            }
        } else if (e.key === 'Enter') {
            const submitBtn = document.getElementById('submit-btn');
            if (submitBtn && !submitBtn.disabled) {
                submitAnswer();
            }
        }
    } else if (answered && e.key === 'Enter') {
        const nextBtn = document.querySelector('.btn-next');
        if (nextBtn) {
            nextBtn.click();
        }
    }
});
