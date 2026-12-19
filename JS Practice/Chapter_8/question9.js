// 9. Use optional chaining to safely access deep values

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

console.log(user.address?.location?.latitude); // Output: 40.7128
console.log(user.address?.location?.longitude); // Output: -74.0060
console.log(user.contact?.email); // Output: undefined (no error thrown)    