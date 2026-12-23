import { habits, today, history } from "./data.js";
import { saveHabits } from "./storage.js";
let selectedCategory = "All"; 

// Display all habits
export function displayHabits() {
    let habitList = document.getElementById("habitList");

    habitList.innerHTML = "";

    let filteredHabits = selectedCategory === "All"
    ? habits
    : habits.filter(function(habit) {
        return habit.category === selectedCategory;
    });

filteredHabits.forEach(function(habit) {
    let index = habits.indexOf(habit);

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

        // History button
        let historyButton = document.createElement("button");

        historyButton.textContent = "History";
        historyButton.className = "historyButton";

        historyButton.addEventListener("click", function() {

    let completionHistory = habit.completionHistory || [];

    if (completionHistory.length === 0) {
        alert("No completion history available yet.");
        return;
    }

    let historyMessage =
        "Total Completions: " + completionHistory.length +
        "\n\nCompletion Dates:\n";

    completionHistory.forEach(function(date) {
        historyMessage +=
            new Date(date + "T00:00:00").toLocaleDateString() + "\n";
    });

    alert(historyMessage);
});

        editButton.addEventListener("click", function() {

        let newName = prompt(
        "Enter the new habit name:",
        habit.name
        );

        if (newName === null || newName.trim() === "") {
        return;
        }

        let categories = [
        "Academics",
        "Personal Development",
        "Health",
        "Other"
        ];

        let newCategory = prompt(
        "Choose a category:\n1. Academics\n2. Personal Development\n3. Health\n4. Other",
        categories.indexOf(habit.category) + 1
        );

        if (newCategory === null) {
        return;
        }

        let categoryIndex = Number(newCategory) - 1;

        if (!Number.isInteger(categoryIndex) ||
        categoryIndex < 0 ||
        categoryIndex >= categories.length) {

        alert("Invalid category selection.");
        return;
        }

    habits[index].name = newName.trim();
    habits[index].category = categories[categoryIndex];

    let priorities = [
    "High",
    "Medium",
    "Low"
];

let newPriority = prompt(
    "Choose a priority:\n1. High\n2. Medium\n3. Low",
    priorities.indexOf(habit.priority) + 1
);

if (newPriority === null) {
    return;
}

let priorityIndex = Number(newPriority) - 1;

if (
    !Number.isInteger(priorityIndex) ||
    priorityIndex < 0 ||
    priorityIndex >= priorities.length
) {
    alert("Invalid priority selection.");
    return;
}

habits[index].priority = priorities[priorityIndex];

    saveHabits();
    displayHabits();
});
        deleteButton.addEventListener("click", function() {
            habits.splice(index, 1);
            saveHabits();
            displayHabits();
        });

        let paragraph = document.createElement("p");
        paragraph.textContent = habit.name;
        let categoryLabel = document.createElement("span");

        categoryLabel.textContent = habit.category;
        categoryLabel.className = "categoryLabel";

        paragraph.appendChild(categoryLabel);

        let priorityLabel = document.createElement("span");

        priorityLabel.textContent = habit.priority + " Priority";

        priorityLabel.className = "priorityLabel";

        paragraph.appendChild(priorityLabel);
        let streakLabel = document.createElement("span");

        streakLabel.textContent = "🔥 " + habit.streak + " day streak";

        streakLabel.className = "streakLabel";

        paragraph.appendChild(streakLabel);

        if (habit.completed && habit.completedAt) {
        let completedLabel = document.createElement("span");

           completedLabel.textContent =
               " — Completed on " + habit.completedAt;

        paragraph.appendChild(completedLabel);
    }

        paragraph.appendChild(button);
        paragraph.appendChild(editButton);
        paragraph.appendChild(deleteButton);
        paragraph.appendChild(historyButton);

        habitList.appendChild(paragraph);

        button.addEventListener("click", function() {

    let currentDate = new Date().toISOString().split("T")[0];

    let yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    let yesterdayDate = yesterday.toISOString().split("T")[0];

           if (habit.lastCompletedDate === currentDate) {
             return;
        }

            if (habit.lastCompletedDate === yesterdayDate) {
              habit.streak++;
        } else {
              habit.streak = 1;
        }

    habit.lastCompletedDate = currentDate;
    habit.completed = true;

    habit.completedAt = new Date().toLocaleDateString();

// Record completion history
if (!habit.completionHistory) {
    habit.completionHistory = [];
}

if (!habit.completionHistory.includes(currentDate)) {
    habit.completionHistory.push(currentDate);
}

saveHabits();
displayHabits();

});
    });

    updateProgress();
    displayWeeklyProgress();
    updateAnalytics();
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
export function filterHabits(category) {
    selectedCategory = category;
    displayHabits();
}
// Calculate and display habit analytics
export function updateAnalytics() {

    // Total habits completed today
    let completedToday = habits.filter(function(habit) {
        return habit.completed;
    }).length;

    // Highest streak among all habits
    let bestStreak = 0;

    habits.forEach(function(habit) {
        if (habit.streak > bestStreak) {
            bestStreak = habit.streak;
        }
    });

    // Today's completion percentage
    let completionRate = habits.length === 0
        ? 0
        : Math.round((completedToday / habits.length) * 100);

    // Total active habits
    let activeHabits = habits.length;

    // Display the results
    document.getElementById("analyticsCompleted").textContent =
        completedToday;

    document.getElementById("bestStreak").textContent =
        bestStreak + " days";

    document.getElementById("completionRate").textContent =
        completionRate + "%";

    document.getElementById("activeHabits").textContent =
        activeHabits;
}