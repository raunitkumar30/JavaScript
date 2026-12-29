# MODULE 6 — Async/Await and Error Handling

## 25. Async/Await

### `async`

An `async` function always returns a `Promise`.

```javascript
async function getNumber() {
    return 10;
}

getNumber().then(console.log);
```

**Output:** `10`

### `await`

`await` pauses the surrounding `async` function until the awaited result becomes available or an error occurs.

```javascript
async function display() {
    const result = await Promise.resolve(100);
    console.log(result);
}

display();
```

It does not block the entire JavaScript runtime ([MDN — Async functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)).

### Sequential vs concurrent operations

**Sequential:**

```javascript
const songs = await fetchSongs();
const artists = await fetchArtists();
```

**Concurrent:**

```javascript
const [songs, artists] = await Promise.all([
    fetchSongs(),
    fetchArtists()
]);
```

Suppose `songs` takes 2 seconds and `artists` takes 3 seconds:

| Approach | Approximate time |
| --- | --- |
| Sequential | 5 seconds |
| Concurrent | 3 seconds |

Use concurrent execution when the operations are independent.

---

## 26. Error Handling

### `try`, `catch`, `finally`

```javascript
try {
    const data = JSON.parse("invalid");
    console.log(data);
} catch (error) {
    console.log(error.name);
} finally {
    console.log("Finished");
}
```

**Output:**

```text
SyntaxError
Finished
```

| Keyword | Purpose |
| --- | --- |
| `try` | Execute potentially failing code |
| `catch` | Handle an error |
| `finally` | Perform cleanup after execution |
| `throw` | Raise an error |

### Throwing custom errors

```javascript
function checkAge(age) {
    if (age < 18) {
        throw new Error("Invalid age");
    }
    return true;
}
```

### Error propagation

An error that is not handled locally travels to the calling code.

```javascript
async function getUser() {
    throw new Error("User not found");
}

async function main() {
    try {
        await getUser();
    } catch (error) {
        console.log(error.message);
    }
}

main();
```

**Output:** `User not found`

### SecureShare practical example

```javascript
const fs = require("node:fs/promises");

async function deleteFile(filePath) {
    try {
        await fs.unlink(filePath);
        return "Deleted";
    } catch (error) {
        if (error.code === "ENOENT") {
            return "Already absent";
        }
        throw error;
    }
}
```

Here:
- `unlink()` returns a `Promise`.
- `await` waits for completion.
- A rejection transfers control to `catch`.
- `ENOENT` indicates a missing file or path component.
- Unexpected errors are passed to the caller.

This is the JavaScript foundation behind one of your original five backend concepts ([Node.js `fs` docs](https://nodejs.org/api/fs.html)).
