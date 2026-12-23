import {
    addHabit,
    resetHabits
} from "../script.js";

import {
    displayHabits,
    displayTodayDate
} from "./ui.js";

// Reset button
document.getElementById("resetButton").addEventListener(
    "click",
    resetHabits
);

// Add habit button
document.getElementById("addHabitButton").addEventListener(
    "click",
    addHabit
);

// Start the application
displayTodayDate();
displayHabits();

// Add a habit when Enter is pressed
document.getElementById("newHabitInput").addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            addHabit();
        }
    }
);