// cart.js
// Handles cart-related logic

import { getProductById, checkStock } from './product.js';

// Stores cart items
let cartItems = [];

// Add product to cart
export function addToCart(productId, quantity) {
  const product = getProductById(productId);

  // Validate product
  if (!product) return "Product not found";

  // Validate stock
  if (!checkStock(productId, quantity)) {
    return "Insufficient stock";
  }

  // Check if item already exists in cart
  const existingItem = cartItems.find(item => item.productId === productId);

  if (existingItem) {
    // Update quantity if already exists
    existingItem.quantity += quantity;
  } else {
    // Add new product to cart
    cartItems.push({ productId, quantity });
  }

  return "Item added to cart";
}

// Remove product from cart
export function removeFromCart(productId) {
  cartItems = cartItems.filter(item => item.productId !== productId);
  return "Item removed from cart";
}

// Update quantity of an item
export function updateQuantity(productId, newQuantity) {
  if (!checkStock(productId, newQuantity)) {
    return "Insufficient stock";
  }

  cartItems = cartItems.map(item =>
    item.productId === productId
      ? { ...item, quantity: newQuantity }
      : item
  );

  return "Quantity updated";
}

// Get cart items with full product details
export function getCartItems() {
  return cartItems.map(item => {
    const product = getProductById(item.productId);
    return {
      ...product,
      quantity: item.quantity,
      total: product.price * item.quantity
    };
  });
}

// Calculate total cart value
export function getCartTotal() {
  return getCartItems().reduce((sum, item) => sum + item.total, 0);
}

// Clear cart after successful payment
export function clearCart() {
  cartItems = [];
}
