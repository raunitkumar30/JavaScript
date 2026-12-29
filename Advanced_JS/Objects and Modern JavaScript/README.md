# MODULE 3 — Objects and Modern JavaScript

## 8. Primitive Values and Object References

### Primitive example

```javascript
let a = 10;
let b = a;
b = 50;

console.log(a); // 10
console.log(b); // 50
```

### Object example

```javascript
const user1 = { name: "Raunit" };
const user2 = user1;
user2.name = "Rahul";

console.log(user1.name); // Rahul
```

Both variables refer to the same object:

```mermaid
flowchart LR
    user1["user1"] --> Obj["Object • name = Rahul"]
    user2["user2"] --> Obj
```

### Important conceptual correction

JavaScript passes arguments **by value**. When you pass an object, the copied value allows access to the same object.

```javascript
function update(user) {
    user.name = "Updated";
}

const person = { name: "Raunit" };
update(person);
console.log(person.name); // Updated
```

Reassigning the parameter itself behaves differently:

```javascript
function update(user) {
    user = { name: "Updated" };
}

const person = { name: "Raunit" };
update(person);
console.log(person.name); // Raunit
```

---

## 9. Shallow Copy vs Deep Copy

### Shallow copy

```javascript
const original = { name: "Raunit", address: { city: "Delhi" } };
const copy = { ...original };
copy.address.city = "Noida";

console.log(original.address.city);
```

**Output:** `Noida`

The outer object is copied, but the nested object remains shared.

### Deep copy

```javascript
const original = { address: { city: "Delhi" } };
const copy = structuredClone(original);
copy.address.city = "Noida";

console.log(original.address.city);
```

**Output:** `Delhi`

`structuredClone()` creates independent copies of supported data types. Functions and certain other values cannot be cloned this way ([MDN — Shallow copy](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy)).

> **RuVibe application:** Modifying a nested playlist object without properly copying it can unintentionally change existing application state.

---

## 10. The `this` Keyword

`this` represents the value associated with the current function invocation.

### Object method

```javascript
const user = {
    name: "Raunit",
    greet() {
        console.log(this.name);
    }
};

user.greet();
```

**Output:** `Raunit`

### Arrow functions

Arrow functions inherit `this` from their surrounding lexical environment.

```javascript
const user = {
    name: "Raunit",
    greet() {
        const display = () => {
            console.log(this.name);
        };
        display();
    }
};

user.greet();
```

**Output:** `Raunit`

### `call()`, `apply()`, and `bind()`

```javascript
function introduce(city) {
    console.log(this.name, city);
}

const user = { name: "Raunit" };

introduce.call(user, "Noida");
introduce.apply(user, ["Noida"]);

const result = introduce.bind(user, "Noida");
result();
```

| Method | Behavior |
| --- | --- |
| `call()` | Immediately invokes with separate arguments |
| `apply()` | Immediately invokes with array-like arguments |
| `bind()` | Returns a new bound function |

Reference: [MDN — Understanding `this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)

---

## 11. Modern JavaScript Syntax

These features appear frequently in MERN applications.

### Destructuring

```javascript
const user = { name: "Raunit", age: 21 };
const { name, age } = user;
```

Backend example:

```javascript
const { email, password } = req.body;
```

### Spread operator

Expands values or object properties:

```javascript
const arr = [1, 2, 3];
const updated = [...arr, 4];
console.log(updated); // [1, 2, 3, 4]
```

### Rest parameters

Collect multiple arguments into an array:

```javascript
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3)); // 6
```

### Optional chaining

```javascript
const user = {};
console.log(user.address?.city);
```

**Output:** `undefined`

### Nullish coalescing

```javascript
const volume = 0;
console.log(volume || 50); // 50
console.log(volume ?? 50); // 0
```

`??` uses the fallback only when the value is `null` or `undefined` ([MDN — Nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)).

> **RuVibe application:** A user's volume setting of zero should remain zero after refreshing the application.
