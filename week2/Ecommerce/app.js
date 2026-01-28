// app.js
// Entry point of the E-Commerce system

import { getAllProducts, searchProducts } from './product.js';
import {
  addToCart,
  getCartItems,
  getCartTotal,
  updateQuantity,
  removeFromCart
} from './cart.js';
import { processPayment } from './payment.js';

console.log("=== E-Commerce Store ===\n");

// Display products
console.log("All Products:");
console.log(getAllProducts());

// Search functionality
console.log("\nSearch 'phone':");
console.log(searchProducts("phone"));

// Add products to cart
console.log("\nAdding to Cart:");
console.log(addToCart(1, 2));
console.log(addToCart(3, 3));
console.log(addToCart(1, 1));

// View cart
console.log("\nCart:");
console.log(getCartItems());
console.log("Total:", getCartTotal());

// Update & remove items
console.log(updateQuantity(1, 2));
console.log(removeFromCart(3));

// Final cart
console.log("\nUpdated Cart:");
console.log(getCartItems());
console.log("Total:", getCartTotal());

// Checkout
console.log("\nCheckout:");
console.log(processPayment("upi", "WELCOME10"));
