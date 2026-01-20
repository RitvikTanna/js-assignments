// Given shopping cart array
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];

// 1. Use filter() to get only in-stock products
let result1 = cart.filter(item => item.inStock === true);
console.log("In-stock products:", result1);

// 2. Use map() to create a new array with { name, totalPrice }
let result2 = cart.map(item => ({
  name: item.name,
  totalPrice: item.price * item.quantity
}));
console.log("Name and Total Price:", result2);

// 3. Use reduce() to calculate grand total cart value
let grandTotal = cart.reduce(
  (acc, item) => acc + (item.price * item.quantity),
  0
);
console.log("Grand Total Cart Value:", grandTotal);

// 4. Use find() to get details of "Mouse"
let mouseDetails = cart.find(item => item.name === "Mouse");
console.log("Mouse Details:", mouseDetails);

// 5. Use findIndex() to find the position of "Keyboard"
let keyboardIndex = cart.findIndex(item => item.name === "Keyboard");
console.log("Keyboard Position:", keyboardIndex);
