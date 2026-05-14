let completed = 0;

/* COMPLETE HABIT */

function completeHabit(button) {

    if (!button.classList.contains("completed")) {

        button.classList.add("completed");

        button.innerText = "Completed";

        completed++;

        document.getElementById("completedCount").innerText = completed;

        updateProgress();

        saveHabits();
    }
}

/* ADD HABIT */

function addHabit() {

    const habitName = prompt("Enter habit name:");

    const habitDesc = prompt("Enter habit description:");

    if (habitName && habitDesc) {

        const habitGrid = document.getElementById("habitGrid");

        const card = document.createElement("div");

        card.classList.add("habit-card");

        card.innerHTML = `

            <h3>${habitName}</h3>

            <p>${habitDesc}</p>

            <button onclick="completeHabit(this)">
                Complete
            </button>

        `;

        habitGrid.appendChild(card);

        updateProgress();

        saveHabits();
    }
}

/* UPDATE PROGRESS */

function updateProgress() {

    const totalHabits =
        document.querySelectorAll(".habit-card").length;

    const progress =
        (completed / totalHabits) * 100;

    document.getElementById("successRate").innerText =
        Math.round(progress) + "%";

    document.getElementById("progressFill").style.width =
        progress + "%";
}

/* SAVE HABITS */

function saveHabits() {

    localStorage.setItem(
        "habitData",
        document.getElementById("habitGrid").innerHTML
    );
}

/* LOAD HABITS */

function loadHabits() {

    const savedHabits = localStorage.getItem("habitData");

    if (savedHabits) {

        document.getElementById("habitGrid").innerHTML =
            savedHabits;
    }
}

/* INITIALIZE */

window.onload = function () {

    loadHabits();

    updateProgress();
};