
import { habits } from "./js/data.js";
import { saveHabits } from "./js/storage.js";

import {
    displayHabits,
    displayTodayDate
} from "./js/ui.js";







// Reset all habits
export function resetHabits() {
    habits.forEach(function(habit) {
        habit.completed = false;
        delete habit.completedAt;
    });

    saveHabits();
    displayHabits();
}


export function addHabit() {
    let input = document.getElementById("newHabitInput");

    let habitName = input.value.trim();

    // Prevent empty habits
    if (habitName === "") {
        alert("Please enter a habit name.");
        return;
    }

    // Limit habit name length
    if (habitName.length > 40) {
        alert("Habit name cannot exceed 40 characters.");
        return;
    }

    // Prevent duplicate habits
    let alreadyExists = habits.some(function(habit) {
        return habit.name.toLowerCase() === habitName.toLowerCase();
    });

    if (alreadyExists) {
        alert("This habit already exists.");
        return;
    }

    // Add the new habit
    habits.push({
        name: habitName,
        completed: false
    });

    saveHabits();
    displayHabits();

    input.value = "";
}



// Start the application
