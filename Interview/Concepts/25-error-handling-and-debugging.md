# Error handling and debugging

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q077 · What is eval](#q077)
- [Q094 · What are the tools or techniques used for debugging JavaScript code](#q094)
- [Q155 · Is it recommended to use eval](#q155)
- [Q165 · What is a debugger statement](#q165)
- [Q166 · What is the purpose of breakpoints in debugging](#q166)
- [Q211 · What is the purpose of uneval](#q211)
- [Q215 · What is the difference between uneval and eval](#q215)
- [Q228 · What is an error object](#q228)
- [Q229 · When do you get a syntax error](#q229)
- [Q230 · What are the different error names from error object](#q230)
- [Q231 · What are the various statements in error handling](#q231)
- [Q340 · What is the purpose of Error object](#q340)
- [Q341 · What is the purpose of EvalError object](#q341)
- [Q342 · What are the list of cases error thrown from non-strict mode to strict mode](#q342)
- [Q372 · What are the placeholders from console object](#q372)
- [Q373 · Is it possible to add CSS to console messages](#q373)
- [Q374 · What is the purpose of dir method of console object](#q374)
- [Q375 · Is it possible to debug HTML elements in console](#q375)
- [Q376 · How do you display data in a tabular format using console object](#q376)
- [Q428 · How do style the console output using CSS?](#q428)
- [Q430 · How do you group and nest console output?](#q430)
- [Q504 · What are the performance implications of using try-catch in JavaScript?](#q504)
- [Q506 · How do you implement a custom error class in JavaScript?](#q506)

<a id="q077"></a>

## Q077 · What is eval

The eval() function evaluates JavaScript code represented as a string. The string can be a JavaScript expression, variable, statement, or sequence of statements.

```javascript
console.log(eval("1 + 2")); //  3
```

[Back to contents](#contents)

<a id="q094"></a>

## Q094 · What are the tools or techniques used for debugging JavaScript code

You can use below tools or techniques for debugging javascript

1. Chrome Devtools
2. debugger statement
3. Good old console.log statement

[Back to contents](#contents)

<a id="q155"></a>

## Q155 · Is it recommended to use eval

No, it allows arbitrary code to be run which causes a security problem. As we know that the eval() function is used to run text as code. In most of the cases, it should not be necessary to use it.

[Back to contents](#contents)

<a id="q165"></a>

## Q165 · What is a debugger statement

The debugger statement invokes any available debugging functionality, such as setting a breakpoint. If no debugging functionality is available, this statement has no effect.
For example, in the below function a debugger statement has been inserted. So
execution is paused at the debugger statement just like a breakpoint in the script source.

```javascript
function getProfile() {
  // code goes here
  debugger;
  // code goes here
}
```

[Back to contents](#contents)

<a id="q166"></a>

## Q166 · What is the purpose of breakpoints in debugging

You can set breakpoints in the javascript code once the debugger statement is executed and the debugger window pops up. At each breakpoint, javascript will stop executing, and let you examine the JavaScript values. After examining values, you can resume the execution of code using the play button.

[Back to contents](#contents)

<a id="q211"></a>

## Q211 · What is the purpose of uneval

The `uneval()` is an builtin function which is used to create a string representation of the source code of an Object. It is a top-level function and is not associated with any object. Let's see the below example to know more about it's functionality,

```javascript
var a = 1;
uneval(a); // returns a String containing 1
uneval(function user() {}); // returns "(function user(){})"
```

The `uneval()` function has been deprecated. It is recommended to use `toString()` for functions and `JSON.stringify()` for other cases.

```javascript
function user() {}
console.log(user.toString()); // returns "(function user(){})"
```

[Back to contents](#contents)

<a id="q215"></a>

## Q215 · What is the difference between uneval and eval

The `uneval` function returns the source of a given object; whereas the `eval` function does the opposite, by evaluating that source code in a different memory area. Let's see an example to clarify the difference,

```javascript
var msg = uneval(function greeting() {
  return "Hello, Good morning";
});
var greeting = eval(msg);
greeting(); // returns "Hello, Good morning"
```

[Back to contents](#contents)

<a id="q228"></a>

## Q228 · What is an error object

An error object is a built in error object that provides error information when an error occurs. It has two properties: name and message. For example, the below function logs error details,

```javascript
try {
  greeting("Welcome");
} catch (err) {
  console.log(err.name + "<br>" + err.message);
}
```

[Back to contents](#contents)

<a id="q229"></a>

## Q229 · When do you get a syntax error

A SyntaxError is thrown if you try to evaluate code with a syntax error. For example, the below missing quote for the function parameter throws a syntax error

```javascript
try {
  eval("greeting('welcome)"); // Missing ' will produce an error
} catch (err) {
  console.log(err.name);
}
```

[Back to contents](#contents)

<a id="q230"></a>

## Q230 · What are the different error names from error object

There are 7 different types of error names returned from error object,
| Error Name | Description |
|---- | ---------
| `AggregateError` | An error indicating that multiple errors occurred |
| `EvalError` | An error has occurred in the eval() function |
| `RangeError` | An error has occurred with a number "out of range" |
| `ReferenceError` | An error due to an illegal reference|
| `SyntaxError` | An error due to a syntax error|
| `TypeError` | An error due to a type error |
| `URIError` | An error due to encodeURI() |

[Back to contents](#contents)

<a id="q231"></a>

## Q231 · What are the various statements in error handling

Below are the list of statements used in an error handling,

1. **try:** This statement is used to test a block of code for errors
2. **catch:** This statement is used to handle the error
3. **throw:** This statement is used to create custom errors.
4. **finally:** This statement is used to execute code after try and catch regardless of the result.

[Back to contents](#contents)

<a id="q340"></a>

## Q340 · What is the purpose of Error object

The Error constructor creates an error object and the instances of error objects are thrown when runtime errors occur. The Error object can also be used as a base object for user-defined exceptions. The syntax of error object would be as below,

```javascript
new Error([message[, fileName[, lineNumber]]])
```

You can throw user defined exceptions or errors using Error object in try...catch block as below,

```javascript
try {
  if (withdraw > balance)
    throw new Error("Oops! You don't have enough balance");
} catch (e) {
  console.log(e.name + ": " + e.message);
}
```

[Back to contents](#contents)

<a id="q341"></a>

## Q341 · What is the purpose of EvalError object

The EvalError object indicates an error regarding the global `eval()` function. Even though this exception is not thrown by JavaScript anymore, the EvalError object remains for compatibility. The syntax of this expression would be as below,

```javascript
new EvalError([message[, fileName[, lineNumber]]])
```

You can throw EvalError with in try...catch block as below,

```javascript
try {
  throw new EvalError('Eval function error', 'someFile.js', 100);
} catch (e) {
  console.log(e.message, e.name, e.fileName);              // "Eval function error", "EvalError", "someFile.js"
```

[Back to contents](#contents)

<a id="q342"></a>

## Q342 · What are the list of cases error thrown from non-strict mode to strict mode

When you apply 'use strict'; syntax, some of the below cases will throw a SyntaxError before executing the script

1. When you use Octal syntax

```javascript
var n = 022;
```

2. Using `with` statement
3. When you use delete operator on a variable name
4. Using eval or arguments as variable or function argument name
5. When you use newly reserved keywords
6. When you declare a function in a block and access it from outside of the block

```javascript
if (someCondition) {
  function f() {}
}
f(); // ReferenceError: f is not defined
```

Hence, the errors from above cases are helpful to avoid errors in development/production environments.

[Back to contents](#contents)

<a id="q372"></a>

## Q372 · What are the placeholders from console object

Below are the list of placeholders available from console object,

1. %o — It takes an object,
2. %s — It takes a string,
3. %d — It is used for a decimal or integer
   These placeholders can be represented in the console.log as below

```javascript
const user = { name: "John", id: 1, city: "Delhi" };
console.log(
  "Hello %s, your details %o are available in the object form",
  "John",
  user
); // Hello John, your details {name: "John", id: 1, city: "Delhi"} are available in object
```

[Back to contents](#contents)

<a id="q373"></a>

## Q373 · Is it possible to add CSS to console messages

Yes, you can apply CSS styles to console messages similar to html text on the web page.

```javascript
console.log(
  "%c The text has blue color, with large font and red background",
  "color: blue; font-size: x-large; background: red"
);
```

The text will be displayed as below,
![Screenshot](../images/console-css.png)

**Note:** All CSS styles can be applied to console messages.

[Back to contents](#contents)

<a id="q374"></a>

## Q374 · What is the purpose of dir method of console object

The `console.dir()` is used to display an interactive list of the properties of the specified JavaScript object as JSON.

```javascript
const user = { name: "John", id: 1, city: "Delhi" };
console.dir(user);
```

The user object displayed in JSON representation
![Screenshot](../images/console-dir.png)

[Back to contents](#contents)

<a id="q375"></a>

## Q375 · Is it possible to debug HTML elements in console

Yes, it is possible to get and debug HTML elements in the console just like inspecting elements.

```javascript
const element = document.getElementsByTagName("body")[0];
console.log(element);
```

It prints the HTML element in the console,

![Screenshot](../images/console-html.png)

[Back to contents](#contents)

<a id="q376"></a>

## Q376 · How do you display data in a tabular format using console object

The `console.table()` is used to display data in the console in a tabular format to visualize complex arrays or objects.

```js
const users = [
  { name: "John", id: 1, city: "Delhi" },
  { name: "Max", id: 2, city: "London" },
  { name: "Rod", id: 3, city: "Paris" },
];
console.table(users);
```

The data visualized in a table format,

![Screenshot](../images/console-table.png)
**Not:** Remember that `console.table()` is not supported in IE.

[Back to contents](#contents)

<a id="q428"></a>

## Q428 · How do style the console output using CSS?

You can add CSS styling to the console output using the CSS format content specifier %c. The console string message can be appended after the specifier and CSS style in another argument. Let's print the red color text using console.log and CSS specifier as below,

```js
console.log("%cThis is a red text", "color:red");
```

It is also possible to add more styles for the content. For example, the font-size can be modified for the above text

```js
console.log(
  "%cThis is a red text with bigger font",
  "color:red; font-size:20px"
);
```

[Back to contents](#contents)

<a id="q430"></a>

## Q430 · How do you group and nest console output?

The `console.group()` can be used to group related log messages to be able to easily read the logs and use console.groupEnd()to close the group. Along with this, you can also nest groups which allows to output message in hierarchical manner.

For example, if you’re logging a user’s details:

```js
console.group("User Details");
console.log("name: Sudheer Jonna");
console.log("job: Software Developer");

// Nested Group
console.group("Address");
console.log("Street: Commonwealth");
console.log("City: Los Angeles");
console.log("State: California");

// Close nested group
console.groupEnd();

// Close outer group
console.groupEnd();
```

You can also use `console.groupCollapsed()` instead of `console.group()` if you want the groups to be collapsed by default.

[Back to contents](#contents)

<a id="q504"></a>

## Q504 · What are the performance implications of using try-catch in JavaScript?

Try-catch blocks have performance implications, especially when used in hot code paths or when exceptions are frequently thrown.

**Performance impact:**
```javascript
// Slower - try-catch in a tight loop
function sumWithTryCatch(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    try {
      sum += arr[i];
    } catch (e) {
      // Handle error
    }
  }
  return sum;
}

// Faster - try-catch outside the loop
function sumOptimized(arr) {
  let sum = 0;
  try {
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
  } catch (e) {
    // Handle error
  }
  return sum;
}
```

**De-optimization issues:**
```javascript
// This function may not be optimized by V8
function deoptimized() {
  try {
    // Code here
  } catch (e) {
    // Accessing 'e' can prevent optimizations
    console.log(e);
  }
}

// Better approach
function optimized() {
  try {
    // Code here
  } catch (e) {
    handleError(e); // Move to separate function
  }
}

function handleError(error) {
  console.log(error);
}
```

**Best practices:**

1. **Use validation instead of try-catch when possible:**
   ```javascript
   // Avoid
   try {
     const value = obj.prop.nested.value;
   } catch (e) {
     // Handle error
   }

   // Prefer
   const value = obj?.prop?.nested?.value;
   ```

2. **Minimize try-catch scope:**
   ```javascript
   // Bad - wrapping too much
   try {
     const data = fetchData();
     const processed = processData(data);
     const validated = validateData(processed);
     saveData(validated);
   } catch (e) {}

   // Good - only wrap risky operations
   const data = fetchData();
   const processed = processData(data);
   const validated = validateData(processed);
   try {
     saveData(validated);
   } catch (e) {
     handleSaveError(e);
   }
   ```

3. **Avoid using exceptions for flow control:**
   ```javascript
   // Bad - using exceptions for control flow
   function findUser(id) {
     try {
       return users[id];
     } catch {
       return null;
     }
   }

   // Good - use conditional logic
   function findUser(id) {
     return users[id] || null;
   }
   ```

**Note:** Modern JavaScript engines have improved try-catch performance significantly, but it's still important to use them judiciously in performance-critical code.

[Back to contents](#contents)

<a id="q506"></a>

## Q506 · How do you implement a custom error class in JavaScript?

Custom error classes allow you to create specific error types with additional properties and methods, making error handling more precise.

**Basic custom error:**
```javascript
class CustomError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CustomError';
  }
}

throw new CustomError('Something went wrong');
```

**Error with additional properties:**
```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
    this.timestamp = new Date();
  }
}

try {
  throw new ValidationError('Invalid email', 'email');
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`${error.field}: ${error.message}`);
    // email: Invalid email
  }
}
```

**HTTP error class:**
```javascript
class HTTPError extends Error {
  constructor(message, status, response) {
    super(message);
    this.name = 'HTTPError';
    this.status = status;
    this.response = response;
  }

  get isClientError() {
    return this.status >= 400 && this.status < 500;
  }

  get isServerError() {
    return this.status >= 500;
  }
}

async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new HTTPError(
      'Failed to fetch',
      response.status,
      await response.json()
    );
  }
  return response.json();
}

try {
  await fetchData('/api/users');
} catch (error) {
  if (error instanceof HTTPError && error.isClientError) {
    console.log('Client error:', error.message);
  }
}
```

**Error factory pattern:**
```javascript
class AppError extends Error {
  constructor(message, code, metadata = {}) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.metadata = metadata;
  }

  static badRequest(message, metadata) {
    return new AppError(message, 'BAD_REQUEST', metadata);
  }

  static notFound(resource) {
    return new AppError(
      `${resource} not found`,
      'NOT_FOUND',
      { resource }
    );
  }

  static unauthorized(message) {
    return new AppError(message, 'UNAUTHORIZED');
  }
}

throw AppError.notFound('User');
throw AppError.badRequest('Invalid input', { field: 'email' });
```

**Error with stack trace customization:**
```javascript
class DatabaseError extends Error {
  constructor(message, query) {
    super(message);
    this.name = 'DatabaseError';
    this.query = query;

    // Maintain proper stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, DatabaseError);
    }
  }
}
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
