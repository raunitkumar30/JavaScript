// 8. Create a deep copy of an object with nested structure

let originalObject = {
    name: "Alice",
    age: 25,
    address: {
        street: "123 Main St",
        city: "New York",
        location: {
            latitude: 40.7128,
            longitude: -74.0060
        }
    }
};

let deepCopiedObject = JSON.parse(JSON.stringify(originalObject));
console.log(deepCopiedObject); 
// Output: { name: "Alice", age: 25, address: { street: "123 Main St", city: "New York", location: { latitude: 40.7128, longitude: -74.0060 } } }