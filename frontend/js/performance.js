
// Fetch quiz results from Spring Boot backend
async function loadPerformance() {
    try {
        const response = await fetch("http://localhost:8080/api/results");

        if (!response.ok) {
            throw new Error("Unable to fetch performance data.");
        }

        const results = await response.json();

        // Update statistics
        updateStatistics(results);

        // Display quiz history
        displayQuizHistory(results);

        // Render analytics charts
        renderScoreTrend(results);
        renderSubjectPerformance(results);

    } catch (error) {
        console.error("Performance loading error:", error);

        document.getElementById("history-body").innerHTML =
            `<tr><td colspan="5">Unable to load quiz history. Please start the backend.</td></tr>`;
    }
}


// Update performance statistics
function updateStatistics(results) {

    const totalTests = results.length;

    const totalCorrect = results.reduce(
        (sum, result) => sum + result.correctAnswers, 0
    );

    const totalQuestions = results.reduce(
        (sum, result) => sum + result.totalQuestions, 0
    );

    const totalUnanswered = results.reduce(
        (sum, result) => sum + result.unanswered, 0
    );

    const attemptedQuestions = totalQuestions - totalUnanswered;

    const averageScore = totalTests > 0
        ? Math.round(
            results.reduce(
                (sum, result) => sum + result.scorePercentage, 0
            ) / totalTests
        )
        : 0;

    document.getElementById("total-tests").textContent = totalTests;
    document.getElementById("average-score").textContent = averageScore + "%";
    document.getElementById("total-correct").textContent = totalCorrect;
    document.getElementById("attempted-questions").textContent =
        attemptedQuestions;
}


// Display quiz history
function displayQuizHistory(results) {

    const historyBody = document.getElementById("history-body");
    historyBody.innerHTML = "";

    if (results.length === 0) {
        historyBody.innerHTML =
            `<tr><td colspan="5">No quiz attempts found.</td></tr>`;
        return;
    }

    const sortedResults = [...results].sort(
        (a, b) => new Date(b.attemptedAt) - new Date(a.attemptedAt)
    );

    sortedResults.forEach(result => {

        const row = document.createElement("tr");

        const date = new Date(result.attemptedAt)
            .toLocaleDateString("en-IN");

        const values = [
            result.subjectName,
            result.totalQuestions,
            result.correctAnswers,
            result.scorePercentage + "%",
            date
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        historyBody.appendChild(row);
    });
}


// Quiz score trend chart
function renderScoreTrend(results) {

    const sortedResults = [...results].sort(
        (a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt)
    );

    new Chart(document.getElementById("scoreTrendChart"), {
        type: "line",

        data: {
            labels: sortedResults.map(
                (result, index) => "Attempt " + (index + 1)
            ),

            datasets: [{
                label: "Quiz Score (%)",
                data: sortedResults.map(
                    result => result.scorePercentage
                ),
                borderColor: "#2563eb",
                backgroundColor: "rgba(37, 99, 235, 0.12)",
                fill: true,
                tension: 0.35
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}


// Subject-wise performance chart
function renderSubjectPerformance(results) {

    const subjectScores = {};

    results.forEach(result => {

        if (!subjectScores[result.subjectName]) {
            subjectScores[result.subjectName] = {
                total: 0,
                count: 0
            };
        }

        subjectScores[result.subjectName].total +=
            result.scorePercentage;

        subjectScores[result.subjectName].count++;
    });

    const subjects = Object.keys(subjectScores);

    const averages = subjects.map(subject =>
        Math.round(
            subjectScores[subject].total /
            subjectScores[subject].count
        )
    );

    new Chart(document.getElementById("subjectChart"), {
        type: "bar",

        data: {
            labels: subjects,

            datasets: [{
                label: "Average Score (%)",
                data: averages,
                backgroundColor: "#3b82f6",
                borderRadius: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}


// Start performance dashboard
loadPerformance();
