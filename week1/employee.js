// Given employees data
const employees = [
  { id: 201, name: "Amit", salary: 45000, department: "IT" },
  { id: 202, name: "Neha", salary: 60000, department: "HR" },
  { id: 203, name: "Rahul", salary: 75000, department: "IT" },
  { id: 204, name: "Pooja", salary: 30000, department: "Sales" }
];

// 1. filter() → employees from IT department
let itEmployees = employees.filter(emp => emp.department === "IT");
console.log("IT Department Employees:", itEmployees);

// 2. map() → add netSalary (salary + 10% bonus)
let employeesWithNetSalary = employees.map(emp => ({
  ...emp,                                // copy existing properties
  netSalary: emp.salary + emp.salary * 0.10
}));
console.log("Employees with Net Salary:", employeesWithNetSalary);

// 3. reduce() → calculate total salary payout
let totalSalaryPayout = employees.reduce(
  (acc, emp) => acc + emp.salary,
  0
);
console.log("Total Salary Payout:", totalSalaryPayout);

// 4. find() → employee with salary 30000
let employee30000 = employees.find(emp => emp.salary === 30000);
console.log("Employee with salary 30000:", employee30000);

// 5. findIndex() → index of employee "Neha"
let nehaIndex = employees.findIndex(emp => emp.name === "Neha");
console.log("Index of Neha:", nehaIndex);
