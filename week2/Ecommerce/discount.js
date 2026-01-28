// discount.js
// Handles coupons and discount calculations

// Available coupons
const coupons = {
  WELCOME10: { type: 'percentage', value: 10, minAmount: 1000 },
  FLAT500: { type: 'flat', value: 500, minAmount: 5000 },
  ELECTRONICS20: {
    type: 'percentage',
    value: 20,
    minAmount: 10000,
    category: 'electronics'
  }
};

// Validate coupon
export function validateCoupon(code, total, cartItems) {
  const coupon = coupons[code];

  if (!coupon) {
    return { valid: false, message: "Invalid coupon" };
  }

  if (total < coupon.minAmount) {
    return { valid: false, message: "Minimum amount not met" };
  }

  // Check category restriction
  if (coupon.category) {
    const categoryMatch = cartItems.some(
      item => item.category === coupon.category
    );
    if (!categoryMatch) {
      return { valid: false, message: "Coupon not applicable" };
    }
  }

  return { valid: true, message: "Coupon valid" };
}

// Calculate discount amount
export function calculateDiscount(code, total) {
  const coupon = coupons[code];

  return coupon.type === "percentage"
    ? (coupon.value / 100) * total
    : coupon.value;
}

// Apply coupon discount
export function applyDiscount(total, code, cartItems) {
  const validation = validateCoupon(code, total, cartItems);

  if (!validation.valid) {
    return {
      originalTotal: total,
      discount: 0,
      finalTotal: total,
      message: validation.message
    };
  }

  const discount = calculateDiscount(code, total);

  return {
    originalTotal: total,
    discount,
    finalTotal: total - discount,
    message: "Discount applied successfully"
  };
}
