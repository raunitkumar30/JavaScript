// Write a function isEmpty(value) that checks if a given value is null , undefined , or "" .

function isEmpty(val){
    return val === null || val === undefined || val === "";
}

console.log(isEmpty(3));
console.log(isEmpty(null));
console.log(isEmpty(undefined));
console.log(isEmpty(""));