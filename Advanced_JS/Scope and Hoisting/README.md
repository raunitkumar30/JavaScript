# Scope and Hoisting

## 4. Scope

Scope determines where a variable can be accessed.

### A. Global scope

```javascript
const name = "Raunit";

function display() {
    console.log(name);
}

display();
```

**Output:**

```text
Raunit
```

### B. Function scope

```javascript
function display() {
    var age = 21;
}

display();
console.log(age); // ReferenceError
```

### C. Block scope

```javascript
if (true) {
    let x = 10;
    const y = 20;
    var z = 30;
}

console.log(z); // 30
console.log(x); // ReferenceError
```

| Property | `var` | `let` | `const` |
| --- | --- | --- | --- |
| Function scoped | Yes | Yes, within its containing blocks | Yes, within its containing blocks |
| Block scoped | No | Yes | Yes |
| Reassignment | Yes | Yes | No |
| Same-scope redeclaration | Generally allowed | No | No |
| Accessible before declaration | `undefined` | `ReferenceError` | `ReferenceError` |

---

## 5. Lexical Scope and Scope Chain

Lexical scope means that variable accessibility is determined by where functions are written in the source code.

```javascript
let a = 10;

function outer() {
    let b = 20;

    function inner() {
        let c = 30;
        console.log(a + b + c);
    }

    inner();
}

outer();
```

**Output:**

```text
60
```

When JavaScript searches for `a` inside `inner()`, it checks the enclosing environments:

```mermaid
flowchart TD
    Inner["inner scope • c = 30"] --> Outer["outer scope • b = 20"]
    Outer --> Global["Global scope • a = 10"]
```

This lookup mechanism is called the **scope chain**. An inner function can access variables from its surrounding scopes, while an outer function cannot directly access variables declared exclusively inside its inner function.

---

## 6. Hoisting

Hoisting describes the observable behavior of declarations being processed before their corresponding statements execute.

### With `var`

```javascript
console.log(a);
var a = 10;
```

**Output:**

```text
undefined
```

### With a function declaration

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

**Output:**

```text
Hello
```

### With a function expression

```javascript
greet();

var greet = function () {
    console.log("Hello");
};
```

**Output:**

```text
TypeError
```

Here, `greet` contains `undefined` when the call happens.

---

## 7. Temporal Dead Zone — TDZ

```javascript
console.log(a);
let a = 10;
```

**Output:**

```text
ReferenceError
```

The period between entering a scope and initializing a `let`, `const`, or `class` declaration is called the **Temporal Dead Zone (TDZ)**. The variable's binding exists during this period, but accessing it produces an error ([MDN — Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)).

> **Interview question: Are `let` and `const` hoisted?**
> Their bindings are created before their declarations execute, but remain uninitialized until initialization occurs.
