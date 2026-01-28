const user = {                         
//    
//Read and print the user’s name and email
//Add a new property lastLogin: "2026-01-01"
//Update role from "student" to "admin"
//Delete the isActive property
//Use Object.keys() to list all remaining fields
  id: 101,
  name: "Ravi",
  email: "ravi@gmail.com",
  role: "student",
  isActive: true
};

console.log("name",user.name)
console.log("email is",user.email)

user.lastLogin='2026-01-01'



user.role="Admin"

delete user.isActive;
console.log(user)

