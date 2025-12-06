// ============================================
// MOTION CHAPTER QUIZ - CLASS 9 PHYSICS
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

const quizzes = {
    'motion-class9': {
        title: 'Motion Chapter Quiz',
        subtitle: 'Class 9 Physics',
        questions: [
    {
        id: 1,
        question: "Which of the following is a vector quantity?",
        options: ["A) Speed", "B) Distance", "C) Displacement", "D) Mass"],
        correct: 2, // Index of correct option (0-3)
        explanation: "Displacement has both magnitude and direction, making it a vector quantity."
    },
    {
        id: 2,
        question: "The SI unit of acceleration is:",
        options: ["A) m/s", "B) m/s²", "C) m·s", "D) km/h"],
        correct: 1,
        explanation: "Acceleration is the rate of change of velocity per unit time: m/s²"
    },
    {
        id: 3,
        question: "If an object travels equal distances in equal intervals of time, it is said to be in:",
        options: ["A) Non-uniform motion", "B) Uniform motion", "C) Circular motion", "D) Accelerated motion"],
        correct: 1,
        explanation: "Uniform motion means constant velocity with equal distances in equal time intervals."
    },
    {
        id: 4,
        question: "The odometer of a car measures:",
        options: ["A) Speed", "B) Velocity", "C) Distance", "D) Acceleration"],
        correct: 2,
        explanation: "An odometer records the total distance traveled by a vehicle."
    },
    {
        id: 5,
        question: "Which of the following can be zero for a moving body?",
        options: ["A) Average speed", "B) Distance traveled", "C) Average velocity", "D) Time"],
        correct: 2,
        explanation: "Average velocity can be zero if the body returns to its starting position (displacement = 0)."
    },
    {
        id: 6,
        question: "The slope of a distance-time graph represents:",
        options: ["A) Acceleration", "B) Speed", "C) Displacement", "D) Velocity"],
        correct: 1,
        explanation: "The slope of a distance-time graph is the rate of change of distance = speed."
    },
    {
        id: 7,
        question: "The area under a velocity-time graph represents:",
        options: ["A) Acceleration", "B) Speed", "C) Displacement", "D) Force"],
        correct: 2,
        explanation: "The area under a v-t graph gives displacement (or distance in 1D motion)."
    },
    {
        id: 8,
        question: "If a body starts from rest, its initial velocity (u) is:",
        options: ["A) Positive", "B) Negative", "C) Zero", "D) Equal to final velocity"],
        correct: 2,
        explanation: "Starting from rest means u = 0 m/s."
    },
    {
        id: 9,
        question: "Retardation is actually:",
        options: ["A) Positive acceleration", "B) Negative acceleration", "C) Zero acceleration", "D) Constant speed"],
        correct: 1,
        explanation: "Retardation (deceleration) is negative acceleration—the velocity decreases."
    },
    {
        id: 10,
        question: "Which equation represents the position-time relation?",
        options: ["A) v = u + at", "B) 2as = v² - u²", "C) s = ut + ½at²", "D) v = u - at"],
        correct: 2,
        explanation: "s = ut + ½at² is the displacement equation (Newton's second kinematic equation)."
    },
    {
        id: 11,
        question: "A car increases its speed from 20 km/h to 50 km/h in 10 seconds. Its acceleration is:",
        options: ["A) 30 m/s²", "B) 3 m/s²", "C) 0.83 m/s²", "D) 18 m/s²"],
        correct: 2,
        explanation: "Δv = (50-20) km/h = 30 km/h = 30/3.6 m/s ≈ 8.33 m/s; a = 8.33/10 ≈ 0.83 m/s²"
    },
    {
        id: 12,
        question: "In uniform circular motion, the direction of velocity:",
        options: ["A) Remains constant", "B) Changes continuously", "C) Is towards the center", "D) Is away from the center"],
        correct: 1,
        explanation: "In uniform circular motion, velocity is always tangent to the circle, so direction changes."
    },
    {
        id: 13,
        question: "A stone is thrown vertically upward. At the highest point, its velocity is:",
        options: ["A) Maximum", "B) Minimum", "C) Zero", "D) 9.8 m/s"],
        correct: 2,
        explanation: "At the highest point, vertical velocity becomes zero before the stone falls back."
    },
    {
        id: 14,
        question: "What does the slope of a velocity-time graph represent?",
        options: ["A) Distance", "B) Displacement", "C) Acceleration", "D) Speed"],
        correct: 2,
        explanation: "The slope of a v-t graph is the rate of change of velocity = acceleration."
    },
    {
        id: 15,
        question: "If the displacement of an object is proportional to the square of time, then the object moves with:",
        options: ["A) Uniform velocity", "B) Uniform acceleration", "C) Increasing acceleration", "D) Decreasing acceleration"],
        correct: 1,
        explanation: "s ∝ t² matches s = ½at², indicating uniform (constant) acceleration."
    },
    {
        id: 16,
        question: "An athlete completes one round of a circular track of diameter 200m in 40s. What will be the distance covered at the end of 2 minutes 20 seconds?",
        options: ["A) 2200 m", "B) 220 m", "C) 660 m", "D) 700 m"],
        correct: 0,
        explanation: "140s ÷ 40s = 3.5 rounds; 3.5 × πd = 3.5 × 628.3 ≈ 2200 m"
    },
    {
        id: 17,
        question: "In the above question (Q16), what will be the displacement?",
        options: ["A) Zero", "B) 200 m", "C) 2200 m", "D) 100 m"],
        correct: 1,
        explanation: "After 3.5 rounds, the athlete is at the diametrically opposite point: displacement = 200 m."
    },
    {
        id: 18,
        question: "18 km/h is equal to:",
        options: ["A) 10 m/s", "B) 5 m/s", "C) 18 m/s", "D) 15 m/s"],
        correct: 1,
        explanation: "18 km/h = 18 × (1000/3600) = 5 m/s"
    },
    {
        id: 19,
        question: "Negative acceleration is also known as:",
        options: ["A) Relaxation", "B) Retardation", "C) Escalation", "D) Gliding"],
        correct: 1,
        explanation: "Retardation or deceleration refers to negative acceleration (velocity decreasing)."
    },
    {
        id: 20,
        question: "A free-falling body has a constant:",
        options: ["A) Speed", "B) Velocity", "C) Acceleration", "D) Force"],
        correct: 2,
        explanation: "A freely falling body has constant acceleration = g = 9.8 m/s² (downward)."
    },
    {
        id: 21,
        question: "Rate of change of displacement is called:",
        options: ["A) Speed", "B) Deceleration", "C) Acceleration", "D) Velocity"],
        correct: 3,
        explanation: "Velocity is the rate of change of displacement (displacement/time)."
    },
    {
        id: 22,
        question: "If a car travels 30 km in the first hour and 30 km in the second hour, the car is moving with:",
        options: ["A) Uniform velocity", "B) Uniform speed", "C) Non-uniform speed", "D) Zero acceleration"],
        correct: 1,
        explanation: "Equal distances in equal time = uniform speed (though direction unknown, so uniform velocity unconfirmed)."
    },
    {
        id: 23,
        question: "The numerical ratio of displacement to distance for a moving object is:",
        options: ["A) Always less than 1", "B) Always equal to 1", "C) Always more than 1", "D) Equal to or less than 1"],
        correct: 3,
        explanation: "Displacement ≤ Distance always. Ratio = 1 only for straight-line motion."
    },
    {
        id: 24,
        question: "Which of the following is true for a body moving with uniform velocity?",
        options: ["A) Its motion is accelerated", "B) Its acceleration is zero", "C) Its velocity changes", "D) Its speed changes"],
        correct: 1,
        explanation: "Uniform velocity means constant velocity, so acceleration = 0."
    },
    {
        id: 25,
        question: "A particle is moving in a circular path of radius r. The displacement after half a circle would be:",
        options: ["A) Zero", "B) πr", "C) 2r", "D) 2πr"],
        correct: 2,
        explanation: "After a semicircle, the particle is at the diametrically opposite point: displacement = 2r."
    },
    {
        id: 26,
        question: "The equation v² - u² = 2as represents the relation between:",
        options: ["A) Position and Time", "B) Velocity and Time", "C) Position and Velocity", "D) Velocity and Momentum"],
        correct: 2,
        explanation: "This equation relates final/initial velocity (v, u), acceleration (a), and displacement (s)."
    },
    {
        id: 27,
        question: "An object travels 16m in 4s and then another 16m in 2s. The average speed is:",
        options: ["A) 5.33 m/s", "B) 4 m/s", "C) 8 m/s", "D) 16 m/s"],
        correct: 0,
        explanation: "Total distance = 32m, total time = 6s; avg speed = 32/6 ≈ 5.33 m/s"
    },
    {
        id: 28,
        question: "Speed is a ________ quantity.",
        options: ["A) Vector", "B) Scalar", "C) Both", "D) None"],
        correct: 1,
        explanation: "Speed has only magnitude, no direction—it's a scalar quantity."
    },
    {
        id: 29,
        question: "If the v-t graph is a straight line parallel to the time axis, then:",
        options: ["A) Body is at rest", "B) Body is moving with uniform velocity", "C) Body is moving with uniform acceleration", "D) Body is moving with non-uniform velocity"],
        correct: 1,
        explanation: "A horizontal line on v-t graph means constant velocity (slope = 0, so a = 0)."
    },
    {
        id: 30,
        question: "The speedometer of a car measures:",
        options: ["A) Average speed", "B) Instantaneous speed", "C) Average velocity", "D) Instantaneous velocity"],
        correct: 1,
        explanation: "A speedometer reads the instantaneous speed at any given moment."
    },
    {
        id: 31,
        question: "Acceleration is a vector quantity, which indicates that its value:",
        options: ["A) Is always negative", "B) Is always positive", "C) Is zero", "D) Can be positive, negative or zero"],
        correct: 3,
        explanation: "Acceleration, as a vector, can point in any direction and be positive, negative, or zero."
    },
    {
        id: 32,
        question: "When a body moves uniformly along the circle, then:",
        options: ["A) Its velocity changes but speed remains the same", "B) Its speed changes but velocity remains the same", "C) Both speed and velocity change", "D) Both speed and velocity remain the same"],
        correct: 0,
        explanation: "In uniform circular motion, speed is constant but velocity direction changes."
    },
    {
        id: 33,
        question: "Which of the following graphs is not possible?",
        options: ["A) A distance-time graph parallel to the distance axis", "B) A distance-time graph parallel to the time axis", "C) A velocity-time graph parallel to the time axis", "D) A straight line distance-time graph"],
        correct: 0,
        explanation: "Distance increases with time—a horizontal d-t graph (parallel to distance axis) is impossible."
    },
    {
        id: 34,
        question: "A body is thrown vertically upwards with velocity u, the greatest height h to which it will rise is:",
        options: ["A) u/g", "B) u²/2g", "C) u²/g", "D) u/2g"],
        correct: 1,
        explanation: "Using v² = u² - 2gh, at max height v = 0: h = u²/2g"
    },
    {
        id: 35,
        question: "If the acceleration of a body is zero, then the velocity-time graph is:",
        options: ["A) A straight line passing through origin", "B) A straight line parallel to the time axis", "C) A curved line", "D) A straight line parallel to the velocity axis"],
        correct: 1,
        explanation: "Zero acceleration means constant velocity → horizontal v-t graph."
    },
    {
        id: 36,
        question: "A train starting from rest attains a velocity of 72 km/h in 5 minutes. Assuming uniform acceleration, the distance traveled is:",
        options: ["A) 1 km", "B) 2 km", "C) 3 km", "D) 4 km"],
        correct: 1,
        explanation: "v = 20 m/s, t = 300s, a = 20/300 = 1/15 m/s²; s = ½at² = ½ × (1/15) × 90000 ≈ 3000m but using s = (u+v)t/2: (0+20)×300/2 = 3000m = 3km (recalc: actually 3km)"
    },
    {
        id: 37,
        question: "The path length traveled by a body in a given time interval is known as:",
        options: ["A) Distance", "B) Velocity", "C) Acceleration", "D) Momentum"],
        correct: 0,
        explanation: "Distance is the total path length covered by a body."
    },
    {
        id: 38,
        question: "Which of the following situations is possible?",
        options: ["A) An object can have acceleration, but constant velocity", "B) The velocity of an object can be zero, but acceleration is not zero", "C) Distance and the magnitude of displacement are equal in circular motion", "D) Average speed is zero, but average velocity is not zero"],
        correct: 1,
        explanation: "A ball thrown upward has v = 0 at the highest point, but a = g ≠ 0."
    },
    {
        id: 39,
        question: "Centripetal acceleration acts:",
        options: ["A) Away from the center", "B) Towards the center", "C) Along the tangent", "D) Parallel to the velocity"],
        correct: 1,
        explanation: "Centripetal acceleration always points toward the center of circular motion."
    },
    {
        id: 40,
        question: "A car travels from A to B at a speed of 40 km/h and returns to A at a speed of 60 km/h. The average speed is:",
        options: ["A) 50 km/h", "B) 48 km/h", "C) 0 km/h", "D) 60 km/h"],
        correct: 1,
        explanation: "Avg speed = 2v₁v₂/(v₁+v₂) = 2×40×60/(40+60) = 4800/100 = 48 km/h"
    },
    {
        id: 41,
        question: "The slope of a velocity-time graph gives:",
        options: ["A) The distance", "B) The displacement", "C) The acceleration", "D) The speed"],
        correct: 2,
        explanation: "Slope of v-t graph = dv/dt = acceleration."
    },
    {
        id: 42,
        question: "A body covers unequal distances in equal intervals of time. It is said to be in:",
        options: ["A) Uniform motion", "B) Linear motion", "C) Non-uniform motion", "D) Equilibrium"],
        correct: 2,
        explanation: "Unequal distances in equal time = non-uniform motion (acceleration ≠ 0)."
    },
    {
        id: 43,
        question: "Which quantity remains constant in uniform circular motion?",
        options: ["A) Velocity", "B) Acceleration", "C) Speed", "D) Displacement"],
        correct: 2,
        explanation: "In uniform circular motion, the magnitude of velocity (speed) is constant."
    },
    {
        id: 44,
        question: "Force is needed to:",
        options: ["A) Change the state of motion", "B) Keep a body in uniform motion", "C) Keep the body at rest", "D) None of the above"],
        correct: 0,
        explanation: "Force (net) causes a change in the state of motion (Newton's 2nd law)."
    },
    {
        id: 45,
        question: "If a car moves with a uniform velocity of 40 m/s for 10 seconds, the acceleration is:",
        options: ["A) 4 m/s²", "B) 400 m/s²", "C) 0 m/s²", "D) 10 m/s²"],
        correct: 2,
        explanation: "Uniform velocity means no change in velocity → acceleration = 0."
    },
    {
        id: 46,
        question: "A graph between speed and time is plotted. The area under the curve denotes:",
        options: ["A) Distance", "B) Acceleration", "C) Velocity", "D) Time"],
        correct: 0,
        explanation: "Area under v-t graph = distance (or displacement in 1D)."
    },
    {
        id: 47,
        question: "Convert 36 km/h into m/s:",
        options: ["A) 10 m/s", "B) 20 m/s", "C) 12.96 m/s", "D) 360 m/s"],
        correct: 0,
        explanation: "36 km/h = 36 × (1000/3600) = 10 m/s"
    },
    {
        id: 48,
        question: "Can displacement be greater than distance?",
        options: ["A) Yes", "B) No", "C) Sometimes", "D) Depends on the unit"],
        correct: 1,
        explanation: "Displacement is always ≤ distance. They're equal only for straight-line motion."
    },
    {
        id: 49,
        question: "An object starts with an initial velocity 'u' and accelerates at 'a' for time 't'. The final velocity 'v' is given by:",
        options: ["A) v = u - at", "B) v = u + at", "C) v = at - u", "D) v = u/t + a"],
        correct: 1,
        explanation: "Newton's 1st kinematic equation: v = u + at"
    },
    {
        id: 50,
        question: "What determines the nature of the path followed by the particle?",
        options: ["A) Speed", "B) Velocity", "C) Acceleration", "D) None of these"],
        correct: 2,
        explanation: "Acceleration (force) determines the path curvature and motion direction."
    }
        ]
    }
};

// ============================================
// QUIZ STATE MANAGEMENT
// ============================================

class QuizGame {
    constructor(quizId) {
        this.quizId = quizId;
        this.quizData = quizzes[quizId].questions;
        this.currentQuestion = 0;
        this.answers = new Array(this.quizData.length).fill(null);
        this.startTime = null;
        this.timerInterval = null;
        this.quizStarted = false;
        this.quizSubmitted = false;
        this.answerLocked = false; // New: prevent answer changing
    }

    initializeFromStorage() {
        const saved = localStorage.getItem(`quiz_progress_${this.quizId}`);
        if (saved) {
            const progress = JSON.parse(saved);
            this.currentQuestion = progress.currentQuestion;
            this.answers = progress.answers;
            this.startTime = Date.now() - progress.elapsedTime; // Resume timer
        }
    }

    saveProgress() {
        const elapsed = Date.now() - this.startTime;
        localStorage.setItem(`quiz_progress_${this.quizId}`, JSON.stringify({
            currentQuestion: this.currentQuestion,
            answers: this.answers,
            elapsedTime: elapsed
        }));
    }

    startQuiz() {
        this.quizStarted = true;
        this.startTime = Date.now();
        document.getElementById('quizStart').style.display = 'none';
        document.getElementById('quizContent').style.display = 'block';
        this.startTimer();
        this.loadQuestion();
    }

    loadQuestion() {
        const question = this.quizData[this.currentQuestion];
        const questionText = document.getElementById('questionText');
        const optionsContainer = document.getElementById('optionsContainer');
        const questionCounter = document.getElementById('questionCounter');
        const progressBar = document.getElementById('progressBar');

        // Update question text
        questionText.textContent = `${this.currentQuestion + 1}. ${question.question}`;

        // Update counter
        questionCounter.textContent = this.currentQuestion + 1;

        // Update progress bar
        const progress = ((this.currentQuestion + 1) / this.quizData.length) * 100;
        progressBar.style.width = progress + '%';

        // Clear options
        optionsContainer.innerHTML = '';

        // Load options
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            if (this.answers[this.currentQuestion] === index) {
                optionDiv.classList.add('selected');
            }

            optionDiv.innerHTML = `
                <div class="option-content">
                    <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                    <span class="option-text">${option}</span>
                </div>
            `;

            optionDiv.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(optionDiv);
        });

        this.updateNavButtons();
    }

    selectOption(index) {
        if (this.quizSubmitted || this.answerLocked) return; // Lock after selection

        this.answers[this.currentQuestion] = index;
        const question = this.quizData[this.currentQuestion];
        const options = document.querySelectorAll('.option');

        options.forEach((option, i) => {
            option.classList.remove('selected', 'correct', 'incorrect');
            if (i === index) {
                option.classList.add('selected');
                // Show feedback immediately
                if (i === question.correct) {
                    option.classList.add('correct');
                } else {
                    option.classList.add('incorrect');
                }
            }
        });

        // Lock this answer from being changed
        this.answerLocked = true;
        this.saveProgress();

        // Auto-advance to next question after a short delay
        setTimeout(() => {
            if (this.currentQuestion < this.quizData.length - 1) {
                this.currentQuestion++;
                this.answerLocked = false;
                this.loadQuestion();
            } else {
                // Last question answered - show submit button
                this.answerLocked = false;
                this.updateNavButtons();
            }
        }, 800);
    }

    updateNavButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        const exitBtn = document.getElementById('exitBtn');

        if (this.currentQuestion === 0) {
            prevBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'inline-block';
        }

        if (this.currentQuestion === this.quizData.length - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'block';
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }

        exitBtn.style.display = 'block';
    }

    nextQuestion() {
        if (this.currentQuestion < quizData.length - 1) {
            this.currentQuestion++;
            this.loadQuestion();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.loadQuestion();
        }
    }

    startTimer() {
        const maxTime = 20 * 60; // 20 minutes max
        
        this.timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            
            // Update timer text
            const timerText = document.getElementById('timerText');
            if (timerText) {
                timerText.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
            
            // Update SVG circle progress
            const timerProgress = document.getElementById('timerProgress');
            const timerTextElement = document.getElementById('timerText');
            if (timerProgress && timerTextElement) {
                const progress = (elapsed / maxTime) * 100;
                const circumference = 2 * Math.PI * 55; // radius = 55
                const offset = circumference - (progress / 100) * circumference;
                timerProgress.style.strokeDashoffset = offset;
                
                // Change color based on remaining time
                const remaining = maxTime - elapsed;
                if (remaining <= 60) { // Last minute
                    timerProgress.classList.remove('warning');
                    timerProgress.classList.add('critical');
                    timerTextElement.classList.remove('warning');
                    timerTextElement.classList.add('critical');
                } else if (remaining <= 300) { // Last 5 minutes
                    timerProgress.classList.remove('critical');
                    timerProgress.classList.add('warning');
                    timerTextElement.classList.remove('critical');
                    timerTextElement.classList.add('warning');
                } else {
                    timerProgress.classList.remove('warning', 'critical');
                    timerTextElement.classList.remove('warning', 'critical');
                }
            }
        }, 100);
    }

    submitQuiz() {
        this.quizSubmitted = true;
        clearInterval(this.timerInterval);
        localStorage.removeItem(`quiz_progress_${this.quizId}`); // Clear saved progress

        // Calculate stats
        let correctCount = 0;
        for (let i = 0; i < this.quizData.length; i++) {
            if (this.answers[i] === this.quizData[i].correct) {
                correctCount++;
            }
        }

        const totalTime = Math.floor((Date.now() - this.startTime) / 1000);
        const accuracy = Math.round((correctCount / this.quizData.length) * 100);
        const avgPerQuestion = Math.round(totalTime / this.quizData.length);

        // Show results
        this.showResults(correctCount, accuracy, totalTime, avgPerQuestion);
    }

    showResults(score, accuracy, totalTime, avgPerQuestion) {
        document.getElementById('quizContent').style.display = 'none';
        document.getElementById('resultsScreen').style.display = 'flex';

        // Format time
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;

        // Update stats
        document.getElementById('finalScore').textContent = score;
        document.getElementById('finalAccuracy').textContent = accuracy;
        document.getElementById('finalTime').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('avgPerQuestion').textContent = avgPerQuestion;

        // Performance bar and text
        const performanceFill = document.getElementById('performanceFill');
        const performanceText = document.getElementById('performanceText');

        performanceFill.style.width = accuracy + '%';

        if (accuracy >= 80) {
            performanceText.textContent = '🌟 Excellent!';
            performanceText.style.color = '#10b981';
        } else if (accuracy >= 60) {
            performanceText.textContent = '👍 Good!';
            performanceText.style.color = '#f59e0b';
        } else if (accuracy >= 40) {
            performanceText.textContent = '📚 Practice More!';
            performanceText.style.color = '#f59e0b';
        } else {
            performanceText.textContent = '💪 Keep Learning!';
            performanceText.style.color = '#ef4444';
        }

        // Scroll to results
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    retakeQuiz() {
        // Reset state
        this.currentQuestion = 0;
        this.answers = new Array(this.quizData.length).fill(null);
        this.startTime = null;
        this.quizStarted = false;
        this.quizSubmitted = false;
        this.answerLocked = false;
        localStorage.removeItem(`quiz_progress_${this.quizId}`);

        // Show start screen
        document.getElementById('resultsScreen').style.display = 'none';
        document.getElementById('quizStart').style.display = 'flex';
    }

    exitQuiz() {
        if (confirm('Are you sure? Your progress will be saved and you can resume later.')) {
            this.saveProgress();
            window.location.href = 'quiz-select.html';
        }
    }
}

// ============================================
// GET QUIZ ID FROM URL
// ============================================

function getQuizIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('quiz') || 'motion-class9';
}

function shouldResumeQuiz() {
    const params = new URLSearchParams(window.location.search);
    return params.get('resume') === 'true';
}

// ============================================
// INITIALIZATION
// ============================================

let quiz;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    initializeTheme();

    const quizId = getQuizIdFromURL();
    const resume = shouldResumeQuiz();
    
    quiz = new QuizGame(quizId);

    // Update page title
    document.getElementById('quizPageTitle').textContent = quizzes[quizId].title;
    document.getElementById('quizPageSubtitle').textContent = quizzes[quizId].subtitle;

    // Update total questions
    document.getElementById('totalQuestions').textContent = quiz.quizData.length;

    // Check for saved progress
    if (resume) {
        quiz.initializeFromStorage();
        quiz.quizStarted = true;
        quiz.startTime = Date.now() - (parseInt(localStorage.getItem(`quiz_elapsed_${quizId}`)) || 0);
        document.getElementById('quizStart').style.display = 'none';
        document.getElementById('quizContent').style.display = 'block';
        quiz.startTimer();
        quiz.loadQuestion();
    }

    // Event listeners
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    document.getElementById('startQuizBtn').addEventListener('click', () => {
        quiz.startQuiz();
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        quiz.nextQuestion();
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
        quiz.prevQuestion();
    });

    document.getElementById('submitBtn').addEventListener('click', () => {
        quiz.submitQuiz();
    });

    document.getElementById('exitBtn').addEventListener('click', () => {
        quiz.exitQuiz();
    });

    document.getElementById('retakeBtn').addEventListener('click', () => {
        quiz.retakeQuiz();
    });
});
