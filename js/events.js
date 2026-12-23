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
    filterHabits,
    searchHabits,
    sortHabits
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
// Habit sorting
document.getElementById("habitSort").addEventListener(
    "change",
    function(event) {
        sortHabits(event.target.value);
    }
);

// Habit search
document.getElementById("habitSearch").addEventListener(
    "input",
    function(event) {

        searchHabits(event.target.value);

    }
);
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