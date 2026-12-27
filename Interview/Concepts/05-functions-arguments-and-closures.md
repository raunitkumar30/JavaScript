# Functions, arguments and closures

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q010 · What are lambda expressions or arrow functions](#q010)
- [Q011 · What is a first class function](#q011)
- [Q012 · What is a first order function](#q012)
- [Q013 · What is a higher order function](#q013)
- [Q014 · What is a unary function](#q014)
- [Q023 · What is an IIFE (Immediately Invoked Function Expression)](#q023)
- [Q025 · What is memoization](#q025)
- [Q028 · What are closures](#q028)
- [Q130 · What is an arguments object](#q130)
- [Q142 · Can we define properties for functions](#q142)
- [Q143 · What is the way to find the number of parameters expected by a function](#q143)
- [Q187 · What is a rest parameter](#q187)
- [Q188 · What happens if you do not use rest parameter as a last argument](#q188)
- [Q216 · What is an anonymous function](#q216)
- [Q227 · What are the function parameter rules](#q227)
- [Q310 · What are default parameters](#q310)
- [Q344 · What is the difference between a parameter and an argument](#q344)
- [Q357 · What is the output of below function calls](#q357)
- [Q406 · What is the difference between Function constructor and function declaration](#q406)
- [Q415 · What is a Proper Tail Call](#q415)
- [Q418 · What are the differences between arguments object and rest parameter](#q418)
- [Q425 · How to invoke an IIFE without any extra brackets?](#q425)
- [Q454 · What are the uses of closures?](#q454)
- [Q458 · What are the examples of built-in higher order functions?](#q458)
- [Q459 · What are the benefits higher order functions?](#q459)
- [Q472 · How to find the number of parameters expected by a function?](#q472)
- [Q510 · What is tail call optimization and does JavaScript support it?](#q510)

<a id="q010"></a>

## Q010 · What are lambda expressions or arrow functions

**Arrow functions** (also known as "lambda expressions") provide a concise syntax for writing function expressions in JavaScript. Introduced in ES6, arrow functions are often shorter and more readable, especially for simple operations or callbacks.

#### Key Features:
- Arrow functions do **not** have their own `this`, `arguments`, `super`, or `new.target` bindings. They inherit these from their surrounding (lexical) context.
- They are best suited for non-method functions, such as callbacks or simple computations.
- Arrow functions **cannot** be used as constructors and do not have a `prototype` property.
- They also cannot be used with `new`, `yield`, or as generator functions.

#### Syntax Examples:

```javascript
const arrowFunc1 = (a, b) => a + b;    // Multiple parameters, returns a + b
const arrowFunc2 = a => a * 10;        // Single parameter (parentheses optional), returns a * 10
const arrowFunc3 = () => {};           // No parameters, returns undefined
const arrowFunc4 = (a, b) => {
  // Multiple statements require curly braces and explicit return
  const sum = a + b;
  return sum * 2;
};
```

[Back to contents](#contents)

<a id="q011"></a>

## Q011 · What is a first class function

In JavaScript, **first-class functions(first-class citizens)** mean that functions are treated like any other variable. That means:

1. You can assign a function to a variable.
2. You can pass a function as an argument to another function.
3. You can return a function from another function.

This capability enables powerful patterns like callbacks, higher-order functions, event handling, and functional programming in JavaScript.

For example, the handler function below is assigned to a variable and then passed as an argument to the `addEventListener` method.

```javascript
const handler = () => console.log("This is a click handler function");
document.addEventListener("click", handler);
```

[Back to contents](#contents)

<a id="q012"></a>

## Q012 · What is a first order function

A first-order function is a function that doesn’t accept another function as an argument and doesn’t return a function as its return value. i.e,  It's a regular function that works with primitive or non-function values.

```javascript
const firstOrder = () => console.log("I am a first order function!");
```

[Back to contents](#contents)

<a id="q013"></a>

## Q013 · What is a higher order function

A higher-order function is a function that either accepts another function as an argument, returns a function as its result, or both. This concept is a core part of JavaScript's functional programming capabilities and is widely used for creating modular, reusable, and expressive code.

The syntactic structure of higher order function will be explained with an example as follows,

  ```javascript
  // First-order function (does not accept or return another function)
  const firstOrderFunc = () =>
    console.log("Hello, I am a first-order function");

  // Higher-order function (accepts a function as an argument)
  const higherOrder = (callback) => callback();

  // Passing the first-order function to the higher-order function
  higherOrder(firstOrderFunc);
  ```

In this example:

1. `firstOrderFunc` is a regular (first-order) function.

2. `higherOrder` is a higher-order function because it takes another function as an argument.

3. `firstOrderFunc` is also called a **callback function** because it is passed to and executed by another function.

[Back to contents](#contents)

<a id="q014"></a>

## Q014 · What is a unary function

A unary function (also known as a **monadic** function) is a function that **accepts exactly one argument**. The term "unary" simply refers to the function's arity—the number of arguments it takes.

Let us take an example of unary function,

```javascript
const unaryFunction = (a) => console.log(a + 10); // This will add 10 to the input and log the result
unaryFunction(5); // Output: 15
```
In this example:

- `unaryFunction` takes a single parameter `a`, making it a unary function.
- It performs a simple operation: adding 10 to the input and printing the result.

[Back to contents](#contents)

<a id="q023"></a>

## Q023 · What is an IIFE (Immediately Invoked Function Expression)

IIFE (Immediately Invoked Function Expression) is a JavaScript function that runs as soon as it is defined. The signature of it would be as below,

```javascript
(function () {
  // logic here
})();
```

The primary reason to use an IIFE is to obtain data privacy because any variables declared within the IIFE cannot be accessed by the outside world. i.e, If you try to access variables from the IIFE then it throws an error as below,

```javascript
(function () {
  var message = "IIFE";
  console.log(message);
})();
console.log(message); //Error: message is not defined
```

[Back to contents](#contents)

<a id="q025"></a>

## Q025 · What is memoization

Memoization is a functional programming technique which attempts to increase a function’s performance by caching its previously computed results. Each time a memoized function is called, its parameters are used to index the cache. If the data is present, then it can be returned, without executing the entire function. Otherwise the function is executed and then the result is added to the cache.
Let's take an example of adding function with memoization,

```javascript
const memoizeAddition = () => {
  let cache = {};
  return (value) => {
    if (value in cache) {
      console.log("Fetching from cache");
      return cache[value]; // Here, cache.value cannot be used as property name starts with the number which is not a valid JavaScript  identifier. Hence, can only be accessed using the square bracket notation.
    } else {
      console.log("Calculating result");
      let result = value + 20;
      cache[value] = result;
      return result;
    }
  };
};
// returned function from memoizeAddition
const addition = memoizeAddition();
console.log(addition(20)); //output: 40 calculated
console.log(addition(20)); //output: 40 cached
```

[Back to contents](#contents)

<a id="q028"></a>

## Q028 · What are closures

A closure is the combination of a function bundled(enclosed) together with its lexical environment within which that function was declared. i.e, It is an inner function that has access to the outer or enclosing function’s variables, functions and other data even after the outer function has finished its execution. The closure has three scope chains.

1. Own scope where variables defined between its curly brackets
2. Outer function's variables
3. Global variables

Let's take an example of closure concept,

```javascript
function Welcome(name) {
  var greetingInfo = function (message) {
    console.log(message + " " + name);
  };
  return greetingInfo;
}
var myFunction = Welcome("John");
myFunction("Welcome "); //Output: Welcome John
myFunction("Hello Mr."); //output: Hello Mr. John
```

As per the above code, the inner function(i.e, greetingInfo) has access to the variables in the outer function scope(i.e, Welcome) even after the outer function has returned.

[Back to contents](#contents)

<a id="q130"></a>

## Q130 · What is an arguments object

The arguments object is an Array-like object accessible inside functions that contains the values of the arguments passed to that function. For example, let's see how to use arguments object inside sum function,

```javascript
function sum() {
  var total = 0;
  for (var i = 0, len = arguments.length; i < len; ++i) {
    total += arguments[i];
  }
  return total;
}

sum(1, 2, 3); // returns 6
```

**Note:** You can't apply array methods on arguments object. But you can convert into a regular array as below.

```javascript
var argsArray = Array.prototype.slice.call(arguments);
```

[Back to contents](#contents)

<a id="q142"></a>

## Q142 · Can we define properties for functions

Yes, we can define properties for functions because functions are also objects.

```javascript
fn = function (x) {
  //Function code goes here
};

fn.name = "John";

fn.profile = function (y) {
  //Profile code goes here
};
```

[Back to contents](#contents)

<a id="q143"></a>

## Q143 · What is the way to find the number of parameters expected by a function

You can use `function.length` syntax to find the number of parameters expected by a function. Let's take an example of `sum` function to calculate the sum of numbers,

```javascript
function sum(num1, num2, num3, num4) {
  return num1 + num2 + num3 + num4;
}
sum.length; // 4 is the number of parameters expected.
```

[Back to contents](#contents)

<a id="q187"></a>

## Q187 · What is a rest parameter

Rest parameter is an improved way to handle function parameters which allows us to represent an indefinite number of arguments as an array. The syntax would be as below,

```javascript
function f(a, b, ...theArgs) {
  // ...
}
```

For example, let's take a sum example to calculate on dynamic number of parameters,

```javascript
function sum(...args) {
  let total = 0;
  for (const i of args) {
    total += i;
  }
  return total;
}

console.log(sum(1, 2)); //3
console.log(sum(1, 2, 3)); //6
console.log(sum(1, 2, 3, 4)); //10
console.log(sum(1, 2, 3, 4, 5)); //15
```

**Note:** Rest parameter is added in ES2015 or ES6

[Back to contents](#contents)

<a id="q188"></a>

## Q188 · What happens if you do not use rest parameter as a last argument

The rest parameter should be the last argument, as its job is to collect all the remaining arguments into an array. For example, if you define a function like below it doesn’t make any sense and will throw an error.

```javascript
function someFunc(a,…b,c){
//You code goes here
return;
}
```

[Back to contents](#contents)

<a id="q216"></a>

## Q216 · What is an anonymous function

An anonymous function is a function without a name! Anonymous functions are commonly assigned to a variable name or used as a callback function. The syntax would be as below,

```javascript
function (optionalParameters) {
  //do something
}

const myFunction = function(){ //Anonymous function assigned to a variable
  //do something
};

[1, 2, 3].map(function(element){ //Anonymous function used as a callback function
  //do something
});
```

Let's see the above anonymous function in an example,

```javascript
var x = function (a, b) {
  return a * b;
};
var z = x(5, 10);
console.log(z); // 50
```

[Back to contents](#contents)

<a id="q227"></a>

## Q227 · What are the function parameter rules

JavaScript functions follow below rules for parameters,

1. The function definitions do not specify data types for parameters.
2. Do not perform type checking on the passed arguments.
3. Do not check the number of arguments received.
   i.e, The below function follows the above rules,

```javascript
function functionName(parameter1, parameter2, parameter3) {
  console.log(parameter1); // 1
}
functionName(1);
```

[Back to contents](#contents)

<a id="q310"></a>

## Q310 · What are default parameters

In ES5, we need to depend on logical OR operators to handle default values of function parameters. Whereas in ES6, Default function parameters feature allows parameters to be initialized with default values if no value or undefined is passed. Let's compare the behavior with an examples,

```javascript
//ES5
var calculateArea = function (height, width) {
  height = height || 50;
  width = width || 60;

  return width * height;
};
console.log(calculateArea()); //300
```

The default parameters makes the initialization more simpler,

```javascript
//ES6
var calculateArea = function (height = 50, width = 60) {
  return width * height;
};

console.log(calculateArea()); //300
```

[Back to contents](#contents)

<a id="q344"></a>

## Q344 · What is the difference between a parameter and an argument

Parameter is the variable name of a function definition whereas an argument represents the value given to a function when it is invoked. Let's explain this with a simple function

```javascript
function myFunction(parameter1, parameter2, parameter3) {
  console.log(arguments[0]); // "argument1"
  console.log(arguments[1]); // "argument2"
  console.log(arguments[2]); // "argument3"
}
myFunction("argument1", "argument2", "argument3");
```

[Back to contents](#contents)

<a id="q357"></a>

## Q357 · What is the output of below function calls

**Code snippet:**

```javascript
const circle = {
  radius: 20,
  diameter() {
    return this.radius * 2;
  },
  perimeter: () => 2 * Math.PI * this?.radius,
};
```

```javascript
console.log(circle.diameter());
console.log(circle.perimeter());
```

**Output:**

The output is 40 and NaN. Remember that diameter is a regular function, whereas the value of perimeter is an arrow function. The `this` keyword of a regular function(i.e, diameter) refers to the surrounding scope which is a class(i.e, Shape object). Whereas this keyword of perimeter function refers to the surrounding scope which is a window object. Since there is no radius property on window objects it returns an undefined value and the multiple of number value returns NaN value.

[Back to contents](#contents)

<a id="q406"></a>

## Q406 · What is the difference between Function constructor and function declaration

The functions which are created with `Function constructor` do not create closures to their creation contexts but they are always created in the global scope. i.e, the function can access its own local variables and global scope variables only. Whereas function declarations can access outer function variables(closures) too.

Let's see this difference with an example,

**Function Constructor:**

```javascript
var a = 100;
function createFunction() {
  var a = 200;
  return new Function("return a;");
}
console.log(createFunction()()); // 100
```

**Function declaration:**

```javascript
var a = 100;
function createFunction() {
  var a = 200;
  return function func() {
    return a;
  };
}
console.log(createFunction()()); // 200
```

[Back to contents](#contents)

<a id="q415"></a>

## Q415 · What is a Proper Tail Call

First, we should know about tail call before talking about "Proper Tail Call". A tail call is a subroutine or function call performed as the final action of a calling function. Whereas **Proper tail call(PTC)** is a technique where the program or code will not create additional stack frames for a recursion when the function call is a tail call.

For example, the below classic or head recursion of factorial function relies on stack for each step. Each step need to be processed upto `n * factorial(n - 1)`

```javascript
function factorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}
console.log(factorial(5)); //120
```

But if you use Tail recursion functions, they keep passing all the necessary data it needs down the recursion without relying on the stack.

```javascript
function factorial(n, acc = 1) {
  if (n === 0) {
    return acc;
  }
  return factorial(n - 1, n * acc);
}
console.log(factorial(5)); //120
```

The above pattern returns the same output as the first one. But the accumulator keeps track of total as an argument without using stack memory on recursive calls.

[Back to contents](#contents)

<a id="q418"></a>

## Q418 · What are the differences between arguments object and rest parameter

There are three main differences between arguments object and rest parameters

1. The arguments object is an array-like but not an array. Whereas the rest parameters are array instances.
2. The arguments object does not support methods such as sort, map, forEach, or pop. Whereas these methods can be used in rest parameters.
3. The rest parameters are only the ones that haven’t been given a separate name, while the arguments object contains all arguments passed to the function

[Back to contents](#contents)

<a id="q425"></a>

## Q425 · How to invoke an IIFE without any extra brackets?

Immediately Invoked Function Expressions(IIFE) requires a pair of parenthesis to wrap the function which contains set of statements.

```js
(function (dt) {
  console.log(dt.toLocaleTimeString());
})(new Date());
```

Since both IIFE and void operator discard the result of an expression, you can avoid the extra brackets using `void operator` for IIFE as below,

```js
void (function (dt) {
  console.log(dt.toLocaleTimeString());
})(new Date());
```

[Back to contents](#contents)

<a id="q454"></a>

## Q454 · What are the uses of closures?

Closures are a powerful feature in programming languages like JavaScript. They allow functions to retain access to variables from their containing (enclosing) scope even after the outer function has finished executing. This means that a function defined within another function can access variables from the outer function, even if the outer function has already returned.
Here are some common use cases of closures:

- Data Privacy: Closures can be used to create private variables and methods. By defining variables within a function's scope and returning inner functions that have access to those variables, you can create a form of encapsulation, limiting access to certain data or functionality.

- Function Factories: Closures are often used to create functions with pre-set parameters. This is useful when you need to create multiple functions with similar behavior but different configurations.

- Callback Functions: Closures are frequently used in asynchronous programming, such as handling event listeners or AJAX requests. The inner function captures variables from the outer scope and can access them when the callback is invoked.

- Memoization: Closures can be used for memoization, a technique to optimize performance by caching the results of expensive function calls. The inner function can remember the results of previous calls and return the cached result if the same input is provided again.

- iterators and Generators: Closures can be used to create iterators and generators, which are essential for working with collections of data in modern JavaScript.

[Back to contents](#contents)

<a id="q458"></a>

## Q458 · What are the examples of built-in higher order functions?

There are several built-in higher order functions exists on arrays, strings, DOM and promise methods in javascript. These higher order functions provides significant level of abstraction. The list of functions on these categories are listed below,

1. **arrays:** map, filter, reduce, sort, forEach, some etc.
2. **DOM**: The DOM method `element.addEventListener(type, handler)` also accepts the function handler as a second argument.
3. **Strings:** replace() method.

[Back to contents](#contents)

<a id="q459"></a>

## Q459 · What are the benefits higher order functions?

The main benefits of higher order functions are:
1. Abstraction
2. Reusability
3. Immutability
4. Modularity

[Back to contents](#contents)

<a id="q472"></a>

## Q472 · How to find the number of parameters expected by a function?

The function's object has a **length** property which tells you how many formal parameters expected by a function. This is a static value defined by the function, not the number of arguments the function is called with(**arguments.length**). The basic usage of length propery is,

```javascript
function multiply(x, y) {
return x * y;
}

function sum(a, b, c) {
return a + b + c;
}

console.log(multiply.length); //2
console.log(sum.length); //3
```

But there are few important rules which needs to be noted while using length property.

1. **Default values:** Only the parameters which exists before a default value are considered.
```javascript
function sum(a, b = 2, c = 3) {
return a + b + c;
}
console.log(sum.length); // 1
```
2. **Rest params:** The rest parameters are excluded with in length property.
```javascript
function sum(a, b, ...moreArgs) {
let total = a + b;
for (const arg of moreArgs) {
  total += arg;
}
return total;
}
console.log(sum.length); // 2
```
3. **Destructuring patterns:** Each destructuring pattern counted as a single parameter.

```javascript
function func([a, b], { x, y }) {
console.log(a + b, x, y);
}

console.log(func.length); // 2
```

**Note:** The Function constructor is itself a function object and it has a length property of 1.

[Back to contents](#contents)

<a id="q510"></a>

## Q510 · What is tail call optimization and does JavaScript support it?

Tail call optimization (TCO) is a technique where a function call in tail position (the last operation before returning) reuses the current stack frame instead of creating a new one, preventing stack overflow in recursive functions.

**Tail call example:**
```javascript
// Tail call - last operation is the recursive call
function factorial(n, acc = 1) {
  if (n <= 1) return acc;
  return factorial(n - 1, n * acc); // Tail call
}

// Not a tail call - multiplication happens after the recursive call
function factorialNonTail(n) {
  if (n <= 1) return 1;
  return n * factorialNonTail(n - 1); // NOT a tail call
}
```

**JavaScript TCO support:**
- Specified in ES6 (ES2015) but **poorly supported**
- Only Safari/JavaScriptCore implements it
- Chrome V8 and Firefox SpiderMonkey do not support it
- Most JavaScript engines ignore TCO

**Workaround - trampolining:**
```javascript
function trampoline(fn) {
  while (typeof fn === 'function') {
    fn = fn();
  }
  return fn;
}

function factorial(n, acc = 1) {
  if (n <= 1) return acc;
  return () => factorial(n - 1, n * acc);
}

const result = trampoline(() => factorial(100000)); // Won't stack overflow
```

**Workaround - iteration instead of recursion:**
```javascript
// Recursive (can cause stack overflow)
function sumRecursive(arr, index = 0, acc = 0) {
  if (index >= arr.length) return acc;
  return sumRecursive(arr, index + 1, acc + arr[index]);
}

// Iterative (safe)
function sumIterative(arr) {
  let sum = 0;
  for (const num of arr) {
    sum += num;
  }
  return sum;
}
```

**Checking for TCO:**
```javascript
function checkTCO(n) {
  if (n === 0) return true;
  return checkTCO(n - 1);
}

try {
  checkTCO(100000);
  console.log('TCO supported');
} catch (e) {
  if (e instanceof RangeError) {
    console.log('TCO not supported');
  }
}
```

**Best practice:** Don't rely on TCO in JavaScript. Use iteration or trampolining for deep recursion.

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
