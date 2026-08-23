let username = localStorage.getItem("smarthubUser") || "";
let completedTasks =
    parseInt(localStorage.getItem("completedTasks")) || 0;

let medicines =
    JSON.parse(localStorage.getItem("medicines")) || [];


/* LOGIN */

window.onload = function () {

    if (username) {
        startApp();
    }

};


function login() {

    let input =
        document.getElementById("username").value.trim();

    if (input === "") {

        alert("Please enter your name.");

        return;
    }

    username = input;

    localStorage.setItem(
        "smarthubUser",
        username
    );

    startApp();

}


function startApp() {

    document
        .getElementById("loginPage")
        .classList.add("hidden");

    document
        .getElementById("app")
        .classList.remove("hidden");

    document
        .getElementById("welcomeUser")
        .innerText = username;

    document
        .getElementById("dashboardUser")
        .innerText = username;

    document
        .querySelector(".avatar")
        .innerText =
        username.charAt(0).toUpperCase();

    updateDashboard();

    renderMedicines();

}


/* LOGOUT */

function logout() {

    localStorage.removeItem("smarthubUser");

    username = "";

    location.reload();

}


/* NAVIGATION */

function showPage(pageId, element) {

    document
        .querySelectorAll(".page")
        .forEach(function (page) {

            page.classList.remove("active-page");

        });

    document
        .getElementById(pageId)
        .classList.add("active-page");


    document
        .querySelectorAll(".nav-item")
        .forEach(function (item) {

            item.classList.remove("active");

        });


    if (element) {

        element.classList.add("active");

    }


    let titles = {

        dashboard: "Dashboard",
        techfix: "TechFix AI",
        cyber: "CyberGuard",
        system: "System Monitor",
        medicine: "Medicine Reminder",
        study: "Smart Study AI",
        notifications: "Notifications"

    };


    document
        .getElementById("pageTitle")
        .innerText =
        titles[pageId];

}


function openModule(pageId) {

    showPage(pageId);

}


/* DASHBOARD */

function updateDashboard() {

    document
        .getElementById("completedCount")
        .innerText =
        completedTasks;


    let score =
        Math.min(
            100,
            100 - completedTasks + 10
        );

    document
        .getElementById("activityScore")
        .innerText =
        score + "%";

}


/* TECHFIX AI */

function analyzeTech() {

    let problem =
        document
        .getElementById("techProblem")
        .value
        .toLowerCase();


    if (problem.trim() === "") {

        alert("Please describe your problem.");

        return;

    }


    let category = "General Technology";

    let confidence = "82%";

    let severity = "LOW";

    let causes = [];

    let solutions = [];


    if (
        problem.includes("slow") ||
        problem.includes("lag") ||
        problem.includes("freeze")
    ) {

        category = "Performance";

        confidence = "94%";

        severity = "MEDIUM";

        causes = [
            "High CPU or memory usage",
            "Too many startup applications",
            "Low available disk storage"
        ];

        solutions = [
            "Restart your device.",
            "Close unnecessary background applications.",
            "Disable unnecessary startup programs.",
            "Free up disk storage.",
            "Run a system update."
        ];

    }

    else if (
        problem.includes("wifi") ||
        problem.includes("internet") ||
        problem.includes("network")
    ) {

        category = "Network";

        confidence = "92%";

        severity = "MEDIUM";

        causes = [
            "Wi-Fi connection issue",
            "Router problem",
            "Network configuration issue"
        ];

        solutions = [
            "Turn Wi-Fi off and on.",
            "Restart your router.",
            "Restart your device.",
            "Forget and reconnect to the network."
        ];

    }

    else if (
        problem.includes("battery") ||
        problem.includes("charging") ||
        problem.includes("charge")
    ) {

        category = "Power & Battery";

        confidence = "90%";

        severity = "MEDIUM";

        causes = [
            "Battery health degradation",
            "Charging cable issue",
            "Power adapter issue"
        ];

        solutions = [
            "Check the charger connection.",
            "Try another compatible cable.",
            "Restart the device.",
            "Check battery health settings."
        ];

    }

    else if (
        problem.includes("error") ||
        problem.includes("python") ||
        problem.includes("code") ||
        problem.includes("program")
    ) {

        category = "Programming";

        confidence = "91%";

        severity = "MEDIUM";

        causes = [
            "Syntax error",
            "Incorrect variable or function usage",
            "Missing dependency"
        ];

        solutions = [
            "Read the error message carefully.",
            "Check syntax and spelling.",
            "Check brackets and indentation.",
            "Verify required packages."
        ];

    }

    else {

        causes = [
            "Insufficient problem information",
            "General device or software issue"
        ];

        solutions = [
            "Restart the device.",
            "Check for software updates.",
            "Provide more detailed information."
        ];

    }


    document
        .getElementById("techCategory")
        .innerText =
        category;


    document
        .getElementById("confidenceValue")
        .innerText =
        confidence;


    document
        .getElementById("severityValue")
        .innerText =
        severity;


    let causeList =
        document
        .getElementById("causeList");

    causeList.innerHTML = "";

    causes.forEach(function (cause) {

        causeList.innerHTML +=
            "<li>" + cause + "</li>";

    });


    let solutionList =
        document
        .getElementById("solutionList");

    solutionList.innerHTML = "";

    solutions.forEach(function (solution) {

        solutionList.innerHTML +=
            "<li>" + solution + "</li>";

    });


    document
        .getElementById("techEmpty")
        .classList.add("hidden");

    document
        .getElementById("techResult")
        .classList.remove("hidden");


    addNotification(
        "TechFix AI analysis completed: " +
        category
    );

}


/* PASSWORD CHECKER */

function checkPassword() {

    let password =
        document
        .getElementById("passwordInput")
        .value;


    let score = 0;


    if (password.length >= 8)
        score++;

    if (/[A-Z]/.test(password))
        score++;

    if (/[a-z]/.test(password))
        score++;

    if (/[0-9]/.test(password))
        score++;

    if (/[^A-Za-z0-9]/.test(password))
        score++;


    let result = "";


    if (password.length === 0) {

        result =
            "Please enter a password.";

    }

    else if (score <= 2) {

        result =
            "WEAK — Use more characters, numbers and symbols.";

    }

    else if (score <= 4) {

        result =
            "MEDIUM — Add more character variety.";

    }

    else {

        result =
            "STRONG — Good password complexity.";

        completedTasks++;

    }


    document
        .getElementById("passwordResult")
        .innerText =
        result;


    updateDashboard();

}


/* URL CHECKER */

function checkURL() {

    let url =
        document
        .getElementById("urlInput")
        .value.trim();


    let result =
        "CAUTION — Basic analysis completed.";


    if (url === "") {

        result =
            "Please enter a URL.";

    }

    else if (
        url.includes("@") ||
        url.length > 100 ||
        !url.startsWith("https://")
    ) {

        result =
            "SUSPICIOUS — Check the URL structure carefully.";

    }

    else {

        result =
            "LOWER RISK — HTTPS detected and no obvious suspicious pattern found.";

        completedTasks++;

    }


    document
        .getElementById("urlResult")
        .innerText =
        result;


    updateDashboard();

}


/* PHISHING QUIZ */

function phishingAnswer(suspicious) {

    let result =
        document
        .getElementById("phishingResult");


    if (suspicious) {

        result.innerText =
            "Correct! Urgent requests asking for passwords or verification through links can be phishing attempts.";

        completedTasks++;

        addNotification(
            "CyberGuard phishing awareness activity completed."
        );

    }

    else {

        result.innerText =
            "Not quite. Unexpected urgent requests for passwords should be treated carefully."
    }


    updateDashboard();

}


/* SYSTEM MONITOR */

function refreshSystem() {

    let cpu =
        Math.floor(
            Math.random() * 50 + 25
        );

    let memory =
        Math.floor(
            Math.random() * 40 + 40
        );

    let storage =
        Math.floor(
            Math.random() * 30 + 55
        );


    document
        .getElementById("cpuValue")
        .innerText =
        cpu + "%";

    document
        .getElementById("memoryValue")
        .innerText =
        memory + "%";

    document
        .getElementById("storageValue")
        .innerText =
        storage + "%";


    document
        .getElementById("cpuBar")
        .style.width =
        cpu + "%";

    document
        .getElementById("memoryBar")
        .style.width =
        memory + "%";

    document
        .getElementById("storageBar")
        .style.width =
        storage + "%";


    let health =
        Math.floor(
            (100 - ((cpu + memory + storage) / 3))
        ) + 40;

    health =
        Math.min(100, health);


    document
        .getElementById("healthScore")
        .innerText =
        health;


    if (health >= 80) {

        document
            .getElementById("healthTitle")
            .innerText =
            "System Performance Stable";

    }

    else {

        document
            .getElementById("healthTitle")
            .innerText =
            "System Needs Attention";

    }


    showToast(
        "System metrics refreshed"
    );

}


/* MEDICINE */

function toggleMedicineForm() {

    document
        .getElementById("medicineForm")
        .classList.toggle("hidden");

}


function addMedicine() {

    let name =
        document
        .getElementById("medicineName")
        .value;

    let dosage =
        document
        .getElementById("medicineDosage")
        .value;

    let time =
        document
        .getElementById("medicineTime")
        .value;

    let frequency =
        document
        .getElementById("medicineFrequency")
        .value;


    if (!name || !time) {

        alert(
            "Please enter medicine name and time."
        );

        return;

    }


    medicines.push({

        id: Date.now(),

        name: name,

        dosage: dosage,

        time: time,

        frequency: frequency,

        taken: false

    });


    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );


    renderMedicines();


    document
        .getElementById("medicineForm")
        .classList.add("hidden");


    addNotification(
        "Medicine added: " + name
    );

}


function renderMedicines() {

    let list =
        document
        .getElementById("medicineList");

    if (!list)
        return;


    if (medicines.length === 0) {

        list.innerHTML =
            "<div class='empty-state small-empty'><p>No medicines added yet.</p></div>";

        updateAdherence();

        return;

    }


    list.innerHTML = "";


    medicines.forEach(function (medicine) {

        list.innerHTML += `

            <div class="medicine-item">

                <div>

                    <h4>
                        ${medicine.name}
                    </h4>

                    <p>
                        ${medicine.dosage || ""}
                        •
                        ${medicine.time}
                        •
                        ${medicine.frequency}
                    </p>

                </div>

                <button
                    onclick="takeMedicine(${medicine.id})">

                    ${medicine.taken ? "✓ Taken" : "Mark Taken"}

                </button>

            </div>

        `;

    });


    updateAdherence();

}


function takeMedicine(id) {

    medicines =
        medicines.map(function (medicine) {

            if (medicine.id === id) {

                medicine.taken = true;

            }

            return medicine;

        });


    localStorage.setItem(
        "medicines",
        JSON.stringify(medicines)
    );


    completedTasks++;

    localStorage.setItem(
        "completedTasks",
        completedTasks
    );


    renderMedicines();

    updateDashboard();

    showToast(
        "Medicine marked as taken"
    );

}


function updateAdherence() {

    if (medicines.length === 0) {

        document
            .getElementById("adherenceValue")
            .innerText =
            "0%";

        document
            .getElementById("adherenceBar")
            .style.width =
            "0%";

        return;

    }


    let taken =
        medicines.filter(function (medicine) {

            return medicine.taken;

        }).length;


    let percentage =
        Math.round(
            (taken / medicines.length) * 100
        );


    document
        .getElementById("adherenceValue")
        .innerText =
        percentage + "%";


    document
        .getElementById("adherenceBar")
        .style.width =
        percentage + "%";

}


/* STUDY AI */

function generateStudyPlan() {

    let subject =
        document
        .getElementById("studySubject")
        .value;

    let topics =
        document
        .getElementById("studyTopics")
        .value;

    let hours =
        document
        .getElementById("studyHours")
        .value;


    if (!subject || !topics || !hours) {

        alert(
            "Please complete the study details."
        );

        return;

    }


    let topicList =
        topics
        .split(",")
        .map(function (topic) {

            return topic.trim();

        });


    document
        .getElementById("studyRecommendation")
        .innerText =
        "Focus on " + subject +
        " today and divide your available time into focused sessions.";


    document
        .getElementById("resultSubject")
        .innerText =
        subject;


    document
        .getElementById("resultHours")
        .innerText =
        hours + " Hours";


    let plan =
        document
        .getElementById("studyPlanList");

    plan.innerHTML = "";


    topicList.forEach(function (topic, index) {

        plan.innerHTML +=
            "<li>Session " +
            (index + 1) +
            ": Study " +
            topic +
            "</li>";

    });


    plan.innerHTML +=
        "<li>Final Session: Review important concepts and practice questions.</li>";


    document
        .getElementById("studyEmpty")
        .classList.add("hidden");

    document
        .getElementById("studyResult")
        .classList.remove("hidden");


    addNotification(
        "Smart Study AI generated a new study plan."
    );

}


/* COMPLETE TASK */

function markTaskComplete() {

    completedTasks++;

    localStorage.setItem(
        "completedTasks",
        completedTasks
    );

    updateDashboard();

    showToast(
        "Task marked as completed"
    );

}


/* NOTIFICATIONS */

function addNotification(message) {

    let list =
        document
        .getElementById("notificationList");

    if (!list)
        return;


    let item =
        document.createElement("div");

    item.className =
        "notification-item";


    item.innerHTML = `

        <div class="notification-icon">
            ●
        </div>

        <div>

            <h3>
                SmartHub Activity
            </h3>

            <p>
                ${message}
            </p>

        </div>

    `;


    list.prepend(item);

}


/* TOAST */

function showToast(message) {

    let toast =
        document
        .getElementById("toast");

    toast.innerText =
        message;

    toast.classList.add("show");


    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}