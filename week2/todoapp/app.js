// app.js
// Main application file

// Import task functions
const {
    addTask,
    getAllTasks,
    completeTask
} = require("./task");

// 1. Add some tasks
console.log(addTask("Study DSA", "high", "2026-02-10"));
console.log(addTask("Complete assignment", "medium", "2026-02-05"));
console.log(addTask("Go", "low", "2026-02-01")); // Invalid title

// 2. Display all tasks
console.log("\nAll Tasks:");
console.log(getAllTasks());

// 3. Complete a task
console.log("\nCompleting Task with ID 1:");
console.log(completeTask(1));

// 4. Display all tasks again
console.log("\nUpdated Tasks:");
console.log(getAllTasks());
