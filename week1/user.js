
const user = {
  id: 101,
  name: "Ravi",
  email: "ravi@gmail.com",
  role: "student",
  isActive: true
};

// 1. Read and print the user's name and email
console.log("Name:", user.name);      // Access and print name
console.log("Email:", user.email);    // Access and print email

// 2. Add a new property 'lastLogin'
user.lastLogin = "2026-01-01";         // Adding new key-value pair

// 3. Update role from "student" to "admin"
user.role = "admin";                  // Updating existing property

// 4. Delete the 'isActive' property
delete user.isActive;                 // Removing a property from the object

// 5. List all remaining fields using Object.keys()
const keys = Object.keys(user);       // Get all keys of the object
console.log("Remaining fields:", keys);

// Print final user object
console.log("Updated user object:", user);
