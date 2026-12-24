
import { habits } from "./js/data.js";
import { saveHabits } from "./js/storage.js";

import {
    displayHabits,
    displayTodayDate,
    showToast
} from "./js/ui.js";






// Reset all habits
export function resetHabits() {
    habits.forEach(function(habit) {
        habit.completed = false;
        delete habit.completedAt;
    });

    saveHabits();
    displayHabits();
    showToast("Daily progress has been reset.", "success");
    
}


export function addHabit() {
    let input = document.getElementById("newHabitInput");
    let message = document.getElementById("habitMessage");

    let habitName = input.value.trim();

    // Clear previous message
    message.textContent = "";
    message.className = "";

    // Check empty input
    if (habitName === "") {
        message.textContent = "Please enter a habit name.";
        message.className = "error";
        return;
    }

    // Check character limit
    if (habitName.length > 40) {
        message.textContent = "Maximum 40 characters allowed.";
        message.className = "error";
        return;
    }

    // Check duplicate habits
    let alreadyExists = habits.some(function(habit) {
        return habit.name.toLowerCase() === habitName.toLowerCase();
    });

    if (alreadyExists) {
        message.textContent = "This habit already exists.";
        message.className = "error";
        return;
    }

    // Add habit
    let category = document.getElementById("newHabitCategory").value;
    let priority = document.getElementById("newHabitPriority").value;

habits.push({
    name: habitName,
    category: category,
    priority: priority,
    completed: false
});

    saveHabits();
    displayHabits();

    input.value = "";

    message.textContent = "Habit added successfully!";
    message.className = "success";
    showToast("Habit added successfully!", "success");
}

// Start the application
