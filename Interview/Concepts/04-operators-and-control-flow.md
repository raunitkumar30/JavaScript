# Operators and control flow

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q072 · What is the purpose of the delete operator](#q072)
- [Q098 · What is the purpose of void 0](#q098)
- [Q132 · What are the pros and cons of for loops](#q132)
- [Q138 · Is the !-- notation represents a special operator](#q138)
- [Q145 · What are break and continue statements](#q145)
- [Q146 · What are js labels](#q146)
- [Q175 · What is a conditional operator in javascript](#q175)
- [Q176 · Can you apply chaining on conditional operator](#q176)
- [Q179 · Can you give an example of when you really need a semicolon](#q179)
- [Q186 · What are various operators supported by javascript](#q186)
- [Q189 · What are the bitwise operators available in javascript](#q189)
- [Q223 · What is the purpose of switch-case](#q223)
- [Q224 · What are the conventions to be followed for the usage of switch case](#q224)
- [Q232 · What are the two types of loops in javascript](#q232)
- [Q243 · What is an Unary operator](#q243)
- [Q249 · What is an empty statement and purpose of it](#q249)
- [Q251 · What is the comma operator](#q251)
- [Q252 · What is the advantage of the comma operator](#q252)
- [Q301 · What is a void operator](#q301)
- [Q303 · How do you create an infinite loop](#q303)
- [Q305 · What is the output of the following for loops](#q305)
- [Q336 · What is the purpose of double tilde operator](#q336)
- [Q381 · What is the easiest multi condition checking](#q381)
- [Q407 · What is a Short circuit condition](#q407)
- [Q426 · Is that possible to use expressions in switch cases?](#q426)
- [Q429 · What is nullish coalescing operator (??)?](#q429)
- [Q440 · What is optional chaining?](#q440)
- [Q462 · Give an example of statements affected by automatic semicolon insertion?](#q462)
- [Q486 · What are logical assignment operators?](#q486)

<a id="q072"></a>

## Q072 · What is the purpose of the delete operator

The delete operator is used to delete the property as well as its value.

```javascript
var user = { firstName: "John", lastName: "Doe", age: 20 };
delete user.age;

console.log(user); // {firstName: "John", lastName:"Doe"}
```

[Back to contents](#contents)

<a id="q098"></a>

## Q098 · What is the purpose of void 0

Void(0) is used to prevent the page from refreshing. This will be helpful to eliminate the unwanted side-effect, because it will return the undefined primitive value. It is commonly used for HTML documents that use href="JavaScript:Void(0);" within an `<a>` element. i.e, when you click a link, the browser loads a new page or refreshes the same page. But this behavior will be prevented using this expression.
For example, the below link notify the message without reloading the page

```javascript
<a href="JavaScript:void(0);" onclick="alert('Well done!')">
  Click Me!
</a>
```

[Back to contents](#contents)

<a id="q132"></a>

## Q132 · What are the pros and cons of for loops

The for-loop is a commonly used iteration syntax in javascript. It has both pros and cons

#### Pros

1. Works on every environment
2. You can use break and continue flow control statements

#### Cons

3. Too verbose
4. Imperative
5. You might face off-by-one errors.

[Back to contents](#contents)

<a id="q138"></a>

## Q138 · Is the !-- notation represents a special operator

No,that's not a special operator. But it is a combination of 2 standard operators one after the other,

1. A logical not (!)
2. A prefix decrement (--)

At first, the value decremented by one and then tested to see if it is equal to zero or not for determining the truthy/falsy value.

[Back to contents](#contents)

<a id="q145"></a>

## Q145 · What are break and continue statements

The break statement is used to "jump out" of a loop. i.e, It breaks the loop and continues executing the code after the loop.

```javascript
for (i = 0; i < 10; i++) {
  if (i === 5) {
    break;
  }
  text += "Number: " + i + "<br>";
}
```

The continue statement is used to "jump over" one iteration in the loop. i.e, It breaks one iteration (in the loop), if a specified condition occurs, and continues with the next iteration in the loop.

```javascript
for (i = 0; i < 10; i++) {
  if (i === 5) {
    continue;
  }
  text += "Number: " + i + "<br>";
}
```

[Back to contents](#contents)

<a id="q146"></a>

## Q146 · What are js labels

The label statement allows us to name loops and blocks in JavaScript. We can then use these labels to refer back to the code later. For example, the below code with labels avoids printing the numbers when they are same,

```javascript
var i, j;

loop1: for (i = 0; i < 3; i++) {
  loop2: for (j = 0; j < 3; j++) {
    if (i === j) {
      continue loop1;
    }
    console.log("i = " + i + ", j = " + j);
  }
}

// Output is:
//   "i = 1, j = 0"
//   "i = 2, j = 0"
//   "i = 2, j = 1"
```

[Back to contents](#contents)

<a id="q175"></a>

## Q175 · What is a conditional operator in javascript

The conditional (ternary) operator is the only JavaScript operator that takes three operands which acts as a shortcut for `if` statements.

```javascript
var isAuthenticated = false;
console.log(
  isAuthenticated ? "Hello, welcome" : "Sorry, you are not authenticated"
); // Sorry, you are not authenticated
```

[Back to contents](#contents)

<a id="q176"></a>

## Q176 · Can you apply chaining on conditional operator

Yes, you can apply chaining on conditional operators similar to **`if … else if … else if … else`** chain. The syntax is going to be as below,

```javascript
function traceValue(someParam) {
  return condition1
    ? value1
    : condition2
    ? value2
    : condition3
    ? value3
    : value4;
}

// The above conditional operator is equivalent to:

function traceValue(someParam) {
  if (condition1) {
    return value1;
  } else if (condition2) {
    return value2;
  } else if (condition3) {
    return value3;
  } else {
    return value4;
  }
}
```

[Back to contents](#contents)

<a id="q179"></a>

## Q179 · Can you give an example of when you really need a semicolon

It is recommended to use semicolons after every statement in JavaScript. For example, in the below case (that is an IIFE = Immediately Invoked Function Expression) it throws an error ".. is not a function" at runtime due to missing semicolon.

```javascript
// define a function
var fn = (function () {
  //...
})(
  // semicolon missing at this line

  // then execute some code inside a closure
  function () {
    //...
  }
)();
```

and it will be interpreted as

```javascript
var fn = (function () {
  //...
})(function () {
  //...
})();
```

In this case, we are passing the second function as an argument to the first function and then trying to call the result of the first function call as a function. Hence, the second function will fail with a "... is not a function" error at runtime.

[Back to contents](#contents)

<a id="q186"></a>

## Q186 · What are various operators supported by javascript

An operator is capable of manipulating(mathematical and logical computations) a certain value or operand. There are various operators supported by JavaScript as below,

1. **Arithmetic Operators:** Includes + (Addition), – (Subtraction), \* (Multiplication), / (Division), % (Modulus), ++ (Increment) and – – (Decrement)
2. **Comparison Operators:** Includes == (Equal), != (Not Equal), === (Equal with type), > (Greater than), >= (Greater than or Equal to), < (Less than), <= (Less than or Equal to)
3. **Logical Operators:** Includes && (Logical AND), || (Logical OR), ! (Logical NOT)
4. **Assignment Operators:** Includes = (Assignment Operator), += (Add and Assignment Operator), –= (Subtract and Assignment Operator), \*= (Multiply and Assignment), /= (Divide and Assignment), %= (Modules and Assignment)
5. **Ternary Operators:** It includes conditional(: ?) Operator
6. **typeof Operator:** It uses to find type of variable. The syntax looks like `typeof variable`

[Back to contents](#contents)

<a id="q189"></a>

## Q189 · What are the bitwise operators available in javascript

Below are the list of bitwise logical operators used in JavaScript

1. Bitwise AND ( & )
2. Bitwise OR ( | )
3. Bitwise XOR ( ^ )
4. Bitwise NOT ( ~ )
5. Left Shift ( << )
6. Sign Propagating Right Shift ( >> )
7. Zero fill Right Shift ( >>> )

[Back to contents](#contents)

<a id="q223"></a>

## Q223 · What is the purpose of switch-case

The `switch case` statement in JavaScript is used for decision making purposes. In a few cases, using the `switch case` statement is going to be more convenient than `if-else` statements. The syntax would be as below,

```javascript
switch (expression)
{
    case value1:
        statement1;
        break;
    case value2:
        statement2;
        break;
    .
    .
    case valueN:
        statementN;
        break;
    default:
        statementDefault;
}
```

The above multi-way branch statement provides an easy way to dispatch execution to different parts of code based on the value of the expression.

[Back to contents](#contents)

<a id="q224"></a>

## Q224 · What are the conventions to be followed for the usage of switch case

Below are the list of conventions should be taken care,

1. The expression can be of type either number or string.
2. Duplicate values are not allowed for the expression.
3. The default statement is optional. If the expression passed to switch does not match with any case value then the statement within default case will be executed.
4. The break statement is used inside the switch to terminate a statement sequence.
5. The break statement is optional. But if it is omitted, the execution will continue on into the next case.

[Back to contents](#contents)

<a id="q232"></a>

## Q232 · What are the two types of loops in javascript

1. **Entry Controlled loops:** In this kind of loop type, the test condition is tested before entering the loop body. For example, For Loop and While Loop comes under this category.
2. **Exit Controlled Loops:** In this kind of loop type, the test condition is tested or evaluated at the end of the loop body. i.e, the loop body will execute at least once irrespective of test condition true or false. For example, do-while loop comes under this category.

[Back to contents](#contents)

<a id="q243"></a>

## Q243 · What is an Unary operator

The unary(+) operator is used to convert a variable to a number.If the variable cannot be converted, it will still become a number but with the value NaN. Let's see this behavior in an action.

```javascript
var x = "100";
var y = +x;
console.log(typeof x, typeof y); // string, number

var a = "Hello";
var b = +a;
console.log(typeof a, typeof b, b); // string, number, NaN
```

[Back to contents](#contents)

<a id="q249"></a>

## Q249 · What is an empty statement and purpose of it

The empty statement is a semicolon (;) indicating that no statement will be executed, even if JavaScript syntax requires one. Since there is no action with an empty statement you might think that it's usage is quite less, but the empty statement is occasionally useful when you want to create a loop that has an empty body. For example, you can initialize an array with zero values as below,

```javascript
// Initialize an array a
for (let i = 0; i < a.length; a[i++] = 0);
```

[Back to contents](#contents)

<a id="q251"></a>

## Q251 · What is the comma operator

The comma operator is used to evaluate each of its operands from left to right and returns the value of the last operand. This is totally different from comma usage within arrays, objects, and function arguments and parameters. For example, the usage for numeric expressions would be as below,

```javascript
var x = 1;
x = (x++, x);

console.log(x); // 2
```

[Back to contents](#contents)

<a id="q252"></a>

## Q252 · What is the advantage of the comma operator

It is normally used to include multiple expressions in a location that requires a single expression. One of the common usages of this comma operator is to supply multiple parameters in a `for` loop. For example, the below for loop uses multiple expressions in a single location using comma operator,

```javascript
for (var a = 0, b =10; a <= 10; a++, b--)
```

You can also use the comma operator in a return statement where it processes before returning.

```javascript
function myFunction() {
  var a = 1;
  return (a += 10), a; // 11
}
```

[Back to contents](#contents)

<a id="q301"></a>

## Q301 · What is a void operator

The `void` operator evaluates the given expression and then returns `undefined` (i.e, without returning value). The syntax would be as below,

```javascript
void expression;
void expression;
```

Let's display a message without any redirection or reload

```javascript
<a href="javascript:void(alert('Welcome to JS world'))">
  Click here to see a message
</a>
```

**Note:** This operator is often used to obtain the undefined primitive value, using `void(0)`. Also it can be used to call asynchronous functions without waiting for the result.

[Back to contents](#contents)

<a id="q303"></a>

## Q303 · How do you create an infinite loop

You can create infinite loops using for and while loops without using any expressions. The for loop construct or syntax is better approach in terms of ESLint and code optimizer tools,

```javascript
for (;;) {}
while (true) {}
```

[Back to contents](#contents)

<a id="q305"></a>

## Q305 · What is the output of the following for loops

```javascript
for (var i = 0; i < 4; i++) {
  // global scope
  setTimeout(() => console.log(i));
}

for (let i = 0; i < 4; i++) {
  // block scope
  setTimeout(() => console.log(i));
}
```

The output of the above for loops is 4 4 4 4 and 0 1 2 3

**Explanation:** Due to the event queue/loop of javascript, the `setTimeout` callback function is called after the loop has been executed. Since the variable i is declared with the `var` keyword it became a global variable and the value was equal to 4 using iteration when the time `setTimeout` function is invoked. Hence, the output of the second loop is `4 4 4 4`.

Whereas in the second loop, the variable i is declared as the `let` keyword it becomes a block scoped variable and it holds a new value(0, 1 ,2 3) for each iteration. Hence, the output of the first loop is `0 1 2 3`.

[Back to contents](#contents)

<a id="q336"></a>

## Q336 · What is the purpose of double tilde operator

The double tilde operator(~~) is known as double NOT bitwise operator. This operator is a slightly quicker substitute for Math.floor().

[Back to contents](#contents)

<a id="q381"></a>

## Q381 · What is the easiest multi condition checking

You can use `indexOf` to compare input with multiple values instead of checking each value as one condition.

```javascript
// Verbose approach
if (
  input === "first" ||
  input === 1 ||
  input === "second" ||
  input === 2
) {
  someFunction();
}
// Shortcut
if (["first", 1, "second", 2].indexOf(input) !== -1) {
  someFunction();
}
```

[Back to contents](#contents)

<a id="q407"></a>

## Q407 · What is a Short circuit condition

Short circuit conditions are meant for condensed way of writing simple if statements. Let's demonstrate the scenario using an example. If you would like to login to a portal with an authentication condition, the expression would be as below,

```javascript
if (authenticate) {
  loginToPorta();
}
```

Since the javascript logical operators evaluated from left to right, the above expression can be simplified using && logical operator

```javascript
authenticate && loginToPorta();
```

[Back to contents](#contents)

<a id="q426"></a>

## Q426 · Is that possible to use expressions in switch cases?

You might have seen expressions used in switch condition but it is also possible to use for switch cases by assigning true value for the switch condition. Let's see the weather condition based on temperature as an example,

```js
const weather = (function getWeather(temp) {
  switch (true) {
    case temp < 0:
      return "freezing";
    case temp < 10:
      return "cold";
    case temp < 24:
      return "cool";
    default:
      return "unknown";
  }
})(10);
```

[Back to contents](#contents)

<a id="q429"></a>

## Q429 · What is nullish coalescing operator (??)?

It is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand. This can be contrasted with the logical OR (||) operator, which returns the right-hand side operand if the left operand is any falsy value, not only null or undefined.

```js
console.log(null ?? true); // true
console.log(false ?? true); // false
console.log(undefined ?? true); // true
```

[Back to contents](#contents)

<a id="q440"></a>

## Q440 · What is optional chaining?

According to MDN official docs, the optional chaining operator (?.) permits reading the value of a property located deep within a chain of connected objects without having to expressly validate that each reference in the chain is valid.

The ?. operator is like the . chaining operator, except that instead of causing an error if a reference is nullish (null or undefined), the expression short-circuits with a return value of undefined. When used with function calls, it returns undefined if the given function does not exist.

```js
const adventurer = {
  name: "Alice",
  cat: {
    name: "Dinah",
  },
};

const dogName = adventurer.dog?.name;
console.log(dogName);
// expected output: undefined

console.log(adventurer.someNonExistentMethod?.());
// expected output: undefined
```

[Back to contents](#contents)

<a id="q462"></a>

## Q462 · Give an example of statements affected by automatic semicolon insertion?

The javascript parser will automatically add a semicolon while parsing the source code. For example, the below common statements affected by Automatic Semicolon Insertion(ASI).

1. An empty statement
2. var statement
3. An expression statement
4. do-while statement
5. continue statement
6. break statement
7. return statement
8. throw statement

[Back to contents](#contents)

<a id="q486"></a>

## Q486 · What are logical assignment operators?

Logical assignment operators (introduced in ES2021) combine logical operations (`&&`, `||`, `??`) with assignment (`=`). They provide a concise way to assign values based on logical conditions.

**The Three Operators:**

1. **`&&=`** - Logical AND assignment
2. **`||=`** - Logical OR assignment
3. **`??=`** - Nullish coalescing assignment

**Logical AND Assignment (&&=):**

Assigns the right-hand value only if the left-hand value is truthy.

```javascript
// Syntax: x &&= y
// Equivalent to: x && (x = y)
// or: if (x) { x = y; }

let user = { name: 'Alice', admin: true };

// Traditional approach
if (user.admin) {
  user.admin = 'super';
}

// With &&=
user.admin &&= 'super';
console.log(user.admin); // 'super'

let guest = { name: 'Bob', admin: false };
guest.admin &&= 'super';
console.log(guest.admin); // false (unchanged, because falsy)

// Practical example: Conditional transformation
const data = {
  username: 'john_doe',
  email: 'JOHN@EXAMPLE.COM'
};

// Normalize email only if it exists
data.email &&= data.email.toLowerCase();
console.log(data.email); // 'john@example.com'

// Use case: Applying transformations
const product = { name: 'Widget', price: 29.99 };
product.price &&= product.price * 1.1; // Apply 10% increase
console.log(product.price); // 32.989
```

**Logical OR Assignment (||=):**

Assigns the right-hand value only if the left-hand value is falsy.

```javascript
// Syntax: x ||= y
// Equivalent to: x || (x = y)
// or: if (!x) { x = y; }

let config = { timeout: 0 };

// Traditional approach
if (!config.timeout) {
  config.timeout = 3000;
}

// With ||=
config.timeout ||= 3000;
console.log(config.timeout); // 3000

// Setting default values
let options = {};
options.theme ||= 'dark';
options.lang ||= 'en';
options.debug ||= false;

console.log(options); // { theme: 'dark', lang: 'en', debug: false }

// Practical example: Form defaults
function processForm(formData) {
  formData.country ||= 'USA';
  formData.newsletter ||= false;
  formData.age ||= 18;
  return formData;
}

console.log(processForm({ name: 'Alice' }));
// { name: 'Alice', country: 'USA', newsletter: false, age: 18 }

// Use case: Lazy initialization
class Calculator {
  #cache;

  compute(x) {
    this.#cache ||= new Map(); // Initialize only once

    if (!this.#cache.has(x)) {
      this.#cache.set(x, x * x);
    }
    return this.#cache.get(x);
  }
}
```

**Nullish Coalescing Assignment (??=):**

Assigns the right-hand value only if the left-hand value is `null` or `undefined` (nullish).

```javascript
// Syntax: x ??= y
// Equivalent to: x ?? (x = y)
// or: if (x === null || x === undefined) { x = y; }

let settings = { volume: 0, brightness: null };

// Traditional approach
if (settings.brightness === null || settings.brightness === undefined) {
  settings.brightness = 50;
}

// With ??=
settings.volume ??= 50;      // Unchanged (0 is not nullish)
settings.brightness ??= 50;  // Changed (null is nullish)

console.log(settings); // { volume: 0, brightness: 50 }

// Key difference from ||=
let data = {
  count: 0,
  active: false,
  name: ''
};

// With ||= (treats falsy values as missing)
let copy1 = { ...data };
copy1.count ||= 10;    // Changes to 10 (0 is falsy)
copy1.active ||= true; // Changes to true (false is falsy)
copy1.name ||= 'Unknown'; // Changes to 'Unknown' ('' is falsy)

// With ??= (only treats null/undefined as missing)
let copy2 = { ...data };
copy2.count ??= 10;    // Stays 0 (not nullish)
copy2.active ??= true; // Stays false (not nullish)
copy2.name ??= 'Unknown'; // Stays '' (not nullish)

console.log(copy1); // { count: 10, active: true, name: 'Unknown' }
console.log(copy2); // { count: 0, active: false, name: '' }

// Practical example: API defaults
function fetchUser(userId, options = {}) {
  options.cache ??= true;
  options.timeout ??= 5000;
  options.retries ??= 3;
  // Note: Won't override if explicitly set to 0 or false

  console.log('Fetching with options:', options);
}

fetchUser(1, { cache: false });
// { cache: false, timeout: 5000, retries: 3 }
// cache stays false (not nullish)
```

**Comparison Table:**

```javascript
let obj = { a: 0, b: false, c: '', d: null, e: undefined };

// &&= (assigns if truthy)
obj.a &&= 100; // Unchanged (0 is falsy)
obj.b &&= 100; // Unchanged (false is falsy)
obj.c &&= 100; // Unchanged ('' is falsy)

// ||= (assigns if falsy)
obj.a ||= 100; // Changes to 100
obj.b ||= 100; // Changes to 100
obj.c ||= 100; // Changes to 100

// ??= (assigns if nullish)
obj.a ??= 100; // Unchanged (0 is not nullish)
obj.b ??= 100; // Unchanged (false is not nullish)
obj.c ??= 100; // Unchanged ('' is not nullish)
obj.d ??= 100; // Changes to 100 (null is nullish)
obj.e ??= 100; // Changes to 100 (undefined is nullish)
```

**Real-World Examples:**

```javascript
// 1. Component state management
class Component {
  state = {};

  setState(newState) {
    // Merge with defaults
    newState.loading ??= false;
    newState.error ??= null;
    newState.data ??= [];
    this.state = { ...this.state, ...newState };
  }
}

// 2. Configuration merging
function createConfig(userConfig) {
  const config = { ...userConfig };
  config.env ??= 'production';
  config.debug ??= false;
  config.port ??= 3000;
  config.host ??= 'localhost';
  return config;
}

// 3. Memoization
const memoize = (fn) => {
  const cache = new Map();
  return (arg) => {
    cache.has(arg) ||= cache.set(arg, fn(arg));
    return cache.get(arg);
  };
};

// 4. Safe property updates
function updateUser(user, updates) {
  user.lastModified &&= new Date(); // Only if already has lastModified
  user.email ??= updates.email;      // Only if email is missing
  user.role ||= 'user';              // Only if role is falsy
  return user;
}
```

**Benefits:**

1. **Concise**: Shorter than traditional if statements
2. **Readable**: Clear intent - "assign if condition"
3. **Safe**: Avoids unnecessary assignments and side effects
4. **Performance**: Only evaluates right-hand side when needed

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
