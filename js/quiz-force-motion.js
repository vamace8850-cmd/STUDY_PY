/* ============================================
   FORCE & MOTION INTERACTIVE QUIZ ENGINE
   Ultra-Modern AI Assistant | Search Bar | Visual Generator
   ============================================ */

class ForceMotionQuiz {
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
        
        // Define storage key for Resume functionality
        this.storageKey = 'quiz_progress_force-motion'; 
        
        // Inject Futuristic Styles on Load
        this.injectFuturisticStyles();
    }

    /**
     * Load quiz data from JSON file
     */
    async loadQuizData(dataUrl = 'data/quiz-mcq-force-motion.json') {
        try {
            const response = await fetch(dataUrl);
            const data = await response.json();
            this.currentQuizData = data.quizzes[0];
            return this.currentQuizData;
        } catch (error) {
            console.error('[Quiz] Error loading data:', error);
            alert('Failed to load quiz data.');
            return null;
        }
    }

    /**
     * Initialize quiz
     */
    async init() {
        if (!this.currentQuizData) {
            await this.loadQuizData();
        }

        const urlParams = new URLSearchParams(window.location.search);
        const resumeFlag = urlParams.get('resume');

        if (resumeFlag === 'true') {
            this.resumeQuiz();
        } else {
            this.container.innerHTML = '';
            this.renderQuizHome();
        }
    }

    /**
     * Resume Quiz from LocalStorage
     */
    resumeQuiz() {
        const savedData = localStorage.getItem(this.storageKey);
        
        if (savedData) {
            const progress = JSON.parse(savedData);
            this.questionList = [...this.currentQuizData.questions]; 
            this.currentQuestionIndex = progress.currentIndex || 0;
            this.answers = progress.answers || new Array(this.questionList.length).fill(null);
            this.score = progress.score || 0;
            this.timeLeft = progress.timeLeft || 90;
            
            this.quizStarted = true;
            this.startTimer();
            this.renderQuestion();
        } else {
            this.startQuiz();
        }
    }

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
                            <div><p class="stat-label">Total Questions</p><p class="stat-value">${this.currentQuizData.totalQuestions}</p></div>
                        </div>
                        <div class="stat-box">
                            <span class="stat-icon">⏱️</span>
                            <div><p class="stat-label">Time Limit</p><p class="stat-value">90 sec/Q</p></div>
                        </div>
                    </div>
                    <div class="quiz-options">
                        <label class="quiz-checkbox">
                            <input type="checkbox" id="enableTimer" checked>
                            <span>Enable Timer</span>
                        </label>
                    </div>
                    <button class="btn btn-primary btn-lg" onclick="window.quizInstance.startQuiz()">🚀 Start Quiz</button>
                </div>
            </div>
        `;
        this.container.innerHTML = homeHTML;
    }

    startQuiz() {
        const enableTimerEl = document.getElementById('enableTimer');
        const enableTimer = enableTimerEl ? enableTimerEl.checked : true;

        this.questionList = [...this.currentQuizData.questions];
        this.quizStarted = true;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answers = new Array(this.questionList.length).fill(null);
        this.timeLeft = enableTimer ? 90 : 0;
        this.startTime = Date.now();
        this.totalTime = 0;

        if (enableTimer) this.startTimer();
        this.renderQuestion();
    }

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
                        <div class="progress-bar"><div class="progress-fill" style="width: ${progress}%"></div></div>
                        <div class="progress-text">Question ${this.currentQuestionIndex + 1} of ${this.questionList.length}</div>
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

        question.options.forEach((option, index) => {
            const isSelected = this.answers[this.currentQuestionIndex] === index;
            const isCorrect = index === question.correctAnswer;
            const answered = this.isSubmitting || (this.answers[this.currentQuestionIndex] !== null && this.answers[this.currentQuestionIndex] !== undefined);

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
                        <button class="btn btn-small" onclick="window.quizInstance.previousQuestion()" ${this.currentQuestionIndex === 0 ? 'disabled' : ''}>⬅️ Previous</button>
                        <button class="btn btn-ai-neon" onclick="window.quizInstance.openAIInterface('${question.question.replace(/'/g, "\\'")}')"><span class="ai-glow-icon">✨</span> Ask AI</button>
                        <button class="btn btn-small" onclick="window.quizInstance.nextQuestion()" ${this.answers[this.currentQuestionIndex] === null || this.isSubmitting ? 'disabled' : ''}>Next ➡️</button>
                    </div>
                </div>
            </div>
        `;

        if (this.timeLeft > 0) {
            const circumference = 2 * Math.PI * 35; 
            const offset = circumference - (this.timeLeft / 90) * circumference;
            questionHTML = `<div class="quiz-timer"><svg class="quiz-timer-svg" viewBox="0 0 80 80"><circle class="timer-circle-bg" cx="40" cy="40" r="35"></circle><circle class="timer-circle-progress" cx="40" cy="40" r="35" style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${offset};"></circle></svg><div class="timer-text">${this.timeLeft}</div></div>` + questionHTML;
        }

        this.container.innerHTML = questionHTML;
        this.isSubmitting = false;
        this.saveProgress();
    }

    selectAnswer(optionIndex) {
        if (this.answers[this.currentQuestionIndex] === null && !this.isSubmitting) {
            this.answers[this.currentQuestionIndex] = optionIndex;
            const question = this.questionList[this.currentQuestionIndex];
            if (optionIndex === question.correctAnswer) this.score++;
            this.isSubmitting = true;
            this.renderQuestion();
            setTimeout(() => this.nextQuestion(), 1500);
        }
    }

    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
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
                if (this.timeLeft <= 10) timerProgress.classList.add('critical');
                else if (this.timeLeft <= 30) timerProgress.classList.add('warning');
            }
            if (this.timeLeft <= 0) { this.timeLeft = 90; this.nextQuestion(); }
        }, 1000);
    }

    saveProgress() {
        const progress = {
            id: 'force-motion',
            currentIndex: this.currentQuestionIndex,
            answers: this.answers,
            score: this.score,
            timeLeft: this.timeLeft,
            savedAt: Date.now()
        };
        localStorage.setItem(this.storageKey, JSON.stringify(progress));
    }

    exitQuiz() {
        if (confirm('⚠️ Exit Quiz? \nYour progress is saved automatically.')) {
            this.saveProgress();
            clearInterval(this.timerInterval);
            window.location.href = 'quiz-select.html';
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.renderQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questionList.length) {
            this.currentQuestionIndex++;
            this.timeLeft = 90;
            this.renderQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        clearInterval(this.timerInterval);
        this.quizCompleted = true;
        localStorage.removeItem(this.storageKey);
        const totalQuestions = this.questionList.length;
        const percentage = Math.round((this.score / totalQuestions) * 100);
        let feedback = percentage >= 70 ? "🎉 MISSION SUCCESS!" : "⚠️ MISSION FAILED";
        
        const resultsHTML = `
            <div class="quiz-container quiz-results">
                <div class="quiz-card" style="text-align:center;">
                    <div class="results-header">
                        <h1 class="results-title">${feedback}</h1>
                        <div class="score-circle" style="margin: 2rem auto;">
                            <div style="font-size: 4rem; font-weight: bold; color: ${percentage >= 70 ? '#3aff62' : '#ff2e57'}">${percentage}%</div>
                        </div>
                        <p style="font-size: 1.2rem; color: #a0a0b0;">You scored ${this.score} out of ${totalQuestions}</p>
                    </div>
                    <div class="quiz-actions">
                        <button class="btn btn-primary btn-lg" onclick="window.quizInstance.retakeQuiz()">🔄 Restart Mission</button>
                        <button class="btn btn-secondary btn-lg" onclick="window.location.href='quiz-select.html'">🏠 Return to Base</button>
                    </div>
                </div>
            </div>
        `;
        this.container.innerHTML = resultsHTML;
    }

    retakeQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answers = [];
        this.timeLeft = 90;
        this.startQuiz();
    }

    /* ============================================================
       FUTURISTIC AI ASSISTANT (SCROLLABLE + SEARCH + VISUALS)
       ============================================================ */

    openAIInterface(initialQuestion = '') {
        if (!this.apiKey) { alert('AI Key missing.'); return; }

        const existing = document.querySelector('.ai-overlay-backdrop');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.className = 'ai-overlay-backdrop';
        
        // Modal Structure
        modal.innerHTML = `
            <div class="ai-futuristic-card">
                <div class="ai-header-bar">
                    <div class="ai-avatar-pulse">
                        <div class="avatar-core"></div>
                        <div class="avatar-ring"></div>
                    </div>
                    <span class="ai-system-title">QUANTUM AI v3.0 (VISUAL)</span>
                    <button class="ai-close-icon" onclick="this.closest('.ai-overlay-backdrop').remove()">✕</button>
                </div>
                
                <div class="ai-scroll-wrapper" id="aiScrollWrapper">
                    <div class="ai-content-area" id="aiContentArea">
                        <div class="ai-greeting">
                            <p>System Online. Visual Module Loaded.</p>
                            <p class="ai-query">"${initialQuestion || 'Ask me anything...'}"</p>
                            ${initialQuestion ? '<p class="ai-prompt-text">Choose mode or type a custom question below:</p>' : ''}
                        </div>
                        
                        ${initialQuestion ? `
                        <div class="ai-choice-grid">
                            <button class="ai-choice-btn short" onclick="window.quizInstance.fetchAIResponse('short', '${initialQuestion.replace(/'/g, "\\'")}')">
                                <span class="btn-icon">⚡</span>
                                <div class="btn-text"><span class="btn-title">Short Hint</span><span class="btn-desc">With Visuals</span></div>
                            </button>
                            <button class="ai-choice-btn detailed" onclick="window.quizInstance.fetchAIResponse('detailed', '${initialQuestion.replace(/'/g, "\\'")}')">
                                <span class="btn-icon">🧠</span>
                                <div class="btn-text"><span class="btn-title">Deep Explain</span><span class="btn-desc">Full Concept</span></div>
                            </button>
                        </div>
                        ` : ''}
                    </div>
                </div>

                <div class="ai-search-footer">
                    <input type="text" class="ai-search-input" id="aiSearchInput" placeholder="Ask anything (e.g., 'What is gravity?')..." onkeypress="window.quizInstance.handleSearchKey(event)">
                    <button class="ai-send-btn" onclick="window.quizInstance.handleCustomSearch()">🚀</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        // Focus input automatically
        setTimeout(() => document.getElementById('aiSearchInput').focus(), 100);
    }

    handleSearchKey(event) {
        if (event.key === 'Enter') {
            this.handleCustomSearch();
        }
    }

    handleCustomSearch() {
        const input = document.getElementById('aiSearchInput');
        const query = input.value.trim();
        if (!query) return;

        // Add user query to chat
        const contentArea = document.getElementById('aiContentArea');
        const userMsg = document.createElement('div');
        userMsg.className = 'ai-user-msg';
        userMsg.innerHTML = `<span class="user-label">YOU:</span> ${query}`;
        contentArea.appendChild(userMsg);
        input.value = '';

        // Fetch AI Response
        this.fetchAIResponse('custom', query);
    }

    async fetchAIResponse(mode, text) {
        const contentArea = document.getElementById('aiContentArea');
        const scrollWrapper = document.getElementById('aiScrollWrapper');
        
        // Loading Indicator
        const loaderId = 'loader-' + Date.now();
        const loaderHTML = `
            <div id="${loaderId}" class="ai-processing">
                <div class="loader-scanline"></div>
                <div class="loader-text"><span>GENERATING RESPONSE + IMAGE...</span></div>
            </div>
        `;
        contentArea.insertAdjacentHTML('beforeend', loaderHTML);
        scrollWrapper.scrollTop = scrollWrapper.scrollHeight;

        let prompt = "";
        const currentQuestion = this.questionList[this.currentQuestionIndex] || {};
        
        // Base instructions for "Child Friendly" + "Visuals"
        const baseInstructions = `
            1. Answer the query ACCURATELY but explain it VERY SIMPLY, like you are teaching a 10-year-old child.
            2. Use clear analogies, fun examples, and emojis.
            3. IMPORTANT: At the very end of your response, add a new line with exactly this format:
            IMAGE_PROMPT: <short, descriptive English prompt to generate an image about this concept>
        `;

        if (mode === 'short') {
            prompt = `Act as a physics tutor. Context Question: "${text}". Options: ${currentQuestion.options.join(', ')}. Provide a short hint. ${baseInstructions}`;
        } else if (mode === 'detailed') {
            prompt = `Act as a physics professor. Context Question: "${text}". Explain deeply. ${baseInstructions}`;
        } else {
            // CUSTOM / ASK ANYTHING MODE
            prompt = `You are a smart AI teacher. The user asks: "${text}". ${baseInstructions}`;
        }

        try {
            const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + this.apiKey, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });

            const result = await response.json();
            let aiText = result.candidates?.[0]?.content?.parts?.[0]?.text || 'No response.';
            
            // Extract Image Prompt
            let imgUrl = '';
            if (aiText.includes('IMAGE_PROMPT:')) {
                const parts = aiText.split('IMAGE_PROMPT:');
                aiText = parts[0].trim();
                const imgPrompt = parts[1].trim();
                // Use Pollinations.ai for instant image generation
                imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(imgPrompt)}?width=600&height=400&nologo=true`;
            }

            // Format Text
            const formattedText = aiText
                .replace(/\*\*(.*?)\*\*/g, '<strong class="neon-text">$1</strong>')
                .replace(/\n/g, '<br>');

            // Remove loader
            document.getElementById(loaderId).remove();

            // Append AI Response + Image
            const responseDiv = document.createElement('div');
            responseDiv.className = 'ai-response-bubble';
            
            let htmlContent = `
                <div class="response-header-small"><span class="ai-label">AI ASSISTANT</span></div>
                <div class="response-body typewriter">${formattedText}</div>
            `;

            if (imgUrl) {
                htmlContent += `
                    <div class="ai-image-container">
                        <img src="${imgUrl}" class="ai-generated-image" alt="AI Generated Visual" onload="document.getElementById('aiScrollWrapper').scrollTop = document.getElementById('aiScrollWrapper').scrollHeight">
                        <div class="img-caption">✨ AI generated visual for you</div>
                    </div>
                `;
            }

            responseDiv.innerHTML = htmlContent;
            contentArea.appendChild(responseDiv);

            // Scroll to bottom
            scrollWrapper.scrollTop = scrollWrapper.scrollHeight;

        } catch (error) {
            document.getElementById(loaderId).innerHTML = `<div class="ai-error">⚠️ ERROR: ${error.message}</div>`;
        }
    }

    injectFuturisticStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* MODAL OVERLAY */
            .ai-overlay-backdrop {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(10, 10, 15, 0.9);
                backdrop-filter: blur(8px);
                z-index: 10000;
                display: flex; align-items: center; justify-content: center;
                animation: fadeInAI 0.3s ease-out;
            }

            /* FUTURISTIC CARD */
            .ai-futuristic-card {
                width: 95%; max-width: 650px;
                height: 85vh; /* Taller for images */
                max-height: 800px;
                background: linear-gradient(180deg, rgba(15, 23, 36, 1) 0%, rgba(20, 30, 48, 1) 100%);
                border: 1px solid rgba(0, 229, 255, 0.4);
                border-radius: 20px;
                box-shadow: 0 0 40px rgba(0, 229, 255, 0.15);
                display: flex; flex-direction: column; overflow: hidden;
                font-family: 'Inter', sans-serif;
            }

            /* HEADER */
            .ai-header-bar {
                padding: 15px 20px;
                border-bottom: 1px solid rgba(0, 229, 255, 0.2);
                display: flex; align-items: center; gap: 15px;
                background: rgba(0, 0, 0, 0.3);
                flex-shrink: 0;
            }
            .ai-system-title { color: #fff; font-weight: 700; letter-spacing: 1px; font-size: 1rem; text-shadow: 0 0 10px rgba(255, 255, 255, 0.3); flex-grow: 1; }
            .ai-close-icon { background: none; border: none; color: #8899ac; font-size: 1.5rem; cursor: pointer; transition: 0.3s; }
            .ai-close-icon:hover { color: #ff2e57; transform: rotate(90deg); }

            /* SCROLLABLE AREA */
            .ai-scroll-wrapper {
                flex-grow: 1;
                overflow-y: auto;
                padding: 20px;
                scrollbar-width: thin;
                scrollbar-color: #00E5FF #0f1724;
            }
            .ai-scroll-wrapper::-webkit-scrollbar { width: 6px; }
            .ai-scroll-wrapper::-webkit-scrollbar-thumb { background: #00E5FF; border-radius: 3px; }

            /* CHAT BUBBLES & TEXT */
            .ai-greeting p { margin: 0 0 10px 0; color: #94a3b8; font-size: 0.9rem; }
            .ai-query { font-style: italic; color: #fff !important; font-size: 1.1rem !important; border-left: 3px solid #8A2BE2; padding-left: 15px; margin: 15px 0 !important; }
            
            .ai-user-msg { text-align: right; background: rgba(0, 229, 255, 0.1); padding: 10px 15px; border-radius: 10px 10px 0 10px; margin: 15px 0 15px auto; border: 1px solid rgba(0, 229, 255, 0.3); color: #fff; max-width: 80%; width: fit-content; }
            .user-label { color: #00E5FF; font-weight: bold; font-size: 0.8rem; display: block; margin-bottom: 3px; }
            
            .ai-response-bubble { background: rgba(138, 43, 226, 0.05); padding: 15px; border-radius: 0 10px 10px 10px; margin: 10px 0; border-left: 2px solid #8A2BE2; }
            .response-header-small { margin-bottom: 8px; }
            .ai-label { font-size: 0.75rem; color: #8A2BE2; font-weight: bold; letter-spacing: 1px; }
            .response-body { font-size: 0.95rem; line-height: 1.6; color: #e2e8f0; }
            .neon-text { color: #00E5FF; text-shadow: 0 0 5px rgba(0, 229, 255, 0.3); }

            /* GENERATED IMAGE STYLES */
            .ai-image-container { margin-top: 15px; text-align: center; animation: fadeInAI 0.5s ease; }
            .ai-generated-image { width: 100%; max-width: 100%; border-radius: 12px; border: 1px solid #00E5FF; box-shadow: 0 0 15px rgba(0, 229, 255, 0.2); transition: transform 0.3s; }
            .ai-generated-image:hover { transform: scale(1.02); }
            .img-caption { font-size: 0.8rem; color: #00E5FF; margin-top: 5px; font-style: italic; }

            /* BUTTONS & INPUTS */
            .ai-choice-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 20px; }
            .ai-choice-btn { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 15px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px; transition: all 0.3s ease; text-align: center; }
            .ai-choice-btn:hover { background: rgba(255, 255, 255, 0.1); transform: translateY(-3px); }
            .btn-icon { font-size: 1.8rem; }
            .btn-title { display: block; font-size: 1rem; font-weight: 700; color: #fff; }
            .btn-desc { font-size: 0.8rem; color: #94a3b8; }

            .ai-search-footer { padding: 15px 20px; background: rgba(0, 0, 0, 0.4); border-top: 1px solid rgba(0, 229, 255, 0.2); display: flex; gap: 10px; flex-shrink: 0; }
            .ai-search-input { flex-grow: 1; background: rgba(15, 23, 36, 0.8); border: 1px solid rgba(0, 229, 255, 0.3); border-radius: 8px; padding: 12px 15px; color: #fff; font-family: 'Inter', sans-serif; outline: none; transition: 0.3s; }
            .ai-search-input:focus { border-color: #00E5FF; box-shadow: 0 0 10px rgba(0, 229, 255, 0.2); }
            .ai-send-btn { background: linear-gradient(135deg, #00E5FF, #0099ff); border: none; border-radius: 8px; width: 50px; font-size: 1.2rem; cursor: pointer; transition: 0.3s; }
            .ai-send-btn:hover { transform: scale(1.05); box-shadow: 0 0 15px rgba(0, 229, 255, 0.4); }

            /* AI BUTTON ON QUIZ */
            .btn-ai-neon { background: rgba(15, 23, 36, 0.8); border: 1px solid #00E5FF; color: #00E5FF; font-family: 'Poppins', sans-serif; font-weight: 600; box-shadow: 0 0 10px rgba(0, 229, 255, 0.2); transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 8px; }
            .btn-ai-neon:hover { background: rgba(0, 229, 255, 0.1); box-shadow: 0 0 20px rgba(0, 229, 255, 0.4); transform: translateY(-2px); text-shadow: 0 0 5px #00E5FF; }

            /* LOADER & AVATAR */
            .ai-avatar-pulse { position: relative; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; }
            .avatar-core { width: 12px; height: 12px; background: #00E5FF; border-radius: 50%; box-shadow: 0 0 10px #00E5FF; z-index: 2; }
            .avatar-ring { position: absolute; width: 100%; height: 100%; border: 2px solid #8A2BE2; border-radius: 50%; animation: pulseRing 2s infinite; opacity: 0; }
            .loader-scanline { width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #00E5FF, transparent); animation: scan 1.5s infinite linear; margin-bottom: 10px; }
            .loader-text { font-family: 'JetBrains Mono', monospace; color: #00E5FF; letter-spacing: 2px; font-size: 0.8rem; }

            @keyframes pulseRing { 0% { transform: scale(0.8); opacity: 1; } 100% { transform: scale(2); opacity: 0; } }
            @keyframes fadeInAI { from { opacity: 0; } to { opacity: 1; } }
            @keyframes scan { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
            @media (max-width: 480px) { .ai-choice-grid { grid-template-columns: 1fr; } }
        `;
        document.head.appendChild(style);
    }
}

// Global Instance
window.quizInstance = null;

// Init
document.addEventListener('DOMContentLoaded', async () => {
    const apiKey = 'AIzaSyACtw-0Z6-z9vgm0p74PNNelaDAXWMrsvs'; 
    window.quizInstance = new ForceMotionQuiz('quiz-container', apiKey);
    await window.quizInstance.init();
});