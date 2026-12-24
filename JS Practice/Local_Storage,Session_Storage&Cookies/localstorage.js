//localStorage
// store kaise kare ---setItem()
// data fetch kaise kare ---getItem()
// remove kaise kare  ---removeItem()
// update kaise kare  ---

// localStorage

// 1. Store kaise kare --- setItem()
localStorage.setItem("name", "Raunit");
localStorage.setItem("age", "21");

// 2. Data fetch kaise kare --- getItem()
let name = localStorage.getItem("name");
console.log(name); // Raunit

// 3. Update kaise kare --- setItem() with same key
localStorage.setItem("name", "Rahul");
console.log(localStorage.getItem("name")); // Rahul

// 4. Remove kaise kare --- removeItem()
localStorage.removeItem("name");

// 5. Sara data delete kaise kare --- clear()
localStorage.clear();

// 6. Total stored items kaise check kare --- length
console.log(localStorage.length);

// 7. Index se key kaise fetch kare --- key()
console.log(localStorage.key(0));

// 8. Object store kaise kare --- JSON.stringify()
let user = {
    name: "Raunit",
    age: 21
};

localStorage.setItem("user", JSON.stringify(user));

// 9. Object fetch kaise kare --- JSON.parse()
let data = JSON.parse(localStorage.getItem("user"));
console.log(data);

// 10. Object update kaise kare
data.age = 22;
localStorage.setItem("user", JSON.stringify(data));

// 11. Array store kaise kare
let fruits = ["Apple", "Mango", "Banana"];
localStorage.setItem("fruits", JSON.stringify(fruits));

// 12. Array fetch kaise kare
let arr = JSON.parse(localStorage.getItem("fruits"));
console.log(arr);

// 13. Array update kaise kare
arr.push("Orange");
localStorage.setItem("fruits", JSON.stringify(arr));

// 14. Check kare key exist karti hai ya nahi
if (localStorage.getItem("user") !== null) {
    console.log("Data exists");
}