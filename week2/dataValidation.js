function isValidDate(dateStr) {
    const parts = dateStr.split("-");
    if (parts.length !== 3) return false;

    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1; // JS months: 0–11
    const day = Number(parts[2]);

    const date = new Date(year, month, day);

    return (
        date.getFullYear() === year &&
        date.getMonth() === month &&
        date.getDate() === day
    );
}

// Test
let user = "2026-02-30";

if (isValidDate(user)) {
    console.log("Valid Date");
} else {
    console.log("Invalid Date");
}
