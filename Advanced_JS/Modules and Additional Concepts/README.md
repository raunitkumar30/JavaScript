# MODULE 10 — Modules and Additional Concepts

## 33. CommonJS vs ES Modules

Modules divide your application into separate reusable files.

### CommonJS

`math.cjs`

```javascript
function add(a, b) {
    return a + b;
}

module.exports = { add };
```

`app.cjs`

```javascript
const { add } = require("./math.cjs");
console.log(add(5, 3)); // 8
```

### ES Modules

`math.mjs`

```javascript
export function add(a, b) {
    return a + b;
}
```

`app.mjs`

```javascript
import { add } from "./math.mjs";
console.log(add(5, 3)); // 8
```

| CommonJS | ES Modules |
| --- | --- |
| `require()` | `import` |
| `module.exports` | `export` |
| `.cjs` | `.mjs` |
| Traditional Node.js module system | Standard JavaScript module system |

Node.js supports both systems. The `"type"` field in `package.json` can establish how `.js` files are interpreted ([Node.js Modules docs](https://nodejs.org/api/modules.html)).

---

## 34. Generator Functions

A generator function can pause execution and resume later.

```javascript
function* generate() {
    yield 1;
    yield 2;
    yield 3;
}

const generator = generate();
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

**Output:**

```javascript
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }
```

Generators are useful for lazy iteration and processing sequences incrementally. This is a lower-priority topic for your immediate backend goals.

---

## Phase 2 — Study Schedule

Give yourself seven days to understand and practise these concepts alongside DSA preparation:

| Day | Topics | Exercises from practice file |
| --- | --- | --- |
| 1 | Execution context, call stack, scope, hoisting, TDZ | 04 |
| 2 | Objects, copying, `this`, modern syntax | 01–03 |
| 3 | Closures and advanced functions | 05–06 |
| 4 | Promises, chaining, promise methods | 07, 09 |
| 5 | Async/await, event loop, error handling | 08, 11–12 |
| 6 | Fetch, JSON, regex | 10, 13 |
| 7 | Debouncing, throttling, modules, generators | 14–16 |

## How This Connects to Your Backend Goals

| Original concept | Prerequisites from Phase 2 |
| --- | --- |
| Helmet | Functions, objects, modules, and middleware foundations |
| Express-rate-limit | Closures, configuration objects, timing concepts |
| CORS | Callbacks, arrays, objects, Fetch API |
| MongoDB regex escaping | Regex, strings, `replace()`, validation |
| `fs.promises` and `ENOENT` | Promises, async/await, error propagation |
| `process.exit(1)` | Error handling and Node.js process fundamentals |

You will still need Node.js, HTTP, and Express fundamentals in the following phases.

> **Advice:** Don't try to finish all 34 topics in one sitting. Start with Module 1 and Module 2 today. Write the examples yourself, predict their outputs before execution, and explain each concept aloud in your own words. This will simultaneously improve your JavaScript understanding and interview communication skills.
