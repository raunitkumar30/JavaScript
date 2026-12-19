// 7. Copy an object using spread operator


let originalObject = {
    name: "Alice",
    age: 25,
    city: "New York"
};

let copiedObject = { ...originalObject };
console.log(copiedObject); 
// Output: { name: "Alice", age: 25, city: "New York" }