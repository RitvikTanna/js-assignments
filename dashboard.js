// Given students data
const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];

// 1. filter() → students who passed (marks ≥ 40)
let passedStudents = students.filter(student => student.marks >= 40);
console.log("Passed Students:", passedStudents);

// 2. map() → add grade field
let studentsWithGrade = students.map(student => {
  let grade;

  if (student.marks >= 90) {
    grade = "A";
  } else if (student.marks >= 75) {
    grade = "B";
  } else if (student.marks >= 60) {
    grade = "C";
  } else {
    grade = "D";
  }

  return {
    ...student,   // copy existing properties
    grade: grade  // add grade
  };
});
console.log("Students with Grades:", studentsWithGrade);

// 3. reduce() → calculate average marks
let totalMarks = students.reduce((acc, student) => acc + student.marks, 0);
let averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);

// 4. find() → student who scored 92
let student92 = students.find(student => student.marks === 92);
console.log("Student with 92 marks:", student92);

// 5. findIndex() → index of student "Kiran"
let kiranIndex = students.findIndex(student => student.name === "Kiran");
console.log("Index of Kiran:", kiranIndex);
