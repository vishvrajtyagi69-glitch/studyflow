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