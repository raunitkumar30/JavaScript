//Use a function to log even numbers in array

function logEven(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            console.log(arr[i]);
        }
    }
}

logEven([1, 2, 3, 4, 5, 6]); // Output: 2, 4, 6