import { habits } from "./data.js";

// Current calendar date
let currentDate = new Date();

// Display the calendar
export function displayCalendar() {

    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();

    let calendarGrid = document.getElementById("calendarGrid");
    let calendarMonth = document.getElementById("calendarMonth");

    calendarGrid.innerHTML = "";

    // Display month and year
    calendarMonth.textContent =
        new Date(year, month).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });
// Display weekday names
let weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

weekdays.forEach(function(day) {
    let weekdayElement = document.createElement("div");

    weekdayElement.textContent = day;
    weekdayElement.style.fontWeight = "bold";
    weekdayElement.style.textAlign = "center";

    calendarGrid.appendChild(weekdayElement);
});
    // First day of the month
    let firstDay = new Date(year, month, 1).getDay();

    // Number of days in the month
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {
        let emptyDay = document.createElement("div");
        calendarGrid.appendChild(emptyDay);
    }

    // Create calendar days
for (let day = 1; day <= daysInMonth; day++) {

    let dayElement = document.createElement("div");

    dayElement.className = "calendar-day";
    dayElement.style.cursor = "pointer";
    dayElement.textContent = day;

    let dateKey =
        year + "-" +
        String(month + 1).padStart(2, "0") + "-" +
        String(day).padStart(2, "0");

    let isCompleted = habits.some(function(habit) {
        return (habit.completionHistory || []).includes(dateKey);
    });

    if (isCompleted) {
    dayElement.classList.add("completed");
}

// Make the date clickable
dayElement.addEventListener("click", function() {

    // Remove previous selection
    document.querySelectorAll(".calendar-day").forEach(function(day) {
        day.classList.remove("selected");
    });

    // Highlight selected date
    dayElement.classList.add("selected");

    // Display its details
    displayDateDetails(dateKey);
});

calendarGrid.appendChild(dayElement);
}
}
// Display habits completed on a selected date
function displayDateDetails(dateKey) {

    let details = document.getElementById("calendarDetails");

    // Find habits completed on this date
    let completedHabits = habits.filter(function(habit) {
        return (habit.completionHistory || []).includes(dateKey);
    });

    // Clear previous details
    details.innerHTML = "";

    // Display selected date
    let heading = document.createElement("h3");
    heading.textContent = "Completed habits on " + dateKey;

    details.appendChild(heading);

    // Check if any habits were completed
    if (completedHabits.length === 0) {

        let message = document.createElement("p");
        message.textContent = "No habits completed on this date.";

        details.appendChild(message);
        return;
    }

    // Display completed habits
    completedHabits.forEach(function(habit) {

        let paragraph = document.createElement("p");
        paragraph.textContent = "✓ " + habit.name;

        details.appendChild(paragraph);

    });
}
// Navigate between months
export function changeMonth(direction) {

    currentDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + direction,
        1
    );

    displayCalendar();
}