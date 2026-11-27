
// 1. JAVA QUIZ QUESTIONS


let questions = [];

let currentQuestion = 0;

let selectedAnswers = [];

// Get selected subject from URL
const params = new URLSearchParams(window.location.search);

const selectedSubject =
    params.get("subject") || "Java Programming";


// 3. HTML ELEMENTS

const questionNumber = document.getElementById("question-number");
const answeredCount = document.getElementById("answered-count");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const progressBar = document.getElementById("progress-bar");

const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");

const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");


// QUIZ CONFIGURATION ELEMENTS

const configurationArea = document.getElementById("configuration-area");
const quizHeading = document.getElementById("quiz-heading");

const topicSelect = document.getElementById("topic-select");
const difficultySelect = document.getElementById("difficulty-select");
const questionCountSelect = document.getElementById("question-count");

const startQuizBtn = document.getElementById("start-quiz-btn");
const configSubject = document.getElementById("config-subject");
const quizSubject = document.getElementById("quiz-subject");


// 4. DISPLAY QUESTION

function displayQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = current.question;

    optionsContainer.innerHTML = "";

    current.options.forEach(function(option, index) {

        const label = document.createElement("label");
        label.className = "option";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        const span = document.createElement("span");

        span.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        if (selectedAnswers[currentQuestion] === index) {
            radio.checked = true;
            label.classList.add("selected");
        }

        radio.addEventListener("change", function() {

            selectedAnswers[currentQuestion] = index;

            displayQuestion();

        });

        label.appendChild(radio);
        label.appendChild(span);

        optionsContainer.appendChild(label);

    });

    updateAnsweredCount();
    updateProgress();

    previousBtn.disabled = currentQuestion === 0;

    if (currentQuestion === questions.length - 1) {

        nextBtn.classList.add("hidden");
        submitBtn.classList.remove("hidden");

    } else {

        nextBtn.classList.remove("hidden");
        submitBtn.classList.add("hidden");

    }

}


// 5. ANSWER COUNT

function updateAnsweredCount() {

    const total = selectedAnswers.filter(
        answer => answer !== null
    ).length;

    answeredCount.textContent =
        `Answered: ${total}/${questions.length}`;

}


// 6. PROGRESS BAR

function updateProgress() {

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = progress + "%";

}


// 7. NEXT BUTTON

nextBtn.addEventListener("click", function() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        displayQuestion();

    }

});


// 8. PREVIOUS BUTTON

previousBtn.addEventListener("click", function() {

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();

    }

});


// 9. SUBMIT QUIZ

submitBtn.addEventListener("click", function() {

    if (confirm("Are you sure you want to submit?")) {

        calculateResult();

    }

});


// 10. CALCULATE RESULT

async function calculateResult() {

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    questions.forEach(function(question, index) {

        if (selectedAnswers[index] === null) {

            unanswered++;

        } else if (selectedAnswers[index] === question.answer) {

            correct++;

        } else {

            wrong++;

        }

    });

    const percentage = Math.round(
        (correct / questions.length) * 100
    );
    // Save quiz result in database
try {
    const response = await fetch("http://localhost:8080/api/results", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            subjectName: selectedSubject,
            totalQuestions: questions.length,
            correctAnswers: correct,
            wrongAnswers: wrong,
            unanswered: unanswered,
            scorePercentage: percentage
        })
    });

    if (!response.ok) {
        throw new Error("Result could not be saved.");
    }

    console.log("Quiz result saved successfully!");
} catch (error) {
    console.error("Result saving error:", error);
}

    document.getElementById("score-percentage").textContent =
        percentage + "%";

     displayPerformanceFeedback(percentage);

    document.getElementById("correct-count").textContent = correct;

    document.getElementById("wrong-count").textContent = wrong;

    document.getElementById("unanswered-count").textContent =
        unanswered;

    showAnswerReview();

    quizArea.classList.add("hidden");

    resultArea.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });

}


// 11. ANSWER REVIEW

function showAnswerReview() {

    const container =
        document.getElementById("review-container");

    container.innerHTML = "";

    questions.forEach(function(question, index) {

        const userAnswer = selectedAnswers[index];

        const isCorrect = userAnswer === question.answer;

        const item = document.createElement("div");

        item.className = "review-item";

        const heading = document.createElement("h3");

        heading.textContent =
            `${index + 1}. ${question.question}`;

        const result = document.createElement("p");

        result.className =
            isCorrect ? "correct-text" : "wrong-text";

        result.textContent = isCorrect
            ? "Your answer is correct."
            : userAnswer === null
                ? "Not attempted."
                : "Your answer is incorrect.";

        const answer = document.createElement("p");

        answer.className = "correct-text";

        answer.textContent =
            "Correct Answer: " + question.options[question.answer];

        const explanation = document.createElement("p");

        explanation.className = "explanation";

        explanation.textContent =
            "Explanation: " + question.explanation;

        item.append(heading, result, answer, explanation);

        container.appendChild(item);

    });

}


// 12. RESTART QUIZ

function restartQuiz() {

    currentQuestion = 0;

    selectedAnswers =
        new Array(questions.length).fill(null);

    resultArea.classList.add("hidden");

    quizArea.classList.remove("hidden");

    displayQuestion();

    window.scrollTo({ top: 0, behavior: "smooth" });

}




// 13. LOAD QUESTIONS FROM SPRING BOOT API

// LOAD TOPICS FROM BACKEND

async function loadTopics() {

    try {

        const response = await fetch(
            `http://localhost:8080/api/questions/topics?subject=${encodeURIComponent(selectedSubject)}`
        );

        if (!response.ok) {
            throw new Error("Unable to load topics.");
        }

        const topics = await response.json();

        topicSelect.innerHTML =
            '<option value="All">All Topics</option>';

        topics.forEach(function(topic) {

            const option = document.createElement("option");

            option.value = topic;
            option.textContent = topic;

            topicSelect.appendChild(option);

        });

    } catch (error) {

        console.error("Topic loading error:", error);

        topicSelect.innerHTML =
            '<option value="All">All Topics</option>';

    }

}


// LOAD FILTERED QUESTIONS

async function loadQuestions() {

    try {

        startQuizBtn.disabled = true;
        startQuizBtn.textContent = "Loading Questions...";

        const topic = topicSelect.value;
        const difficulty = difficultySelect.value;
        const count = Number(questionCountSelect.value);

        let apiURL =
            `http://localhost:8080/api/questions?subject=${encodeURIComponent(selectedSubject)}`;

        if (topic !== "All") {
            apiURL += `&topic=${encodeURIComponent(topic)}`;
        }

        if (difficulty !== "All") {
            apiURL += `&difficulty=${encodeURIComponent(difficulty)}`;
        }

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to load questions.");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("No questions available for these filters.");
        }

        // Convert backend data into frontend format

        let allQuestions = data.map(function(item) {

            return {
                question: item.questionText,

                options: [
                    item.optionA,
                    item.optionB,
                    item.optionC,
                    item.optionD
                ],

                answer: ["A", "B", "C", "D"].indexOf(
                    String(item.correctAnswer).toUpperCase()
                ),

                explanation: item.explanation || ""
            };

        });

        // Shuffle questions randomly

        allQuestions.sort(function() {
            return Math.random() - 0.5;
        });

        // Select requested number or all available questions

        questions = allQuestions.slice(0, count);

        selectedAnswers =
            new Array(questions.length).fill(null);

        currentQuestion = 0;

        // Hide configuration and show quiz

        configurationArea.classList.add("hidden");
        quizHeading.classList.remove("hidden");
        quizArea.classList.remove("hidden");

        questionText.textContent = "";

        displayQuestion();

        console.log(
            `${questions.length} questions loaded for ${selectedSubject}`
        );

    } catch (error) {

        console.error("Quiz loading error:", error);

        alert(error.message);

    } finally {

        startQuizBtn.disabled = false;
        startQuizBtn.textContent = "Start Quiz →";

    }

}


// START QUIZ BUTTON

startQuizBtn.addEventListener("click", loadQuestions);


// INITIALIZE CONFIGURATION

async function initializeQuiz() {

    configSubject.textContent = selectedSubject.toUpperCase();
    quizSubject.textContent = selectedSubject.toUpperCase();

    configurationArea.classList.remove("hidden");
    quizHeading.classList.add("hidden");
    quizArea.classList.add("hidden");

    await loadTopics();

}

initializeQuiz();



// Performance Evaluation and Feedback
function displayPerformanceFeedback(percentage) {

    let title;
    let message;
    let icon;
    let feedbackClass;

    if (percentage >= 80) {

        title = "Excellent Performance!";
        message = "Great job! You have a strong understanding of this subject. Keep practising to maintain your performance.";
        icon = "🏆";
        feedbackClass = "excellent";

    } else if (percentage >= 50) {

        title = "Good Effort!";
        message = "You are making progress. Revise the topics where you made mistakes and continue practising.";
        icon = "👍";
        feedbackClass = "good";

    } else {

        title = "Needs Improvement";
        message = "Don't give up! Focus on understanding the fundamentals and practise more questions to improve your score.";
        icon = "📚";
        feedbackClass = "improvement";

    }

    const resultArea = document.getElementById("result-area");

    let feedbackCard = document.getElementById("performance-feedback");

    if (!feedbackCard) {
        feedbackCard = document.createElement("div");
        feedbackCard.id = "performance-feedback";

        const reviewContainer = document.getElementById("review-container");

        if (reviewContainer) {
            resultArea.insertBefore(feedbackCard, reviewContainer);
        } else {
            resultArea.appendChild(feedbackCard);
        }
    }

    feedbackCard.className = "performance-feedback " + feedbackClass;

    feedbackCard.innerHTML = `
        <div class="feedback-icon">${icon}</div>
        <div>
            <h3>${title}</h3>
            <p>${message}</p>
        </div>
    `;
}
