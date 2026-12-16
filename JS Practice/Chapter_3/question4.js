// Build a calculator:
// Using switch + arithmetic operators

function calc(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            return b === 0 ? "Cannot divide by zero" : a / b;

        case "%":
            return a % b;

        case "**":
            return a ** b;

        default:
            return "Invalid Operator";
    }
}

console.log(calc(10, 5, "+"))