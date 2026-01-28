// Given marks object
const marks = {
  maths: 78,
  physics: 65,
  chemistry: 82,
  english: 55
};

// Calculate total marks
let total = 0;
for (let subject in marks) {
  total += marks[subject];
}
console.log("Total Marks:", total);

// Calculate average marks
let average = total / Object.keys(marks).length;
console.log("Average Marks:", average);

// Find the highest scoring subject
let highestSubject = "";
let highestMarks = 0;

for (let subject in marks) {
  if (marks[subject] > highestMarks) {
    highestMarks = marks[subject];
    highestSubject = subject;
  }
}
console.log("Highest Scoring Subject:", highestSubject);
console.log("Highest Marks:", highestMarks);

// Add a new subject computer: 90
marks.computer = 90;
console.log("Updated Marks Object:", marks);
