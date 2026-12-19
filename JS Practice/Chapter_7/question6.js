//6. Write a function to reverse an array

let arr=[1, 2, 3, 4, 5];

function reverseArray(array) {
    let reversedArray = [];
    for (let i = array.length - 1; i >= 0; i--) {
        reversedArray.push(array[i]);
    }
    return reversedArray;
}
console.log(reverseArray(arr)); // Output: [5, 4, 3, 2, 1]