
import { habits } from "./data.js";

// Save habits to browser storage
export function saveHabits() {

    localStorage.setItem(
        "studyflowHabits",
        JSON.stringify(habits)
    );

}
