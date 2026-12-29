# MODULE 9 — Practical JavaScript

## 30. Regular Expressions

A regular expression represents a pattern used to match text.

```javascript
const pattern = /hello/i;
console.log(pattern.test("HELLO")); // true
```

### Important symbols

| Symbol | Meaning |
| --- | --- |
| `.` | Any character except line terminators by default |
| `*` | Zero or more repetitions |
| `+` | One or more repetitions |
| `?` | Zero or one repetition of the preceding item |
| `^` | Start of input |
| `$` | End of input |
| `\d` | Digit |
| `\w` | Word character |
| `[abc]` | Character from the supplied set |
| `\` | Escape character |
| `g` | Global matching flag |
| `i` | Case-insensitive flag |

### SecureShare example

Suppose a user searches for a file named `a.b`:

```javascript
const pattern = /a.b/;
console.log(pattern.test("axb")); // true
```

Why? Because `.` has a special regex meaning.

```javascript
const pattern = /a\.b/;
console.log(pattern.test("axb")); // false
console.log(pattern.test("a.b")); // true
```

### Regex escaping

```javascript
function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
```

| Part | Purpose |
| --- | --- |
| `/.../` | Regex literal |
| `[...]` | Character set |
| `g` | Replace every match |
| `\\` | Insert a literal backslash |
| `$&` | Insert the matched character |

```javascript
console.log(escapeRegex("C++.pdf"));
// Output: C\+\+\.pdf
```

Modern JavaScript environments also provide `RegExp.escape()` for safely embedding literal text into JavaScript regex patterns ([MDN — `RegExp.escape()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape)).

### MongoDB application

```javascript
const query = req.query.search;

if (typeof query !== "string" || !query.trim() || query.length > 100) {
    return res.status(400).json({ message: "Invalid search" });
}

const files = await File.find({
    owner: req.user._id,
    originalName: {
        $regex: escapeRegex(query.trim()),
        $options: "i"
    }
}).limit(20);
```

Here, escaping handles literal search text, input validation limits inappropriate input, and the owner filter restricts results to the authenticated user's files ([MongoDB — `$regex` documentation](https://www.mongodb.com/docs/manual/reference/operator/query/regex/)).

---

## 31. Debouncing

Debouncing delays function execution until repeated calls have stopped for a specified duration.

**RuVibe example:** A user types `Arijit`. Without debouncing, every keystroke could trigger a separate API request.

```javascript
function debounce(fn, delay) {
    let timer;

    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}
```

Usage:

```javascript
const search = debounce(query => {
    console.log("Searching", query);
}, 500);

search("A");
search("Ar");
search("Ari");
search("Arijit");
```

Assuming these calls happen immediately, the output after 500 milliseconds is:

```text
Searching Arijit
```

Notice how `timer` is preserved using a closure.

---

## 32. Throttling

Throttling restricts how frequently a function can run during continuous activity.

```javascript
function throttle(fn, delay) {
    let lastTime = -Infinity;

    return (...args) => {
        const now = Date.now();
        if (now - lastTime >= delay) {
            lastTime = now;
            fn(...args);
        }
    };
}
```

### Debouncing vs Throttling

| Feature | Debouncing | Throttling |
| --- | --- | --- |
| Execution | After a pause | At controlled intervals |
| Search suggestions | Suitable | Less common |
| Scroll events | Sometimes useful | Suitable |
| Upload progress | Less suitable | Suitable |
| RuVibe usage | Search input | Player progress updates |
| SecureShare usage | Filename search | Upload progress |

Both are useful for controlling repeated function calls. Server-side rate limiting remains a separate backend responsibility ([MDN — Debounce](https://developer.mozilla.org/en-US/docs/Glossary/Debounce)).
