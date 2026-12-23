
// ==============================
// 1. DEFAULT HABITS
// ==============================

const defaultHabits = [
    { name: "Study CS50", completed: false },
    { name: "Practice Japanese", completed: false },
    { name: "Read for 30 minutes", completed: false },
    { name: "Exercise", completed: false },
    { name: "Complete assignments", completed: false }
];


// ==============================
// 2. LOAD SAVED HABITS
// ==============================

let savedHabits = localStorage.getItem("studyflowHabits");

export const habits = savedHabits
    ? JSON.parse(savedHabits)
    : defaultHabits;


// ==============================
// 3. DATE AND HISTORY
// ==============================

export const today = new Date().toDateString();

let savedDate = localStorage.getItem("studyflowDate");

export const history = JSON.parse(
    localStorage.getItem("studyflowHistory") || "[]"
);


// ==============================
// 4. AUTOMATIC DAILY RESET
// ==============================

if (savedDate !== today) {

    if (savedDate !== null) {

        let completedYesterday = habits.filter(function(habit) {
            return habit.completed;
        }).length;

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
