# MODULE 4 — Advanced Functions

## 12. First-Class Functions

JavaScript treats functions as values. You can:

- Store functions in variables
- Pass functions as arguments
- Return functions from other functions
- Store functions inside objects and arrays

```javascript
function greet() {
    return "Hello";
}

const anotherFunction = greet;
console.log(anotherFunction()); // Hello
```

Understand the difference:

```javascript
greet;   // Function reference
greet(); // Function execution
```

---

## 13. Callback Functions

A callback is a function passed into another function, which invokes it during its operation.

```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(a, b) {
    return a + b;
}

console.log(calculate(10, 20, add));
```

**Output:** `30`

### Asynchronous callback

```javascript
setTimeout(() => {
    console.log("Completed");
}, 1000);
```

Callbacks can be synchronous or asynchronous ([MDN — Callback function](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function)).

---

## 14. Higher-Order Functions

A higher-order function accepts a function as an argument, returns a function, or does both.

```javascript
const numbers = [1, 2, 3, 4];
const result = numbers.map(num => num * 2);
console.log(result);
```

**Output:** `[2, 4, 6, 8]`

| Method | Purpose |
| --- | --- |
| `map()` | Transform elements |
| `filter()` | Select matching elements |
| `reduce()` | Accumulate a result |
| `find()` | Find the first matching element |
| `some()` | Check whether any element matches |
| `every()` | Check whether all elements match |

### SecureShare example

```javascript
const files = [
    { name: "a.pdf", size: 200 },
    { name: "b.pdf", size: 600 }
];

const totalSize = files.reduce(
    (total, file) => total + file.size,
    0
);

console.log(totalSize); // 800
```

---

## 15. Closures

A closure allows a function to retain access to variables from its surrounding lexical environment, even after the outer function has finished executing ([MDN — Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)).

```javascript
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

### Dry run

| Operation | Value of `count` |
| --- | --- |
| `createCounter()` | `0` |
| First call | `1` |
| Second call | `2` |
| Third call | `3` |

The returned function retains access to `count`.

### Independent closures

```javascript
const a = createCounter();
const b = createCounter();

console.log(a()); // 1
console.log(a()); // 2
console.log(b()); // 1
```

### Practical applications

- Maintaining private state
- Debouncing
- Throttling
- Middleware configuration
- Function factories

---

## 16. Currying

Currying transforms a function that accepts multiple arguments into a sequence of functions that each accept one argument.

```javascript
function add(a) {
    return function (b) {
        return a + b;
    };
}

console.log(add(5)(10)); // 15
```

Arrow function version:

```javascript
const add = a => b => a + b;
```

### SecureShare example

```javascript
const validateSize = limit => size => size <= limit;
const check5MB = validateSize(5 * 1024 * 1024);

console.log(check5MB(2000000)); // true
```

You configure the maximum size once and reuse the resulting function.

---

## 17. Function Composition

Composition means combining functions so that the output of one becomes the input of another.

```javascript
const trim = str => str.trim();
const lowercase = str => str.toLowerCase();
const format = str => lowercase(trim(str));

console.log(format(" HELLO "));
```

**Output:** `hello`

This is useful for formatting search queries and transforming application data.

---

## 18. IIFE

**IIFE** stands for *Immediately Invoked Function Expression*.

```javascript
(function () {
    console.log("Executed immediately");
})();
```

It executes immediately after being defined.

An asynchronous IIFE is useful when you need to perform asynchronous initialization in a context without top-level `await`:

```javascript
(async () => {
    const result = await Promise.resolve(100);
    console.log(result);
})();
```
