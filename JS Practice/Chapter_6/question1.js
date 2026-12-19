//Write a BMI calculator function doing in all ways (function declaration, function expression, arrow function) and call the function with weight in kg and height in meters.
//BMI=(weight / height²)

function calculateBMI(weight, height) { //function declaration way
    if (height <= 0) {
        return "Height must be greater than zero.";
    }
    let bmi = weight / (height * height);
    console.log(`Your BMI is: ${bmi.toFixed(2)}`);
}

let bmi = function(weight, height) { //function expression way
    if (height <= 0) {
        return "Height must be greater than zero.";
    }
    let bmi = weight / (height * height);
    console.log(`Your BMI is: ${bmi.toFixed(2)}`);
}

let bmia= (weight, height) => { //arrow function way
    if (height <= 0) {
        return "Height must be greater than zero.";
    }
    let bmi = weight / (height * height);
    console.log(`Your BMI is: ${bmi.toFixed(2)}`);
}

calculateBMI(70, 1.75); // Call the function with weight in kg and height in meters

bmi(70, 1.75); // Call the function with weight in kg and height in meters

bmia(70, 1.75); // Call the function with weight in kg and height in meters