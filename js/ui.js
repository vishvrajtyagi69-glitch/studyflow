import { habits, today, history } from "./data.js";
import { saveHabits } from "./storage.js";

// Display all habits
export function displayHabits() {
    let habitList = document.getElementById("habitList");

    habitList.innerHTML = "";

    habits.forEach(function(habit, index) {
        let button = document.createElement("button");

        button.textContent = habit.completed
            ? "Completed"
            : "Mark Complete";

        button.disabled = habit.completed;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "deleteButton";

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            let newName = prompt("Enter the new habit name:");

            if (newName !== null && newName.trim() !== "") {
                habits[index].name = newName.trim();
                saveHabits();
                displayHabits();
            }
        });

        deleteButton.addEventListener("click", function() {
            habits.splice(index, 1);
            saveHabits();
            displayHabits();
        });

        let paragraph = document.createElement("p");
        paragraph.textContent = habit.name;

        if (habit.completed && habit.completedAt) {
            paragraph.textContent +=
                " — Completed on " + habit.completedAt;
        }

        paragraph.appendChild(button);
        paragraph.appendChild(editButton);
        paragraph.appendChild(deleteButton);

        habitList.appendChild(paragraph);

        button.addEventListener("click", function() {
            habits[index].completed = true;
            habits[index].completedAt =
                new Date().toLocaleDateString();

            saveHabits();
            displayHabits();
        });
    });

    updateProgress();
    displayWeeklyProgress();
}

// Calculate and display progress
export function updateProgress() {
    let completed = habits.filter(function(habit) {
        return habit.completed;
    }).length;

    let total = habits.length;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("completedCount").textContent = completed;
    document.getElementById("totalCount").textContent = total;

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

// Display today's date
export function displayTodayDate() {
    let dateElement = document.getElementById("todayDate");

    dateElement.textContent = new Date().toDateString();
}

// Display weekly progress
export function displayWeeklyProgress() {
    let weeklyProgress = document.getElementById("weeklyProgress");

    weeklyProgress.innerHTML = "";

    let previousDays = history.slice(-6);

    let completedToday = habits.filter(function(habit) {
        return habit.completed;
    }).length;

    let todayData = {
        date: today,
        completed: completedToday,
        total: habits.length
    };

    let weeklyData = [...previousDays, todayData];

    weeklyData.forEach(function(day) {
        let percentage = day.total === 0
            ? 0
            : Math.round((day.completed / day.total) * 100);

        let container = document.createElement("div");
        let heading = document.createElement("p");

        heading.textContent =
            day.date + " — " +
            day.completed + "/" +
            day.total + " completed (" +
            percentage + "%)";

        let barBackground = document.createElement("div");
        barBackground.className = "weeklyBarBackground";

        let bar = document.createElement("div");
        bar.className = "weeklyBar";
        bar.style.width = percentage + "%";

        barBackground.appendChild(bar);
        container.appendChild(heading);
        container.appendChild(barBackground);

        weeklyProgress.appendChild(container);
    });
}