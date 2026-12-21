



const defaultHabits = [
    { name: "Study CS50", completed: false },
    { name: "Practice Japanese", completed: false },
    { name: "Read for 30 minutes", completed: false },
    { name: "Exercise", completed: false },
    { name: "Complete assignments", completed: false }
];

// Load previously saved habits
let savedHabits = localStorage.getItem("studyflowHabits");

let habits = savedHabits
    ? JSON.parse(savedHabits)
    : defaultHabits;
 
// Get today's date
let today = new Date().toDateString();

// Get the previously saved date
let savedDate = localStorage.getItem("studyflowDate");

// Load weekly history
let history = JSON.parse(
    localStorage.getItem("studyflowHistory") || "[]"
);

// Check whether a new day has started
if (savedDate !== today) {

    // Save the previous day's progress
    if (savedDate !== null) {

        let completedYesterday = habits.filter(function(habit) {
            return habit.completed;
        }).length;

        // Avoid saving the same date twice
        let alreadySaved = history.some(function(day) {
            return day.date === savedDate;
        });

        if (!alreadySaved) {
            history.push({
                date: savedDate,
                completed: completedYesterday,
                total: habits.length
            });
        }

        localStorage.setItem(
            "studyflowHistory",
            JSON.stringify(history)
        );
    }

    // Reset habits for the new day
    habits.forEach(function(habit) {
        habit.completed = false;
        delete habit.completedAt;
    });

    localStorage.setItem(
        "studyflowHabits",
        JSON.stringify(habits)
    );

    localStorage.setItem("studyflowDate", today);
}

// Save habits to browser storage
function saveHabits() {

    localStorage.setItem(
        "studyflowHabits",
        JSON.stringify(habits)
    );

}

// Display all habits
function displayHabits() {

    let habitList = document.getElementById("habitList");

    habitList.innerHTML = "";

    habits.forEach(function(habit, index) {

        let button = document.createElement("button");

        button.textContent = habit.completed
            ? "Completed"
            : "Mark Complete";

        button.disabled = habit.completed;
        // Create a delete button
let deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";
deleteButton.className = "deleteButton";

// Create an edit button
let editButton = document.createElement("button");

editButton.textContent = "Edit";

// Edit the habit name
editButton.addEventListener("click", function() {
    let newName = prompt("Enter the new habit name:");

    if (newName !== null && newName.trim() !== "") {
        habits[index].name = newName.trim();

        saveHabits();
        displayHabits();
    }
});

// Delete the selected habit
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

    habits[index].completedAt = new Date().toLocaleDateString();

    saveHabits();

    displayHabits();

     });

    });


    updateProgress();
    displayWeeklyProgress();

}


// Calculate and display progress
function updateProgress() {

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

// Reset all habits
function resetHabits() {
    habits.forEach(function(habit) {
        habit.completed = false;
        delete habit.completedAt;
    });

    saveHabits();
    displayHabits();
}

// Connect reset button
document.getElementById("resetButton").addEventListener(
    "click",
    resetHabits
);
// Add a new habit
function addHabit() {
    let input = document.getElementById("newHabitInput");

    let habitName = input.value.trim();

    // Prevent empty habits
    if (habitName === "") {
        alert("Please enter a habit name.");
        return;
    }

    // Add the habit to the array
    habits.push({
        name: habitName,
        completed: false
    });

    saveHabits();
    displayHabits();

    // Clear the input field
    input.value = "";
}

// Connect the Add Habit button
document.getElementById("addHabitButton").addEventListener(
    "click",
    addHabit
);

// Display today's date
function displayTodayDate() {

    let dateElement = document.getElementById("todayDate");

    dateElement.textContent =
        new Date().toDateString();

}

// Display weekly progress
function displayWeeklyProgress() {

    let weeklyProgress = document.getElementById("weeklyProgress");

    weeklyProgress.innerHTML = "";

    // Get the last six saved days
    let previousDays = history.slice(-6);

    // Calculate today's progress
    let completedToday = habits.filter(function(habit) {
        return habit.completed;
    }).length;

    let todayData = {
        date: today,
        completed: completedToday,
        total: habits.length
    };

    // Combine previous days and today
    let weeklyData = [...previousDays, todayData];

    // Display each day's progress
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
// Start the application
displayTodayDate();
displayHabits();