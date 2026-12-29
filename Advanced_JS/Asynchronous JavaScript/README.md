# MODULE 5 — Asynchronous JavaScript

> Spend the most time on this module and the next two.

## 19. Synchronous vs Asynchronous JavaScript

### Synchronous execution

```javascript
console.log("A");
console.log("B");
console.log("C");
```

**Output:**

```text
A
B
C
```

### Asynchronous execution

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 1000);

console.log("C");
```

**Output:**

```text
A
C
B
```

JavaScript continues executing the remaining synchronous code while the runtime handles the timer.

### Why this matters in backend development

Consider these operations:
- Connecting to MongoDB
- Reading a file
- Uploading an image
- Calling another API
- Downloading a document

Asynchronous APIs allow Node.js to continue handling other work while waiting for these operations.

---

## 20. Callback Hell

Callback hell occurs when dependent asynchronous operations are deeply nested.

```javascript
getUser(userId, user => {
    getFiles(user.id, files => {
        getDetails(files[0], details => {
            console.log(details);
        });
    });
});
```

Problems include:
- Increasing indentation
- Difficult error handling
- Reduced readability
- Difficult maintenance

Promises provide a structured way to represent asynchronous results and their dependencies.

---

## 21. Promises

A `Promise` is an object representing the eventual outcome of an asynchronous operation.

### Promise states

```mermaid
flowchart LR
    Pending["Pending"] -->|Successful completion| Fulfilled["Fulfilled"]
    Pending -->|Failure| Rejected["Rejected"]
    Fulfilled -->|"then handler"| Finally["finally"]
    Rejected -->|"catch handler"| Finally
```

| State | Meaning |
| --- | --- |
| Pending | Outcome unavailable |
| Fulfilled | Operation succeeded |
| Rejected | Operation failed |

Fulfilled and rejected promises are collectively called **settled promises** ([MDN — Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)).

### Creating a Promise

```javascript
const upload = new Promise((resolve, reject) => {
    const success = true;

    setTimeout(() => {
        if (success) {
            resolve("File uploaded");
        } else {
            reject(new Error("Upload failed"));
        }
    }, 1000);
});
```

### Consuming a Promise

```javascript
upload
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Operation completed");
    });
```

**Output:**

```text
File uploaded
Operation completed
```

### Important point

The function passed to `new Promise()` executes **synchronously**.

```javascript
console.log("A");

new Promise(resolve => {
    console.log("B");
    resolve();
}).then(() => {
    console.log("C");
});

console.log("D");
```

**Output:**

```text
A
B
D
C
```

---

## 22. Promise Chaining

Every `.then()` returns a new `Promise`, allowing operations to be connected.

```javascript
Promise.resolve(10)
    .then(num => num * 2)
    .then(num => num + 5)
    .then(result => console.log(result));
```

**Output:** `25`

### Common mistake — Missing `return`

```javascript
Promise.resolve(10)
    .then(num => { num * 2; })
    .then(result => console.log(result));
```

**Output:** `undefined`

Correct version:

```javascript
.then(num => { return num * 2; })
```

Returning promises is particularly important because it allows subsequent handlers to wait for dependent asynchronous operations ([MDN — Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)).

---

## 23. Promise Methods

| Method | Waits for | Failure behavior |
| --- | --- | --- |
| `Promise.all()` | All to fulfill | Rejects on first rejection |
| `Promise.allSettled()` | All to settle | Provides each outcome |
| `Promise.race()` | First settlement | Depends on first settlement |
| `Promise.any()` | First fulfillment | Rejects if all reject |

### `Promise.all()`

```javascript
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);

Promise.all([p1, p2]).then(console.log);
```

**Output:** `[10, 20]`

**RuVibe example:**

```javascript
const [songs, artists, albums] = await Promise.all([
    fetchSongs(),
    fetchArtists(),
    fetchAlbums()
]);
```

Independent operations can proceed concurrently.

### `Promise.allSettled()`

```javascript
const results = await Promise.allSettled([
    Promise.resolve("Songs loaded"),
    Promise.reject("Artists failed")
]);

console.log(results);
```

**Output:**

```javascript
[
    { status: "fulfilled", value: "Songs loaded" },
    { status: "rejected", reason: "Artists failed" }
]
```

This is particularly useful in RuVibe when you want the songs section to remain available even if the artists section fails.

> **Important:** `Promise.all()` rejecting does not automatically cancel the other operations.

---

## 24. Promisification

Promisification converts a callback-based API into a promise-based API.

### Callback approach

```javascript
const fs = require("node:fs");

fs.readFile("hello.txt", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(data);
});
```

### Using `promisify()`

```javascript
const fs = require("node:fs");
const { promisify } = require("node:util");
const readFile = promisify(fs.readFile);

readFile("hello.txt", "utf8")
    .then(console.log)
    .catch(console.error);
```

Node's `promisify()` supports conventional error-first callback functions ([Node.js `util` docs](https://nodejs.org/api/util.html)). For modern filesystem operations, you can directly use `node:fs/promises`.
