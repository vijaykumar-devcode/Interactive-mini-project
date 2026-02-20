// Quiz Data
const quizData = {
    science: [
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "What is the speed of light in vacuum?",
            options: ["299,792 km/s", "150,000 km/s", "399,792 km/s", "199,792 km/s"],
            correct: 0,
            difficulty: "medium"
        },
        {
            question: "What is the largest organ in the human body?",
            options: ["Heart", "Brain", "Liver", "Skin"],
            correct: 3,
            difficulty: "easy"
        },
        {
            question: "What is the powerhouse of the cell?",
            options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "What is the smallest unit of matter?",
            options: ["Molecule", "Atom", "Proton", "Quark"],
            correct: 3,
            difficulty: "hard"
        },
        {
            question: "How many bones are in the adult human body?",
            options: ["186", "206", "226", "246"],
            correct: 1,
            difficulty: "medium"
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What is the chemical formula for water?",
            options: ["H2O", "CO2", "O2", "H2O2"],
            correct: 0,
            difficulty: "easy"
        },
        {
            question: "What is the study of earthquakes called?",
            options: ["Geology", "Seismology", "Meteorology", "Oceanography"],
            correct: 1,
            difficulty: "medium"
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            options: ["1943", "1944", "1945", "1946"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "Which ancient wonder of the world still stands today?",
            options: ["Colossus of Rhodes", "Hanging Gardens", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
            correct: 2,
            difficulty: "medium"
        },
        {
            question: "In which year did Christopher Columbus reach the Americas?",
            options: ["1490", "1491", "1492", "1493"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "Who wrote the Declaration of Independence?",
            options: ["George Washington", "Thomas Jefferson", "Benjamin Franklin", "John Adams"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "Which empire was known as 'The empire on which the sun never sets'?",
            options: ["Roman Empire", "Ottoman Empire", "British Empire", "Mongol Empire"],
            correct: 2,
            difficulty: "medium"
        },
        {
            question: "When did the Berlin Wall fall?",
            options: ["1987", "1988", "1989", "1990"],
            correct: 2,
            difficulty: "medium"
        },
        {
            question: "Who was the first person to walk on the moon?",
            options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "Which year marked the start of the French Revolution?",
            options: ["1787", "1788", "1789", "1790"],
            correct: 2,
            difficulty: "medium"
        },
        {
            question: "Who was known as the 'Iron Lady'?",
            options: ["Queen Elizabeth II", "Margaret Thatcher", "Angela Merkel", "Indira Gandhi"],
            correct: 1,
            difficulty: "easy"
        }
    ],
    technology: [
        {
            question: "Who founded Microsoft?",
            options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "What does 'HTTP' stand for?",
            options: ["HyperText Transfer Protocol", "High Tech Transfer Protocol", "Home Tool Transfer Protocol", "HyperText Transmission Protocol"],
            correct: 0,
            difficulty: "medium"
        },
        {
            question: "In which year was the iPhone first released?",
            options: ["2005", "2006", "2007", "2008"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What programming language is known as the 'language of the web'?",
            options: ["Python", "Java", "JavaScript", "C++"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What does 'AI' stand for?",
            options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Interface", "Algorithmic Intelligence"],
            correct: 1,
            difficulty: "easy"
        },
        {
            question: "Which company developed the Android operating system?",
            options: ["Apple", "Microsoft", "Google", "Samsung"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What is the name of the first computer virus?",
            options: ["Creeper", "Morris", "ILOVEYOU", "Melissa"],
            correct: 0,
            difficulty: "hard"
        },
        {
            question: "What does 'URL' stand for?",
            options: ["Universal Resource Locator", "Uniform Resource Locator", "Unified Resource Locator", "Universal Reference Link"],
            correct: 1,
            difficulty: "medium"
        },
        {
            question: "In which year was the World Wide Web invented?",
            options: ["1989", "1990", "1991", "1992"],
            correct: 0,
            difficulty: "medium"
        },
        {
            question: "What is the most widely used programming language?",
            options: ["Python", "JavaScript", "Java", "C++"],
            correct: 1,
            difficulty: "medium"
        }
    ],
    geography: [
        {
            question: "What is the capital of France?",
            options: ["London", "Berlin", "Madrid", "Paris"],
            correct: 3,
            difficulty: "easy"
        },
        {
            question: "Which is the largest ocean?",
            options: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: 3,
            difficulty: "easy"
        },
        {
            question: "How many continents are there?",
            options: ["5", "6", "7", "8"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What is the longest river in the world?",
            options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
            correct: 1,
            difficulty: "medium"
        },
        {
            question: "Which country has the largest population?",
            options: ["India", "United States", "China", "Indonesia"],
            correct: 2,
            difficulty: "easy"
        },
        {
            question: "What is the smallest country in the world?",
            options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
            correct: 1,
            difficulty: "medium"
        },
        {
            question: "Which desert is the largest in the world?",
            options: ["Sahara", "Arabian", "Gobi", "Antarctica"],
            correct: 3,
            difficulty: "hard"
        },
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
            correct: 2,
            difficulty: "medium"
        },
        {
            question: "Which mountain range contains Mount Everest?",
            options: ["Andes", "Alps", "Rockies", "Himalayas"],
            correct: 3,
            difficulty: "easy"
        },
        {
            question: "How many time zones does Russia have?",
            options: ["9", "10", "11", "12"],
            correct: 2,
            difficulty: "hard"
        }
    ]
};

// Game State
let currentCategory = '';
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let timer = null;
let timeRemaining = 30;
let totalTime = 0;
let startTime = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});

// Start Quiz
function startQuiz(category) {
    currentCategory = category;
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    totalTime = 0;
    startTime = Date.now();

    // Show loading
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('loadingScreen').classList.add('show');

    // Simulate loading
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.remove('show');
        document.getElementById('quizScreen').style.display = 'block';
        
        // Initialize quiz
        const questions = quizData[category];
        document.getElementById('totalQuestions').textContent = questions.length;
        
        loadQuestion();
        startTimer();
        
        showToast('Quiz started! Good luck!', 'success');
    }, 1000);
}

// Load Question
function loadQuestion() {
    const questions = quizData[currentCategory];
    const question = questions[currentQuestionIndex];
    
    // Update question info
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('questionText').innerHTML = `
        ${question.question}
        <span class="difficulty-badge difficulty-${question.difficulty}">${question.difficulty}</span>
    `;
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Load options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.onclick = () => selectOption(index);
        
        const letter = String.fromCharCode(65 + index);
        optionElement.innerHTML = `
            <span class="option-letter">${letter}</span>
            ${option}
        `;
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset selected state
    if (userAnswers[currentQuestionIndex] !== undefined) {
        selectOption(userAnswers[currentQuestionIndex], false);
    }
    
    // Update buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').textContent = 
        currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next';
}

// Select Option
function selectOption(index, animate = true) {
    const options = document.querySelectorAll('.option');
    
    // Remove previous selection
    options.forEach(option => option.classList.remove('selected'));
    
    // Add selection to clicked option
    options[index].classList.add('selected');
    
    // Save answer
    userAnswers[currentQuestionIndex] = index;
    
    if (animate) {
        // Add ripple effect
        const option = options[index];
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        const rect = option.getBoundingClientRect();
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        
        option.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
}

// Timer Functions
function startTimer() {
    timeRemaining = 30;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeRemaining--;
        totalTime++;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerElement = document.getElementById('timer');
    document.getElementById('timeRemaining').textContent = timeRemaining;
    
    if (timeRemaining <= 10) {
        timerElement.classList.add('warning');
    } else {
        timerElement.classList.remove('warning');
    }
}

// Navigation
function nextQuestion() {
    const questions = quizData[currentCategory];
    
    // Check if answer is selected
    if (userAnswers[currentQuestionIndex] === undefined) {
        showToast('Please select an answer!', 'error');
        return;
    }
    
    // Check answer
    if (userAnswers[currentQuestionIndex] === questions[currentQuestionIndex].correct) {
        score++;
    }
    
    // Clear timer
    clearInterval(timer);
    
    // Move to next question or show results
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        startTimer();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        clearInterval(timer);
        currentQuestionIndex--;
        loadQuestion();
        startTimer();
    }
}

// Show Results
function showResults() {
    const questions = quizData[currentCategory];
    const percentage = Math.round((score / questions.length) * 100);
    
    // Hide quiz screen
    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('resultsScreen').style.display = 'block';
    
    // Animate score circle
    const scoreCircle = document.getElementById('scoreCircle');
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (percentage / 100) * circumference;
    
    setTimeout(() => {
        scoreCircle.style.transition = 'stroke-dashoffset 1.5s ease-out';
        scoreCircle.style.strokeDashoffset = offset;
    }, 100);
    
    // Update score text with animation
    animateValue('scorePercentage', 0, percentage, 1500, '%');
    
    // Update stats
    document.getElementById('correctAnswers').textContent = score;
    document.getElementById('incorrectAnswers').textContent = questions.length - score;
    document.getElementById('totalTime').textContent = totalTime + 's';
    document.getElementById('accuracy').textContent = percentage + '%';
    
    // Update message
    let message = '';
    if (percentage >= 90) {
        message = '🏆 Outstanding! You\'re a genius!';
    } else if (percentage >= 70) {
        message = '🎉 Great job! Keep it up!';
    } else if (percentage >= 50) {
        message = '👍 Good effort! Room for improvement!';
    } else {
        message = '💪 Keep practicing! You\'ll do better next time!';
    }
    document.getElementById('scoreMessage').textContent = message;
    
    // Generate review
    generateReview();
}

// Generate Review
function generateReview() {
    const questions = quizData[currentCategory];
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';
    
    questions.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.correct;
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? '' : 'incorrect'}`;
        
        reviewItem.innerHTML = `
            <div class="review-question">
                ${index + 1}. ${question.question}
            </div>
            <div class="review-answer">
                <span class="your-answer">
                    Your answer: ${question.options[userAnswers[index]]}
                </span>
                ${!isCorrect ? `
                    <span class="correct-answer">
                        Correct: ${question.options[question.correct]}
                    </span>
                ` : ''}
            </div>
        `;
        
        reviewContainer.appendChild(reviewItem);
    });
}

// Review Answers
function reviewAnswers() {
    const reviewSection = document.getElementById('reviewSection');
    reviewSection.scrollIntoView({ behavior: 'smooth' });
}

// Restart Quiz
function restartQuiz() {
    document.getElementById('resultsScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    
    // Reset animations
    document.getElementById('scoreCircle').style.transition = 'none';
    document.getElementById('scoreCircle').style.strokeDashoffset = '565.48';
    
    showToast('Ready for another quiz?', 'success');
}

// Utility Functions
function animateValue(id, start, end, duration, suffix = '') {
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + suffix;
    }, 16);
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');
    
    toast.className = `toast ${type}`;
    toastIcon.textContent = type === 'success' ? '✓' : '✗';
    toastMessage.textContent = message;
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}