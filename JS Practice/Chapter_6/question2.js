//Create a greet function with default name

function greet(name = "Raunit"){
    console.log(`Hello ${name}`);
}

greet(); // Output: Hello Raunit
greet("John"); // Output: Hello John