# Variables, scope and hoisting

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q018 · What is the purpose of the let keyword](#q018)
- [Q019 · What is the difference between let and var](#q019)
- [Q020 · What is the reason to choose the name let as a keyword](#q020)
- [Q021 · How do you redeclare variables in a switch block without an error](#q021)
- [Q022 · What is the Temporal Dead Zone](#q022)
- [Q026 · What is Hoisting](#q026)
- [Q031 · What is scope in javascript](#q031)
- [Q068 · What is a strict mode in javascript](#q068)
- [Q069 · Why do you need strict mode](#q069)
- [Q070 · How do you declare strict mode](#q070)
- [Q082 · What are the differences between undeclared and undefined variables](#q082)
- [Q083 · What are global variables](#q083)
- [Q084 · What are the problems with global variables](#q084)
- [Q139 · How do you assign default values to variables](#q139)
- [Q147 · What are the benefits of keeping declarations at the top](#q147)
- [Q148 · What are the benefits of initializing variables](#q148)
- [Q217 · What is the precedence order between local and global variables](#q217)
- [Q304 · Why do you need to avoid with statement](#q304)
- [Q308 · Can I redeclare let and const variables](#q308)
- [Q309 · Does the `const` variable make the value immutable](#q309)
- [Q436 · What is global execution context?](#q436)
- [Q437 · What is function execution context?](#q437)
- [Q441 · What is an environment record?](#q441)
- [Q455 · What are the phases of execution context?](#q455)
- [Q468 · What is Lexical Scope?](#q468)
- [Q473 · What is globalThis, and what is the importance of it?](#q473)
- [Q476 · What are shadowing and illegal shadowing?](#q476)

<a id="q018"></a>

## Q018 · What is the purpose of the let keyword

The `let` keyword in JavaScript is used to declare a **block-scoped local variable**. This means that variables declared with `let` are only accessible within the block, statement, or expression where they are defined. This is a significant improvement over the older `var` keyword, which is function-scoped (or globally-scoped if declared outside a function), and does not respect block-level scoping.

#### Key Features of `let`:
- **Block Scope:** The variable exists only within the nearest enclosing block (e.g., inside an `{}` pair).
- **No Hoisting Issues:** While `let` declarations are hoisted, they are not initialized until the code defining them is executed. Accessing them before declaration results in a ReferenceError (temporal dead zone).
- **No Redeclaration:** The same variable cannot be declared twice in the same scope with `let`.

#### Example:

```javascript
let counter = 30;
if (counter === 30) {
  let counter = 31;
  console.log(counter); // Output: 31 (block-scoped variable inside if-block)
}
console.log(counter); // Output: 30 (outer variable, unaffected by inner block)
```

In this example, the `counter` inside the `if` block is a separate variable from the one outside. The `let` keyword ensures that both have their own distinct scope.

In summary, you need to use `let` when you want variables to be limited to the block in which they are defined, preventing accidental overwrites and bugs related to variable scope.

[Back to contents](#contents)

<a id="q019"></a>

## Q019 · What is the difference between let and var

You can list out the differences in a tabular format

| var                                                            | let                                           |
| -------------------------------------------------------------- | --------------------------------------------- |
| It has been available from the beginning of JavaScript         | Introduced as part of ES6                     |
| It has function scope                                          | It has block scope                            |
| Variable declaration will be hoisted, initialized as undefined | Hoisted but not initialized                   |
| It is possible to re-declare the variable in the same scope    | It is not possible to re-declare the variable |

Let's take an example to see the difference,

```javascript
function userDetails(username) {
  if (username) {
    console.log(salary); // undefined due to hoisting
    console.log(age); // ReferenceError: Cannot access 'age' before initialization
    let age = 30;
    var salary = 10000;
  }
  console.log(salary); //10000 (accessible due to function scope)
  console.log(age); //error: age is not defined(due to block scope)
}
userDetails("John");
```

[Back to contents](#contents)

<a id="q020"></a>

## Q020 · What is the reason to choose the name let as a keyword

The keyword `let` was chosen because it originates from mathematical notation, where "let" is used to introduce new variables (for example, "let x = 5"). This term was adopted by several early programming languages such as Scheme and BASIC, establishing a tradition in computer science. JavaScript follows this convention by using `let` to declare variables with block scope, providing a modern alternative to `var`. The choice helps make the language more familiar to programmers coming from other languages and aligns with the mathematical practice of variable assignment.

[Back to contents](#contents)

<a id="q021"></a>

## Q021 · How do you redeclare variables in a switch block without an error

When you try to redeclare variables using `let` or `const` in multiple `case` clauses of a `switch` statement, you will get a SyntaxError. This happens because, in JavaScript, all `case` clauses within a `switch` statement share the same block scope. For example:

```javascript
let counter = 1;
switch (x) {
  case 0:
    let name;
    break;
  case 1:
    let name; // SyntaxError: Identifier 'name' has already been declared
    break;
}
```

To avoid this error, you can create a new block scope within each `case` clause by wrapping the code in curly braces `{}`. This way, each `let` or `const` declaration is scoped only to that block, and redeclaration errors are avoided:

```javascript
let counter = 1;
switch (x) {
  case 0: {
    let name;
    // code for case 0
    break;
  }
  case 1: {
    let name; // No SyntaxError
    // code for case 1
    break;
  }
}
```

That means, to safely redeclare variables in different cases of a switch statement, wrap each case’s code in its own block using curly braces. This ensures each variable declaration is scoped to its specific case block.

[Back to contents](#contents)

<a id="q022"></a>

## Q022 · What is the Temporal Dead Zone

The **Temporal Dead Zone (TDZ)** refers to the period between the start of a block and the point where a variable declared with `let` or `const` is initialized. During this time, the variable exists in scope but **cannot be accessed**, and attempting to do so results in a `ReferenceError`.

This behavior is part of **JavaScript's ES6 (ECMAScript 2015)** specification and applies **only to variables declared with `let` and `const`**, not `var`. Variables declared with `var` are **hoisted** and initialized with `undefined`, so accessing them before the declaration does not throw an error, though it can lead to unexpected results.

#### Example

```javascript
function someMethod() {
    console.log(counter1); // Output: undefined (due to var hoisting)
    console.log(counter2); // Throws ReferenceError (TDZ for let)

    var counter1 = 1;
    let counter2 = 2;
}
```

[Back to contents](#contents)

<a id="q026"></a>

## Q026 · What is Hoisting

Hoisting is JavaScript's default behavior where **variable and function declarations** are moved to the top of their scope before code execution. This means you can access certain variables and functions even before they are defined in the code.


Example of variable hoisting:

```js
console.log(message); // Output: undefined
var message = "The variable has been hoisted";
```

```js
var message;
console.log(message); // undefined
message = "The variable has been hoisted";
```

Example of function hoisting:

```js
message("Good morning"); // Output: Good morning

function message(name) {
  console.log(name);
}
```

Because of hoisting, functions can be used before they are declared.

[Back to contents](#contents)

<a id="q031"></a>

## Q031 · What is scope in javascript

Scope is the accessibility of variables, functions, and objects in some particular part of your code during runtime. In other words, scope determines the visibility of variables and other resources in areas of your code.

[Back to contents](#contents)

<a id="q068"></a>

## Q068 · What is a strict mode in javascript

JavaScript’s "use strict" directive is used to opt into a stricter parsing and error-handling mode for your scripts or functions. It helps catch common bugs, makes your code more secure, and prepares it for future versions of JavaScript.

Strict Mode is a new feature in ECMAScript 5 that allows you to place a program, or a function, in a “strict” operating context. This way it prevents certain actions from being taken and throws more exceptions. The literal expression `"use strict";` instructs the browser to use the javascript code in the Strict mode. This also enables block-scoped variables.

[Back to contents](#contents)

<a id="q069"></a>

## Q069 · Why do you need strict mode

Strict mode is useful to write "secure" JavaScript by notifying "bad syntax" into real errors. For example, it eliminates accidentally creating a global variable by throwing an error and also throws an error for assignment to a non-writable property, a getter-only property, a non-existing property, a non-existing variable, or a non-existing object.

[Back to contents](#contents)

<a id="q070"></a>

## Q070 · How do you declare strict mode

The strict mode is declared by adding "use strict"; to the beginning of a script or a function.
If declared at the beginning of a script, it has global scope.

```javascript
"use strict";
x = 3.14; // This will cause an error because x is not declared
```

and if you declare inside a function, it has local scope

```javascript
x = 3.14; // This will not cause an error.
myFunction();

function myFunction() {
  "use strict";
  y = 3.14; // This will cause an error
}
```

[Back to contents](#contents)

<a id="q082"></a>

## Q082 · What are the differences between undeclared and undefined variables

Below are the major differences between undeclared(not defined) and undefined variables,

| undeclared                                                                                  | undefined                                                                              |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| These variables do not exist in a program and are not declared                              | These variables declared in the program but have not assigned any value                |
| If you try to read the value of an undeclared variable, then a runtime error is encountered | If you try to read the value of an undefined variable, an undefined value is returned. |

```javascript
var a;
a; // yields undefined

b; // Throws runtime error like "Uncaught ReferenceError: b is not defined"
```
This can be confusing, because it says `not defined` instead of `not declared` (Chrome)

[Back to contents](#contents)

<a id="q083"></a>

## Q083 · What are global variables

Global variables are those that are available throughout the length of the code without any scope. The var keyword is used to declare a local variable but if you omit it then it will become global variable

```javascript
msg = "Hello"; // var is missing, it becomes global variable
```

[Back to contents](#contents)

<a id="q084"></a>

## Q084 · What are the problems with global variables

The problem with global variables is the conflict of variable names of local and global scope. It is also difficult to debug and test the code that relies on global variables.

[Back to contents](#contents)

<a id="q139"></a>

## Q139 · How do you assign default values to variables

You can use the logical or operator `||` in an assignment expression to provide a default value. The syntax looks like as below,

```javascript
var a = b || c;
```

As per the above expression, variable 'a 'will get the value of 'c' only if 'b' is falsy (if is null, false, undefined, 0, empty string, or NaN), otherwise 'a' will get the value of 'b'.

[Back to contents](#contents)

<a id="q147"></a>

## Q147 · What are the benefits of keeping declarations at the top

It is recommended to keep all declarations at the top of each script or function. The benefits of doing this are,

1. Gives cleaner code
2. It provides a single place to look for local variables
3. Easy to avoid unwanted global variables
4. It reduces the possibility of unwanted re-declarations

[Back to contents](#contents)

<a id="q148"></a>

## Q148 · What are the benefits of initializing variables

It is recommended to initialize variables because of the below benefits,

1. It gives cleaner code
2. It provides a single place to initialize variables
3. Avoid undefined values in the code

[Back to contents](#contents)

<a id="q217"></a>

## Q217 · What is the precedence order between local and global variables

A local variable takes precedence over a global variable with the same name. Let's see this behavior in an example.

```javascript
var msg = "Good morning";
function greeting() {
  msg = "Good Evening";
  console.log(msg); // Good Evening
}
greeting();
```

[Back to contents](#contents)

<a id="q304"></a>

## Q304 · Why do you need to avoid with statement

JavaScript's with statement was intended to provide a shorthand for writing recurring accesses to objects. So it can help reduce file size by reducing the need to repeat a lengthy object reference without performance penalty. Let's take an example where it is used to avoid redundancy when accessing an object several times.

```javascript
a.b.c.greeting = "welcome";
a.b.c.age = 32;
```

Using `with` it turns this into:

```javascript
with (a.b.c) {
  greeting = "welcome";
  age = 32;
}
```

But this `with` statement creates performance problems since one cannot predict whether an argument will refer to a real variable or to a property inside the with argument.

[Back to contents](#contents)

<a id="q308"></a>

## Q308 · Can I redeclare let and const variables

No, you cannot redeclare let and const variables. If you do, it throws below error

```bash
Uncaught SyntaxError: Identifier 'someVariable' has already been declared
```

**Explanation:** The variable declaration with `var` keyword refers to a function scope and the variable is treated as if it were declared at the top of the enclosing scope due to hoisting feature. So all the multiple declarations contributing to the same hoisted variable without any error. Let's take an example of re-declaring variables in the same scope for both var and let/const variables.

```javascript
var name = "John";
function myFunc() {
  var name = "Nick";
  var name = "Abraham"; // Re-assigned in the same function block
  alert(name); // Abraham
}
myFunc();
alert(name); // John
```

The block-scoped multi-declaration throws syntax error,

```javascript
let name = "John";
function myFunc() {
  let name = "Nick";
  let name = "Abraham"; // Uncaught SyntaxError: Identifier 'name' has already been declared
  alert(name);
}

myFunc();
alert(name);
```

[Back to contents](#contents)

<a id="q309"></a>

## Q309 · Does the `const` variable make the value immutable

No, the `const` variable doesn't make the value immutable. But it disallows subsequent assignments(i.e, You can declare with assignment but can't assign another value later)

```javascript
const userList = [];
userList.push("John"); // Can mutate even though it can't re-assign
console.log(userList); // ['John']
```

[Back to contents](#contents)

<a id="q436"></a>

## Q436 · What is global execution context?

The global execution context is the default or first execution context that is created by the JavaScript engine before any code is executed(i.e, when the file first loads in the browser). All the global code that is not inside a function or object will be executed inside this global execution context. Since JS engine is single threaded there will be only one global environment and there will be only one global execution context.

For example, the below code other than code inside any function or object is executed inside the global execution context.

```javascript
var x = 10;

function A() {
  console.log("Start function A");

  function B() {
    console.log("In function B");
  }

  B();
}

A();

console.log("GlobalContext");
```

[Back to contents](#contents)

<a id="q437"></a>

## Q437 · What is function execution context?

Whenever a function is invoked, the JavaScript engine creates a different type of Execution Context known as a Function Execution Context (FEC) within the Global Execution Context (GEC) to evaluate and execute the code within that function.

[Back to contents](#contents)

<a id="q441"></a>

## Q441 · What is an environment record?

According to ECMAScript specification 262 (9.1):

> [Environment Record](https://262.ecma-international.org/12.0/#sec-environment-records) is a specification type used to define the association of Identifiers to specific variables and functions, based upon the lexical nesting structure of ECMAScript code.

Usually an Environment Record is associated with some specific syntactic structure of ECMAScript code such as a FunctionDeclaration, a BlockStatement, or a Catch clause of a TryStatement.

Each time such code is evaluated, a new Environment Record is created to record the identifier bindings that are created by that code.

[Back to contents](#contents)

<a id="q455"></a>

## Q455 · What are the phases of execution context?

The execution context in JavaScript is a data structure that stores the information necessary for executing a piece of code. It includes the code itself, the values of the variables used in the code, and the scope chain. The scope chain is a list of objects that are used to resolve variable names.

The execution context has two phases:

- Creation phase: In this phase, the JavaScript engine creates the execution context and sets up the script's environment. This includes creating the variable object and the scope chain.
- Execution phase: In this phase, the JavaScript engine executes the code in the execution context. This includes evaluating expressions, assigning values to variables, and calling functions.

The execution context is created when a function is called. The function's code is then executed in the execution context. When the function returns, the execution context is destroyed.

[Back to contents](#contents)

<a id="q468"></a>

## Q468 · What is Lexical Scope?

Lexical scope is the ability for a function scope to access variables from the parent scope.

```js
<script>
        function x(){
          var a=10;
          function y(){
              console.log(a); // will print a , because of lexical scope, it will first look 'a' in
          //its local memory space and then in its parent functions memory space
          }
          y();
      }
      x();
</script>
```

[Back to contents](#contents)

<a id="q473"></a>

## Q473 · What is globalThis, and what is the importance of it?

Nowadays JavaScript language is used in a wide variety of environments and each environment has its own object model. Due to this fact, there are different ways(syntax) to access the global object.

1. In web browser, the global object is accessible via `window`, `self`, or `frames`.
2. In Node environment, you have to use `global`.
3. In Web workers, the global object is available through `self`.

The `globalThis` property provides a standard way of accessing the global object without writing various code snippet to support multiple environments. For example, the global object retuned from multiple environments as shown below,

```javascript
//1. browser environment
console.log(globalThis); // => Window {...}

//2. node.js environment
console.log(globalThis); // => Object [global] {...}

//3. web worker environment
console.log(globalThis); // => DedicatedWorkerGlobalScope {...}
```

[Back to contents](#contents)

<a id="q476"></a>

## Q476 · What are shadowing and illegal shadowing?

Both **shadowing** and **illegal shadowing** refer to how variable names can "hide" or override others within nested scopes.

**Shadowing** occurs when a variable declared within a certain scope (like a function or block) has the same name as a variable declared in an outer scope. The inner variable shadows the outer one — meaning, the inner variable takes precedence in its own scope.

Let's take an example where the inner `a` inside `func()` shadows the outer variable `a`.

 ```javascript
 let a = 10;

 function func() {
   let a = 20; // Shadows the outer 'a'
   console.log(a); // 20
 }

 func();
 console.log(a); // 10
 ```

**Illegal shadowing** in JavaScript refers to a syntax error that happens when you try to declare a block-scoped variable (`let` or `const`) with the same name as a variable declared using `var` in the same or an overlapping scope.

For example, if you declare both block-scoped variable and function scoped variable using the same name inside a function causes an illegal shadowing.

 ```javascript
 function test() {
   var a = 10;
   let a = 20; // SyntaxError: Identifier 'a' has already been declared
 }
 ```

 As an another example, if you declare a variable with `let` or `const` in an outer scope, and then try to redeclare it with `var` inside a nested block, JavaScript throws an error — even though `var` is supposed to be function-scoped. Since the var appears in a block, it ends up trying to overwrite the `let` in the outer scope, which causes a conflict.

 ```javascript
 let a = 10;
 {
   var a = 20; // SyntaxError: Identifier 'a' has already been declared
   console.log(a);
 }
 ```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
