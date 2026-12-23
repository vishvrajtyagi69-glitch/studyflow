
// ==============================
// 1. DEFAULT HABITS
// ==============================

const defaultHabits = [
    {
        name: "Study CS50",
        category: "Academics",
        priority: "Medium",
        completed: false,
        streak: 0,
        lastCompletedDate: null,
        completionHistory: []
    },
    {
        name: "Practice Japanese",
        category: "Personal Development",
        priority: "Medium",
        completed: false,
        streak: 0,
        lastCompletedDate: null,
        completionHistory: []
    },
    {
        name: "Read for 30 minutes",
        category: "Personal Development",
        priority: "Medium",
        completed: false,
        streak: 0,
        lastCompletedDate: null,
        completionHistory: []
    },
    {
        name: "Exercise",
        category: "Health",
        priority: "Medium",
        completed: false,
        streak: 0,
        lastCompletedDate: null,
        completionHistory: []
    },
    {
        name: "Complete assignments",
        category: "Academics",
        priority: "Medium",
        completed: false,
        streak: 0,
        lastCompletedDate: null,
        completionHistory: []
    }
];

// ==============================
// 2. LOAD SAVED HABITS
// ==============================

let savedHabits = localStorage.getItem("studyflowHabits");

export const habits = savedHabits
    ? JSON.parse(savedHabits).map(function(habit) {
        return {
           ...habit,
           category: habit.category || "Other",
           priority: habit.priority || "Medium",
           streak: habit.streak ?? 0,
           lastCompletedDate: habit.lastCompletedDate ?? null,
           completionHistory: habit.completionHistory ?? []
       };
    })
    : defaultHabits;
    
    localStorage.setItem(
    "studyflowHabits",
    JSON.stringify(habits)
);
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
