//Write a function that returns another function

function outerFunction() {
    return function innerFunction() {
        console.log("Hello from the inner function!");
    };
}

const innerFunc = outerFunction();
innerFunc(); // Output: Hello from the inner function!  