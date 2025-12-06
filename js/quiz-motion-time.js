/* ============================================
   MOTION & TIME INTERACTIVE QUIZ ENGINE
   Premium Quiz System with AI Integration
   ============================================ */

class MotionTimeQuiz {
    constructor(containerId, apiKey = null) {
        this.container = document.getElementById(containerId);
        this.apiKey = apiKey;
        this.currentQuizData = null;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answers = [];
        this.timeLeft = 0;
        this.timerInterval = null;
        this.quizStarted = false;
        this.quizCompleted = false;
        this.startTime = null;
        this.totalTime = 0;
        this.isSubmitting = false;
        this.questionList = [];
    }

    /**
     * Load quiz data from JSON file
     */
    async loadQuizData(dataUrl = 'data/quiz-mcq-motion-time.json') {
        try {
            console.log('[Quiz] Loading quiz data from', dataUrl);
            const response = await fetch(dataUrl);
            const data = await response.json();
            this.currentQuizData = data.quizzes[0]; // Get first quiz
            console.log('[Quiz] Quiz data loaded:', this.currentQuizData.title);
            return this.currentQuizData;
        } catch (error) {
            console.error('[Quiz] Error loading quiz data:', error);
            alert('Failed to load quiz data. Please refresh the page.');
            return null;
        }
    }

    /**
     * Initialize quiz - create UI elements
     */
    async init() {
        if (!this.currentQuizData) {
            await this.loadQuizData();
        }

        this.container.innerHTML = '';
        this.renderQuizHome();
    }

    /**
     * Render quiz home screen
     */
    renderQuizHome() {
        const homeHTML = `
            <div class="quiz-container quiz-home">
                <div class="quiz-card">
                    <div class="quiz-header">
                        <h1 class="quiz-title">📚 ${this.currentQuizData.title}</h1>
                        <p class="quiz-subtitle">${this.currentQuizData.description}</p>
                    </div>

                    <div class="quiz-stats">
                        <div class="stat-box">
                            <span class="stat-icon">📋</span>
                            <div>
                                <p class="stat-label">Total Questions</p>
                                <p class="stat-value">${this.currentQuizData.totalQuestions}</p>
                            </div>
                        </div>
                        <div class="stat-box">
                            <span class="stat-icon">✅</span>
                            <div>
                                <p class="stat-label">Passing Score</p>
                                <p class="stat-value">${this.currentQuizData.passingScore}%</p>
                            </div>
                        </div>
                        <div class="stat-box">
                            <span class="stat-icon">⏱️</span>
                            <div>
                                <p class="stat-label">Time Limit</p>
                                <p class="stat-value">90 sec/Q</p>
                            </div>
                        </div>
                    </div>

                    <div class="quiz-options">
                        <label class="quiz-checkbox">
                            <input type="checkbox" id="enableTimer" checked>
                            <span>Enable Timer</span>
                        </label>
                        <label class="quiz-checkbox">
                            <input type="checkbox" id="shuffleQuestions" checked>
                            <span>Shuffle Questions</span>
                        </label>
                    </div>

                    <button class="btn btn-primary btn-lg" onclick="window.quizInstance.startQuiz()">
                        🚀 Start Quiz
                    </button>
                </div>
            </div>
        `;

        this.container.innerHTML = homeHTML;
    }

    /**
     * Start the quiz
     */
    startQuiz() {
        const enableTimer = document.getElementById('enableTimer').checked;
        const shuffleQuestions = document.getElementById('shuffleQuestions').checked;

        // Initialize question list
        this.questionList = [...this.currentQuizData.questions];
        
        if (shuffleQuestions) {
            this.questionList = this.shuffleArray(this.questionList);
        }

        this.quizStarted = true;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answers = new Array(this.questionList.length).fill(null);
        this.timeLeft = enableTimer ? 90 : 0;
        this.startTime = Date.now();
        this.totalTime = 0;

        this.renderQuestion();

        if (enableTimer && this.timeLeft > 0) {
            this.startTimer();
        }
    }

    /**
     * Render current question
     */
    renderQuestion() {
        if (this.currentQuestionIndex >= this.questionList.length) {
            this.showResults();
            return;
        }

        const question = this.questionList[this.currentQuestionIndex];
        const progress = ((this.currentQuestionIndex + 1) / this.questionList.length) * 100;

        let questionHTML = `
            <div class="quiz-container quiz-question">
                <div class="quiz-top-bar">
                    <div class="quiz-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="progress-text">
                            Question ${this.currentQuestionIndex + 1} of ${this.questionList.length}
                        </div>
                    </div>
                    <button class="btn btn-exit" onclick="window.quizInstance.exitQuiz()">Exit Quiz 🚪</button>
                </div>

                <div class="quiz-card">
                    <div class="quiz-header">
                        <div class="question-badge">Q${question.id}</div>
                        <h2 class="question-text">${question.question}</h2>
                    </div>

                    <div class="options-container">
        `;

        // Render answer options
        question.options.forEach((option, index) => {
            const isSelected = this.answers[this.currentQuestionIndex] === index;
            const isCorrect = index === question.correctAnswer;
            const answered = this.isSubmitting;

            let optionClass = 'option-btn';
            if (isSelected) optionClass += ' selected';
            if (answered && isCorrect) optionClass += ' correct';
            if (answered && isSelected && !isCorrect) optionClass += ' incorrect';

            questionHTML += `
                <button class="${optionClass}" onclick="window.quizInstance.selectAnswer(${index})" ${answered ? 'disabled' : ''}>
                    <span class="option-letter">${String.fromCharCode(65 + index)})</span>
                    <span class="option-text">${option}</span>
                    ${answered && isCorrect ? '<span class="option-icon">✅</span>' : ''}
                    ${answered && isSelected && !isCorrect ? '<span class="option-icon">❌</span>' : ''}
                </button>
            `;
        });

        questionHTML += `
                    </div>

                    <div class="quiz-navigation">
                        <button class="btn btn-small" onclick="window.quizInstance.previousQuestion()" ${this.currentQuestionIndex === 0 ? 'disabled' : ''}>
                            ⬅️ Previous
                        </button>
                        <button class="btn btn-tertiary" onclick="window.quizInstance.askAI('${question.question}')">
                            🤖 Ask AI
                        </button>
                        <button class="btn btn-small" onclick="window.quizInstance.nextQuestion()" ${this.answers[this.currentQuestionIndex] === null || this.isSubmitting ? 'disabled' : ''}>
                            Next ➡️
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Show timer if enabled
        if (this.timeLeft > 0) {
            const circumference = 2 * Math.PI * 35; // r = 35
            const offset = circumference - (this.timeLeft / 90) * circumference;

            questionHTML = `
                <div class="quiz-timer">
                    <svg class="quiz-timer-svg" viewBox="0 0 80 80">
                        <circle class="timer-circle-bg" cx="40" cy="40" r="35"></circle>
                        <circle class="timer-circle-progress" cx="40" cy="40" r="35"
                                style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${offset};">
                        </circle>
                    </svg>
                    <div class="timer-text">${this.timeLeft}</div>
                </div>
            ` + questionHTML;
        }

        this.container.innerHTML = questionHTML;
        this.isSubmitting = false;
    }

    /**
     * Select an answer
     */
    selectAnswer(optionIndex) {
        if (this.answers[this.currentQuestionIndex] === null && !this.isSubmitting) {
            this.answers[this.currentQuestionIndex] = optionIndex;
            const question = this.questionList[this.currentQuestionIndex];
            
            if (optionIndex === question.correctAnswer) {
                this.score++;
            }
            
            this.isSubmitting = true;
            this.renderQuestion();

            // Automatically move to the next question after a delay
            setTimeout(() => {
                this.nextQuestion();
            }, 1200);
        }
    }

    /**
     * Save progress so the user can resume later
     */
    saveProgress() {
        try {
            const id = (this.currentQuizData && (this.currentQuizData.id || this.currentQuizData.title)) || 'motion_time_quiz';
            const key = `quiz_progress_${id}`;
            const progress = {
                id,
                title: this.currentQuizData?.title || 'Motion & Time',
                currentIndex: this.currentQuestionIndex,
                answers: this.answers,
                score: this.score,
                timeLeft: this.timeLeft,
                totalTime: this.totalTime || Math.floor((Date.now() - (this.startTime || Date.now())) / 1000),
                savedAt: Date.now()
            };

            localStorage.setItem(key, JSON.stringify(progress));
            console.log('[Quiz] Progress saved to', key);
        } catch (err) {
            console.warn('[Quiz] Failed to save progress', err);
        }
    }

    /**
     * Exit the quiz and return to the quiz catalog (saves progress)
     */
    exitQuiz() {
        if (!confirm('Exit quiz? Your progress will be saved and you can resume later.')) return;
        clearInterval(this.timerInterval);
        this.saveProgress();
        window.location.href = 'quiz-select.html';
    }

    /**
     * Navigate to previous question
     */
    previousQuestion() {
        if (this.currentQuestionIndex > 0 && !this.isSubmitting) {
            this.currentQuestionIndex--;
            this.renderQuestion();
        }
    }

    /**
     * Navigate to next question
     */
    nextQuestion() {
        if (this.currentQuestionIndex < this.questionList.length) {
            this.currentQuestionIndex++;
            this.renderQuestion();
        }
    }

    /**
     * Start quiz timer
     */
    startTimer() {
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            const timerText = document.querySelector('.timer-text');
            const timerProgress = document.querySelector('.timer-circle-progress');

            if (timerText && timerProgress) {
                timerText.textContent = this.timeLeft;

                const circumference = 2 * Math.PI * 35;
                const offset = circumference - (this.timeLeft / 90) * circumference;
                timerProgress.style.strokeDashoffset = offset;

                timerProgress.classList.remove('critical', 'warning');
                if (this.timeLeft <= 10) {
                    timerProgress.classList.add('critical');
                } else if (this.timeLeft <= 30) {
                    timerProgress.classList.add('warning');
                }
            }

            if (this.timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.nextQuestion();
            }
        }, 1000);
    }

    /**
     * Show quiz results
     */
    showResults() {
        clearInterval(this.timerInterval);
        this.quizCompleted = true;
        this.totalTime = Math.floor((Date.now() - this.startTime) / 1000);

        const totalQuestions = this.questionList.length;
        const answeredQuestions = this.answers.filter(a => a !== null).length;
        const skippedQuestions = totalQuestions - answeredQuestions;
        const incorrectAnswers = answeredQuestions - this.score;

        const percentage = totalQuestions > 0 ? Math.round((this.score / totalQuestions) * 100) : 0;
        const passed = percentage >= this.currentQuizData.passingScore;
        const performance = percentage >= 80 ? '🌟 Excellent!' : percentage >= 60 ? '👍 Good!' : '📚 Keep Learning!';

        const minutes = Math.floor(this.totalTime / 60);
        const seconds = this.totalTime % 60;
        const timeTaken = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        const resultsHTML = `
            <div class="quiz-container quiz-results">
                <div class="quiz-card">
                    <div class="results-header">
                        <div class="results-icon">${passed ? '🎉' : '📊'}</div>
                        <h1 class="results-title">${performance}</h1>
                        <p class="results-subtitle">${passed ? 'You passed the quiz!' : 'Try again to improve your score!'}</p>
                    </div>

                    <div class="results-score">
                        <div class="score-circle">
                            <svg viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="45" class="score-bg"></circle>
                                <circle cx="50" cy="50" r="45" class="score-fill" style="stroke-dashoffset: ${283 - (percentage / 100) * 283}"></circle>
                            </svg>
                            <div class="score-text">
                                <span class="score-value">${percentage}%</span>
                                <span class="score-label">Score</span>
                            </div>
                        </div>
                    </div>

                    <div class="results-stats">
                        <div class="result-stat">
                            <span class="stat-icon" style="color: #3aff62;">✅</span>
                            <div>
                                <p class="stat-label">Correct Answers</p>
                                <p class="stat-value">${this.score}/${totalQuestions}</p>
                            </div>
                        </div>
                        <div class="result-stat">
                            <span class="stat-icon" style="color: #ff2e57;">❌</span>
                            <div>
                                <p class="stat-label">Wrong Answers</p>
                                <p class="stat-value">${incorrectAnswers}/${totalQuestions}</p>
                            </div>
                        </div>
                        <div class="result-stat">
                            <span class="stat-icon" style="color: #ffed4e;">⏭️</span>
                            <div>
                                <p class="stat-label">Skipped</p>
                                <p class="stat-value">${skippedQuestions}/${totalQuestions}</p>
                            </div>
                        </div>
                        <div class="result-stat">
                            <span class="stat-icon" style="color: #44caff;">⏱️</span>
                            <div>
                                <p class="stat-label">Time Taken</p>
                                <p class="stat-value">${timeTaken}</p>
                            </div>
                        </div>
                    </div>

                    <div class="results-review">
                        <h3>📝 Review Your Answers</h3>
                        <div class="review-items">
        `;

        // Show review of all questions
        this.questionList.forEach((question, index) => {
            const answered = this.answers[index];
            const isCorrect = answered !== null && answered === question.correctAnswer;
            const answerText = answered !== null ? question.options[answered] : 'Not answered';

            resultsHTML += `
                <div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-question">
                        <span class="review-number">Q${question.id}</span>
                        <span class="review-status">${isCorrect ? '✅' : '❌'}</span>
                    </div>
                    <p class="review-text">${question.question}</p>
                    <p class="review-answer">Your answer: <strong>${answerText}</strong></p>
                    ${!isCorrect ? `<p class="review-correct">Correct answer: <strong>${question.options[question.correctAnswer]}</strong></p>` : ''}
                </div>
            `;
        });

        resultsHTML += `
                        </div>
                    </div>

                    <div class="quiz-actions">
                        <button class="btn btn-primary btn-lg" onclick="window.quizInstance.retakeQuiz()">
                            🔄 Retake Quiz
                        </button>
                        <button class="btn btn-secondary btn-lg" onclick="window.quizInstance.backToHome()">
                            🏠 Back to Home
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = resultsHTML;
    }

    /**
     * Retake quiz
     */
    retakeQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answers = [];
        this.quizCompleted = false;
        this.startQuiz();
    }

    /**
     * Go back to home
     */
    backToHome() {
        this.quizStarted = false;
        this.quizCompleted = false;
        this.renderQuizHome();
    }

    /**
     * Ask AI for hints/explanation
     */
    async askAI(questionText) {
        if (!this.apiKey) {
            alert('AI Assistant not available. API key not configured.');
            return;
        }

        // Show loading modal immediately
        this.showAIResponse('<div class="ai-loading"><div></div><div></div><div></div></div><p>AI Assistant is thinking...</p>');


        const currentQuestion = this.questionList[this.currentQuestionIndex];
        const userAnswer = this.answers[this.currentQuestionIndex];
        const selectedOption = userAnswer !== null ? currentQuestion.options[userAnswer] : 'Not answered yet';

        const prompt = `
        Question: ${questionText}
        
        Options:
        ${currentQuestion.options.map((opt, idx) => `${String.fromCharCode(65 + idx)}) ${opt}`).join('\n')}
        
        User's answer: ${selectedOption}
        Correct answer: ${currentQuestion.options[currentQuestion.correctAnswer]}
        
        Please provide:
        1. A hint to help understand the correct answer
        2. A brief concept explanation
        3. Why the correct answer is right
        4. Common misconceptions students have about this topic
        
        Keep the explanation concise and clear for high school students.
        `;

        try {
            const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + this.apiKey, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt
                                }
                            ]
                        }
                    ]
                })
            });

            const result = await response.json();
            const aiResponse = result.candidates?.[0]?.content?.parts?.[0]?.text || 'Unable to get AI response';

            // Update the modal with the actual response
            const modalContent = document.querySelector('.ai-modal-content');
            if (modalContent) modalContent.innerHTML = aiResponse.split('\n').map(line => `<p>${line}</p>`).join('');

        } catch (error) {
            console.error('Error calling AI API:', error);
            alert('Error getting AI assistance. Please try again.');
        }
    }

    /**
     * Display AI response in modal
     */
    showAIResponse(response) {
        // If a modal is already open, just update its content
        const existingModal = document.querySelector('.ai-modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }

        const modal = document.createElement('div');
        modal.className = 'ai-modal-overlay'; 

        modal.innerHTML = `
            <div class="ai-modal">
                <div class="ai-modal-header">
                    <h3>🤖 AI Assistant Response</h3>
                    <button onclick="this.closest('.ai-modal-overlay').remove()" class="ai-close">✕</button>
                </div>
                <div class="ai-modal-content">
                    ${response}
                </div>
                <div class="ai-modal-footer">
                    <button class="btn btn-primary" onclick="this.closest('.ai-modal-overlay').remove()">Got it!</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        const newModal = document.querySelector('.ai-modal-overlay');
        newModal.style.display = 'flex'; // Show modal

        newModal.onclick = (e) => {
            if (e.target === newModal) {
                newModal.remove();
            }
        };
    }

    /**
     * Shuffle array (Fisher-Yates algorithm)
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Global instance
window.quizInstance = null;

/**
 * Initialize quiz when DOM is ready
 */
document.addEventListener('DOMContentLoaded', async () => {
    const apiKey = 'AIzaSyACtw-0Z6-z9vgm0p74PNNelaDAXWMrsvs'; // Quiz AI API key
    window.quizInstance = new MotionTimeQuiz('quiz-container', apiKey);
    await window.quizInstance.init();
});