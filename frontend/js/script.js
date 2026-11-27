function startPractice() {
    window.location.href = "practice.html";
}

// Subject details for frontend cards
const subjectDetails = {
    "Java Programming": {
        icon: "☕",
        className: "java",
        description: "Core Java, OOP, Collections and more."
    },
    "DBMS": {
        icon: "🗄️",
        className: "dbms",
        description: "SQL, Joins, Normalization and Database."
    },
    "Operating System": {
        icon: "⚙️",
        className: "os",
        description: "Processes, Threads and Memory Management."
    },
    "Computer Networks": {
        icon: "🌐",
        className: "cn",
        description: "Networking, Protocols and OSI Model."
    }
};


// Load subjects from Spring Boot backend
async function loadSubjects() {

    const subjectGrid = document.getElementById("subjectGrid");

    try {

        const response = await fetch("http://localhost:8080/api/subjects");

        if (!response.ok) {
            throw new Error("Unable to fetch subjects");
        }

        const subjects = await response.json();

        subjectGrid.innerHTML = "";

        subjects.forEach(function(subject) {

            const details = subjectDetails[subject];

            if (!details) return;

            const card = document.createElement("div");
            card.className = "subject-card";

            card.innerHTML = `
                <div class="subject-icon ${details.className}">
                    ${details.icon}
                </div>

                <h3>${subject}</h3>

                <p>${details.description}</p>

                <button>Start Practice →</button>
            `;

            card.querySelector("button").addEventListener("click", function() {
                selectSubject(subject);
            });

            subjectGrid.appendChild(card);

        });

    } catch (error) {

        console.error("Subject loading error:", error);

        subjectGrid.innerHTML =
            "<p>Unable to load subjects. Please start the backend.</p>";

    }
}


function selectSubject(subject) {

    if (subject === "Java Programming") {

        window.location.href = "quiz.html";

    } else {

        alert(subject + " quiz is coming soon!");

    }

}


// Sidebar active navigation
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});



// Load Dashboard Statistics from Backend
async function loadDashboardStats() {

    const testCount = document.getElementById("test-count");
    const averageScore = document.getElementById("average-score");

    // Run only when Dashboard elements are available
    if (!testCount || !averageScore) return;

    try {

        const response = await fetch("http://localhost:8080/api/results");

        if (!response.ok) {
            throw new Error("Unable to fetch dashboard statistics");
        }

        const results = await response.json();

        // Calculate total tests
        const totalTests = results.length;

        // Calculate average score
        const average = totalTests > 0
            ? Math.round(
                results.reduce(
                    (sum, result) => sum + result.scorePercentage, 0
                ) / totalTests
            )
            : 0;

        // Update Dashboard
        testCount.textContent = totalTests;
        averageScore.textContent = average + "%";

    } catch (error) {

        console.error("Dashboard statistics error:", error);

    }
}

// Start Dashboard Statistics
loadDashboardStats();




