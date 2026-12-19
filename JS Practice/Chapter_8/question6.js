// 6. Convert object to array using Object.entries()

let person = {
    name: "John",
    age: 30,
    city: "New York"
};

let personArray = Object.entries(person);
console.log(personArray); 
// Output: [["name", "John"], ["age", 30], ["city", "New York"]]