// validator.js
// Input validation functions for Todo App

// 1. Validate task title (not empty, min 3 chars)
function validateTitle(title) {
    if (!title || title.trim().length === 0) {
        return "Title is empty";
    }
    if (title.trim().length < 3) {
        return "Title should have at least 3 characters";
    }
    return true;
}

// 2. Validate priority (must be: low, medium, high)
function validatePriority(priority) {
    const validPriorities = ["low", "medium", "high"];
    if (!validPriorities.includes(priority)) {
        return "Priority must be low, medium, or high";
    }
    return true;
}

// 3. Validate due date (must be future date)
function validateDueDate(date) {
    const dueDate = new Date(date);
    const today = new Date();

    if (isNaN(dueDate.getTime())) {
        return "Invalid date format";
    }

    // Remove time part for accurate comparison
    today.setHours(0, 0, 0, 0);

    if (dueDate <= today) {
        return "Due date must be a future date";
    }

    return true;
}

// Export the functions
module.exports = {
    validateTitle,
    validatePriority,
    validateDueDate
};
