// 3. Write a nested object (user with address and location)

let user = {
    name: "John Doe",
    age: 30,
    address: {
        street: "123 Main St",
        city: "New York",
        location: {
            latitude: 40.7128,
            longitude: -74.0060
        }
    }
};

console.log(user.name); // Output: John Doe
console.log(user.address.street); // Output: 123 Main St
console.log(user.address.location.latitude); // Output: 40.7128
console.log(user.address.location.longitude); // Output: -74.0060
