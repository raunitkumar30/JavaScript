// Create a const object and add a new key to it — does it work?
const obj = {
    name: "Raunit"
};

obj.class = "41";

obj.class = "41";       // Allowed: Adding a property
obj.name = "Kumar";     // Allowed: Updating a property
delete obj.class;       // Allowed: Deleting a property

obj = { name: "Raj" };  // Error: Assignment to constant variable

console.log(obj);