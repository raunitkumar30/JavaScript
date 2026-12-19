//Create a pure function to add tax

function addTax(price, taxRate) {
    return price + (price * taxRate);
}

let result = addTax(100, 0.1); // Output: 110
console.log(result);