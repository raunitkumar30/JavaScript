# JavaScript Internals

## 1. JavaScript Engine and Runtime

### What is a JavaScript engine?

A JavaScript engine is a program responsible for reading and executing JavaScript code. Different environments use different engines:

| Environment | Engine |
| --- | --- |
| Google Chrome | V8 |
| Node.js | V8 |
| Mozilla Firefox | SpiderMonkey |
| Safari | JavaScriptCore |

V8 is Google's JavaScript engine and is also used by Node.js ([Node.js V8 guide](https://nodejs.org/learn/getting-started/the-v8-javascript-engine)).

### What is a JavaScript runtime?

A runtime provides the environment and additional capabilities required to execute JavaScript applications.

For example, consider:

```javascript
setTimeout(() => {
    console.log("Hello");
}, 2000);
```

The timer functionality is provided by the runtime environment.

```mermaid
flowchart TD
    Code["JavaScript Code"] --> Runtime["JavaScript Runtime"]
    subgraph Runtime["JavaScript Runtime"]
        Engine["JavaScript Engine<br/>Call Stack & Memory Management"]
        Host["Host APIs<br/>Timers, Network, Browser DOM / Node.js Filesystem"]
        Loop["Event Loop<br/>Pending Tasks and Microtasks"]
    end
```

### Browser vs Node.js

| Feature | Browser | Node.js |
| --- | --- | --- |
| JavaScript execution | Yes | Yes |
| DOM | Yes | No built-in browser DOM |
| `document` | Yes | No |
| `window` | Yes | No |
| `fs` module | No | Yes |
| `process` | No standard Node process | Yes |
| Fetch API | Yes | Yes in modern versions |

> **SecureShare connection:** Your frontend and backend both use JavaScript, but the backend can access server files because Node.js provides filesystem APIs.

---

## 2. Execution Context

### Definition

An execution context represents the information JavaScript needs while executing a piece of code. It tracks things such as:

- Variables and declarations
- Function parameters
- Scope information
- The current execution position
- The relevant `this` binding

### Types commonly studied

- Global execution context
- Function execution context
- Module execution context
- Eval execution context

### Example

```javascript
var a = 10;

function square(num) {
    var result = num * num;
    return result;
}

var answer = square(a);
console.log(answer);
```

**Output:**

```text
100
```

### How JavaScript executes this code

For learning purposes, we can understand execution through two stages.

#### Stage 1 — Declaration initialization

| Identifier | Initial state |
| --- | --- |
| `a` | `undefined` |
| `square` | Function available |
| `answer` | `undefined` |

#### Stage 2 — Code execution

| Statement | Result |
| --- | --- |
| `var a = 10` | `a` becomes `10` |
| `square(a)` | New function execution context |
| `num * num` | `100` |
| `return result` | Returns `100` |
| `answer` | Stores `100` |

Remember that this two-stage explanation is a simplified mental model. `let` and `const` behave differently during initialization ([MDN — JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)).

---

## 3. Call Stack

The call stack keeps track of which functions are currently executing. It follows **LIFO** — *Last In, First Out*.

```javascript
function first() {
    console.log("First");
    second();
}

function second() {
    console.log("Second");
    third();
}

function third() {
    console.log("Third");
}

first();
```

### Execution flow

```mermaid
sequenceDiagram
    participant Global
    participant first as "first()"
    participant second as "second()"
    participant third as "third()"

    Global->>first: Call first
    first->>second: Call second
    second->>third: Call third
    third-->>second: Return
    second-->>first: Return
    first-->>Global: Return
```

**Output:**

```text
First
Second
Third
```

Every function call adds a frame to the stack. Returning removes that frame ([MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)).

### Stack overflow

```javascript
function repeat() {
    repeat();
}

repeat();
```

This eventually produces an error because recursive calls keep accumulating without returning. You have already encountered the same underlying concept while learning recursion and DFS in C++.
