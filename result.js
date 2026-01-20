// Given marks object
const marks = {
  maths: 78,
  physics: 65,
  chemistry: 82,
  english: 55
};

// 1. Calculate total marks
let total =
  marks.maths +
  marks.physics +
  marks.chemistry +
  marks.english;

console.log("Total Marks:", total);

// 2. Calculate average marks
let avg = total / Object.keys(marks).length;
console.log("Average Marks:", avg);

// 3. Find the highest scoring subject
let highestSubject = "";
let highestMarks = 0;

// Loop through each subject in the marks object
for (let sub in marks) {
  if (marks[sub] > highestMarks) {
    highestMarks = marks[sub];
    highestSubject = sub;
  }
}

console.log("Highest Scoring Subject:", highestSubject);
console.log("Highest Marks:", highestMarks);

// 4. Add a new subject computer: 90
marks.computer = 90;

console.log("Updated Marks Object:", marks);
