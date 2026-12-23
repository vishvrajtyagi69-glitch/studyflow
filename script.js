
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


// Add a new habit
export function addHabit() {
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



// Start the application
