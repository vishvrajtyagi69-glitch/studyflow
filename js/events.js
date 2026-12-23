import {
    changeMonth,
    displayCalendar
} from "./calendar.js";
import {
    addHabit,
    resetHabits
} from "../script.js";

import {
    displayHabits,
    displayTodayDate,
    filterHabits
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
displayCalendar();

// Add a habit when Enter is pressed
document.getElementById("newHabitInput").addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            addHabit();
        }
    }
);
// Category filter buttons
document.querySelectorAll(".filterButton").forEach(function(button) {

    button.addEventListener("click", function() {

        let category = button.dataset.category;

        filterHabits(category);

    });

   
});
// Calendar navigation
document.getElementById("previousMonth").addEventListener(
    "click",
    function() {
        changeMonth(-1);
    }
);

document.getElementById("nextMonth").addEventListener(
    "click",
    function() {
        changeMonth(1);
    }
);