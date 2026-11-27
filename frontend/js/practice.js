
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
// Select Subjets
function selectSubject(subject) {
    window.location.href =
        "quiz.html?subject=" + encodeURIComponent(subject) + "&configure=true";
}
loadSubjects();