// payment.js
// Handles payment and order creation

import { reduceStock } from './product.js';
import { getCartItems, getCartTotal, clearCart } from './cart.js';
import { applyDiscount } from './discount.js';

// Validate payment method
export function validatePaymentMethod(method) {
  return ["card", "upi", "cod"].includes(method);
}

// Process payment
export function processPayment(paymentMethod, couponCode = null) {
  if (!validatePaymentMethod(paymentMethod)) {
    return { status: "failed", message: "Invalid payment method" };
  }

  const items = getCartItems();
  const subtotal = getCartTotal();

  // Apply coupon if provided
  const discountResult = couponCode
    ? applyDiscount(subtotal, couponCode, items)
    : { discount: 0, finalTotal: subtotal };

  // Reduce stock for each item
  items.forEach(item => {
    reduceStock(item.id, item.quantity);
  });

  // Clear cart after successful payment
  clearCart();

  return {
    orderId: generateOrderId(),
    items,
    subtotal,
    discount: discountResult.discount,
    total: discountResult.finalTotal,
    paymentMethod,
    status: "success",
    message: "Payment successful"
  };
}

// Generate unique order ID
function generateOrderId() {
  return "ORD" + Date.now();
}
