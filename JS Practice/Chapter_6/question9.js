//Write a discount calculator (HOF style)

// Higher-Order Function: returns a new function
function createDiscountCalculator(discountPercent) {
  return function (price) {
    return price - (price * discountPercent) / 100;
  };
}

// Create reusable discount functions
const tenPercentOff = createDiscountCalculator(10);
const fiftyPercentOff = createDiscountCalculator(50);

tenPercentOff(200);   // 180
fiftyPercentOff(200); // 100