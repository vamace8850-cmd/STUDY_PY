// ============================================
// QUIZ SELECTION & PREVIEW
// ============================================

// ============================================
// THEME MANAGEMENT
// ============================================

function initializeTheme() {
    const isDarkMode = localStorage.getItem('quizDarkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        updateThemeToggleButton(true);
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('quizDarkMode', isDarkMode);
    updateThemeToggleButton(isDarkMode);
}

function updateThemeToggleButton(isDarkMode) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
        themeToggle.title = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode';
    }
}

const quizzes = [
    {
        id: 'force-motion-class10',
        title: 'Force & Motion Quiz',
        subtitle: 'Class 10 Physics',
        description: 'Test your knowledge on Balanced Forces, Unbalanced Forces, and Newton\'s Laws of Motion.',
        questions: 25,
        difficulty: 'Medium',
        estimatedTime: '5-7 mins',
        class: 'Class 10',
        subject: 'Physics',
        chapter: 'Force & Motion',
        icon: '🚀',
        url: 'quiz-force-motion.html'
    },
    {
        id: 'motion-time-class9',
        title: 'Motion & Time Quiz',
        subtitle: 'Class 9 Physics',
        description: 'Test your knowledge on Speed, Distance, Acceleration, and other concepts related to Motion and Time.',
        questions: 50,
        difficulty: 'Medium',
        estimatedTime: '8-10 mins',
        class: 'Class 9',
        subject: 'Physics',
        chapter: 'Motion & Time',
        icon: '⚛️',
        url: 'quiz-motion-time.html'
    },
    {
        id: 'atoms-molecules-class9',
        title: 'Atoms & Molecules',
        subtitle: 'Class 9 Chemistry',
        description: 'Explore atomic structure, isotopes, molecules, and molar mass concepts.',
        questions: 40,
        difficulty: 'Easy',
        estimatedTime: '6-8 mins',
        class: 'Class 9',
        subject: 'Chemistry',
        chapter: 'Atoms & Molecules',
        icon: '⚛️',
        url: 'quiz.html?quiz=atoms-molecules-class9' // Placeholder URL
    },
    {
        id: 'number-system-class9',
        title: 'Number System',
        subtitle: 'Class 9 Maths',
        description: 'Test your knowledge on real numbers, rational/irrational numbers, and number line.',
        questions: 35,
        difficulty: 'Medium',
        estimatedTime: '5-7 mins',
        class: 'Class 9',
        subject: 'Maths',
        chapter: 'Number System',
        icon: '🔢',
        url: 'quiz.html?quiz=number-system-class9' // Placeholder URL
    }
];

let selectedQuizId = null;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    initializeTheme();

    renderQuizzes();
    setupModalListeners();

    // Setup theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

function renderQuizzes() {
    const quizSelection = document.getElementById('quizSelection');
    quizSelection.innerHTML = '';

    quizzes.forEach(quiz => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.innerHTML = `
            <div class="quiz-card-icon">${quiz.icon}</div>
            <div class="quiz-card-content">
                <h3>${quiz.title}</h3>
                <p class="quiz-card-subtitle">${quiz.subtitle}</p>
                <div class="quiz-card-meta">
                    <span>📝 ${quiz.questions} Q</span>
                    <span>📊 ${quiz.difficulty}</span>
                    <span>⏱️ ${quiz.estimatedTime}</span>
                </div>
            </div>
            <div class="quiz-card-footer">
                <button class="preview-btn" data-quiz-id="${quiz.id}">Preview</button>
                <button class="start-btn" data-quiz-id="${quiz.id}">Start Quiz →</button>
            </div>
        `;
        quizSelection.appendChild(card);

        // Add event listeners for preview button, start button and card click (excluding buttons)
        const previewButton = card.querySelector('.preview-btn');
        if (previewButton) {
            previewButton.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent card click from firing
                showQuizModal(quiz);
            });
        }

        // Wire start button to either go to a specific URL or use the generic startQuiz handler
        const startButton = card.querySelector('.start-btn');
        if (startButton) {
            startButton.addEventListener('click', (e) => {
                e.stopPropagation();
                if (quiz.url) {
                    // navigate to the specific quiz page
                    window.location.href = quiz.url;
                } else {
                    // start using the generic handler (resume=false)
                    startQuiz(quiz, false);
                }
            });
        }

        // Add event listener for general card click (excluding buttons)
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('start-btn') && !e.target.closest('.start-btn') &&
                !e.target.classList.contains('preview-btn') && !e.target.closest('.preview-btn')) {
                showQuizModal(quiz);
            }
        });
    });
}

function showQuizModal(quiz) {
    selectedQuizId = quiz.id;

    // Update modal content
    document.getElementById('modalTitle').textContent = quiz.title;
    document.getElementById('modalSubtitle').textContent = quiz.subtitle;
    document.getElementById('detailQuestions').textContent = `${quiz.questions} Questions`;
    document.getElementById('detailDifficulty').textContent = quiz.difficulty;
    document.getElementById('detailTime').textContent = `~${quiz.estimatedTime}`;
    document.getElementById('detailClass').textContent = quiz.class;
    document.getElementById('modalDescription').textContent = quiz.description;

    // Check if quiz was already started
    const savedProgress = localStorage.getItem(`quiz_progress_${quiz.id}`);
    const resumeSection = document.getElementById('modalResume');
    const modalStart = document.getElementById('modalStart');
    const modalContinue = document.getElementById('modalContinue');

    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        const resumeQuestionNum = progress.currentQuestion + 1;
        document.getElementById('resumeQuestion').textContent = resumeQuestionNum;
        resumeSection.style.display = 'block';
        modalStart.style.display = 'none';
        modalContinue.onclick = () => startQuiz(quiz, true);
    } else {
        resumeSection.style.display = 'none';
        modalStart.style.display = 'block';
        modalStart.onclick = () => startQuiz(quiz, false);
    }

    // Show modal
    document.getElementById('quizModal').style.display = 'flex';
}

function startQuiz(quiz, resume = false) {
    // All quizzes now have a dedicated URL
    const resumeParam = resume ? '?resume=true' : '';
    window.location.href = `${quiz.url}${resumeParam}`;
}

function setupModalListeners() {
    const modal = document.getElementById('quizModal');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');

    modalClose.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modalCancel.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}
