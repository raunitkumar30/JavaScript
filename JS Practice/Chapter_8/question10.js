// 10. Use a variable as a key using computed properties


let myKey = "favoriteColor";

let person = {
    name: "Alice",
    age: 25,
    [myKey]: "blue" // Using computed property
};
console.log(person);