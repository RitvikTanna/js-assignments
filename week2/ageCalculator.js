// Date of Birth (YYYY-MM-DD)
let dob = "2000-05-15";

// Convert DOB string to Date object
let birthDate = new Date(dob);

// Get today's date
let today = new Date();

// Calculate initial age difference in years
let age = today.getFullYear() - birthDate.getFullYear();

// Get month and day difference
let monthDifference = today.getMonth() - birthDate.getMonth();
let dayDifference = today.getDate() - birthDate.getDate();

/*
 If the birthday has not occurred yet this year,
 subtract 1 from age
*/
if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
    age--;
}

// Print exact age in years
console.log("Exact Age:", age, "years");
