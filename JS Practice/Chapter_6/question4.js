//Create a closure counter function

function createCounter(){
    let count=0;
    return function(){
        count++;
        console.log(count);
    }
}

let c=createCounter();
console.log(c()); // Output: 1
console.log(c()); // Output: 2
console.log(c()); // Output: 3

let d=createCounter();
console.log(d());  // Output: 1
console.log(d());  // Output: 2