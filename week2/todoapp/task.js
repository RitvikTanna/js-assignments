// task.js
// Task operations

// Import validator functions
const {
    validateTitle,
    validatePriority,
    validateDueDate
} = require("./validator");

// Store tasks
const tasks = [];
let taskIdCounter = 1;

// 1. Add new task
function addTask(title, priority, dueDate) {
    // Validate inputs
    const titleCheck = validateTitle(title);
    if (titleCheck !== true) {
        return titleCheck;
    }

    const priorityCheck = validatePriority(priority);
    if (priorityCheck !== true) {
        return priorityCheck;
    }

    const dateCheck = validateDueDate(dueDate);
    if (dateCheck !== true) {
        return dateCheck;
    }

    // Create task
    const task = {
        id: taskIdCounter++,
        title: title.trim(),
        priority,
        dueDate,
        completed: false
    };

    tasks.push(task);
    return "Task added successfully";
}

// 2. Get all tasks
function getAllTasks() {
    return tasks;
}

// 3. Mark task as complete
function completeTask(taskId) {
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return "Task not found";
    }

    task.completed = true;
    return "Task marked as completed";
}

// Export functions
module.exports = {
    addTask,
    getAllTasks,
    completeTask
};
