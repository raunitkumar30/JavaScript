# Functional programming and composition

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q015 · What is the currying function](#q015)
- [Q016 · What is a pure function](#q016)
- [Q017 · What are the benefits of pure functions](#q017)
- [Q355 · What is a thunk function](#q355)
- [Q356 · What are asynchronous thunks](#q356)
- [Q446 · What are the differences between pure and impure functions?](#q446)
- [Q447 · What is referential transparency?](#q447)
- [Q448 · What are the possible side-effects in javascript?](#q448)
- [Q449 · What are compose and pipe functions?](#q449)
- [Q451 · What is Function Composition?](#q451)

<a id="q015"></a>

## Q015 · What is the currying function

**Currying** is the process of transforming a function with **multiple arguments** into a sequence of **nested functions**, each accepting **only one argument** at a time.

This concept is named after mathematician **Haskell Curry**, and is commonly used in functional programming to enhance modularity and reuse.


## Before Currying (Normal n-ary Function)

```javascript
const multiArgFunction = (a, b, c) => a + b + c;

console.log(multiArgFunction(1, 2, 3)); // Output: 6
```
This is a standard function that takes three arguments at once.

## After Currying (Unary Function Chain)
```javascript
const curryUnaryFunction = (a) => (b) => (c) => a + b + c;

console.log(curryUnaryFunction(1));       // Returns: function (b) => ...
console.log(curryUnaryFunction(1)(2));    // Returns: function (c) => ...
console.log(curryUnaryFunction(1)(2)(3)); // Output: 6

```
Each function in the chain accepts one argument and returns the next function, until all arguments are provided and the final result is computed.

## Benefits of Currying
  - Improves code reusability
  → You can partially apply functions with known arguments.

  - Enhances functional composition
  → Easier to compose small, pure functions.

  - Encourages clean, modular code
  → You can split logic into smaller single-responsibility functions.

[Back to contents](#contents)

<a id="q016"></a>

## Q016 · What is a pure function

A **pure function** is a function whose output depends only on its input arguments and produces no side effects. This means that given the same inputs, a pure function will always return the same output, and it does not modify any external state or data.

Let's take an example to see the difference between pure and impure functions,

#### Example: Pure vs. Impure Functions

```javascript
// Impure Function
let numberArray = [];
const impureAddNumber = (number) => numberArray.push(number);

// Pure Function
const pureAddNumber = (number) => (inputArray) =>
  inputArray.concat([number]);

// Usage
console.log(impureAddNumber(6)); // returns 1
console.log(numberArray);        // returns [6]

console.log(pureAddNumber(7)(numberArray)); // returns [6, 7]
console.log(numberArray);                   // remains [6]
```
- `impureAddNumber` changes the external variable numberArray and returns the new length of the array, making it impure.
- `pureAddNumber` creates a new array with the added number and does not modify the original array, making it pure.

[Back to contents](#contents)

<a id="q017"></a>

## Q017 · What are the benefits of pure functions

Some of the major benefits of pure functions are listed below,

- **Easier testing:** Since output depends only on input, pure functions are simple to test.
- **Predictability:** No hidden side effects make behavior easier to reason about.
- **Immutability:** Pure functions align with ES6 best practices, such as preferring const over let, supporting safer and more maintainable code.
- **No side effects:** Reduces bugs related to shared state or mutation.

[Back to contents](#contents)

<a id="q355"></a>

## Q355 · What is a thunk function

A thunk is just a function which delays the evaluation of the value. It doesn’t take any arguments but gives the value whenever you invoke the thunk. i.e, It is used not to execute now but it will be sometime in the future. Let's take a synchronous example,

```javascript
const add = (x, y) => x + y;

const thunk = () => add(2, 3);

thunk(); // 5
```

[Back to contents](#contents)

<a id="q356"></a>

## Q356 · What are asynchronous thunks

The asynchronous thunks are useful to make network requests. Let's see an example of network requests,

```javascript
function fetchData(fn) {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((json) => fn(json));
}

const asyncThunk = function () {
  return fetchData(function getData(data) {
    console.log(data);
  });
};

asyncThunk();
```

The `getData` function won't be called immediately but it will be invoked only when the data is available from API endpoint. The setTimeout function is also used to make our code asynchronous. The best real time example is redux state management library which uses the asynchronous thunks to delay the actions to dispatch.

[Back to contents](#contents)

<a id="q446"></a>

## Q446 · What are the differences between pure and impure functions?

Some of the major differences between pure and impure function are as below,

| Pure function                       | Impure function                                                        |
| ----------------------------------- | ---------------------------------------------------------------------- |
| It has no side effects              | It causes side effects                                                 |
| It is always return the same result | It returns different result on each call                               |
| Easy to read and debug              | Difficult to read and debug because they are affected by external code |

[Back to contents](#contents)

<a id="q447"></a>

## Q447 · What is referential transparency?

An expression in javascript that can be replaced by its value without affecting the behaviour of the program is called referential transparency. Pure functions are referentially transparent.

```javascript
const add = (x, y) => x + y;
const multiplyBy2 = (x) => x * 2;

//Now add (2, 3) can be replaced by 5.

multiplyBy2(add(2, 3));
```

[Back to contents](#contents)

<a id="q448"></a>

## Q448 · What are the possible side-effects in javascript?

A side effect is the modification of the state through the invocation of a function or expression. These side effects make our function impure by default. Below are some side effects which make function impure,

- Making an HTTP request. Asynchronous functions such as fetch and promise are impure.
- DOM manipulations
- Mutating the input data
- Printing to a screen or console: For example, console.log() and alert()
- Fetching the current time
- Math.random() calls: Modifies the internal state of Math object

[Back to contents](#contents)

<a id="q449"></a>

## Q449 · What are compose and pipe functions?

The "compose" and "pipe" are two techniques commonly used in functional programming to simplify complex operations and make code more readable. They are not native to JavaScript and higher-order functions. the `compose()` applies right to left any number of functions to the output of the previous function.

[Back to contents](#contents)

<a id="q451"></a>

## Q451 · What is Function Composition?

It is an approach where the result of one function is passed on to the next function, which is passed to another until the final function is executed for the final result.

```javascript
//example
const double = (x) => x * 2;
const square = (x) => x * x;

var output1 = double(2);
var output2 = square(output1);
console.log(output2);

var output_final = square(double(2));
console.log(output_final);
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
