# Callbacks, promises and async functions

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q052 · What is a promise](#q052)
- [Q053 · Why do you need a promise](#q053)
- [Q054 · Explain the three states of promise](#q054)
- [Q055 · What is a callback function](#q055)
- [Q056 · Why do we need callbacks](#q056)
- [Q057 · What is a callback hell](#q057)
- [Q062 · What are the main rules of promise](#q062)
- [Q063 · What is callback in callback](#q063)
- [Q064 · What is promise chaining](#q064)
- [Q065 · What is promise.all](#q065)
- [Q066 · Does Promise.all() cancel the other Promises?](#q066)
- [Q066a · What is the difference between `return` and `return await` in async functions](#q066a)
- [Q067 · What is the purpose of the race method in promise](#q067)
- [Q095 · What are the pros and cons of promises over callbacks](#q095)
- [Q386 · What are the different ways to deal with Asynchronous Code](#q386)
- [Q411 · What is an async function](#q411)
- [Q412 · How do you prevent promises swallowing errors](#q412)
- [Q416 · How do you check an object is a promise or not](#q416)
- [Q427 · What is the easiest way to ignore promise errors?](#q427)
- [Q452 · How to use await outside of async function prior to ES2022?](#q452)
- [Q480 · What is Promise.any and when should it be used?](#q480)
- [Q503 · How does Promise.allSettled() differ from Promise.all()?](#q503)

<a id="q052"></a>

## Q052 · What is a promise

A **Promise** is a JavaScript object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It acts as a placeholder for a value that may not be available yet but will be resolved in the future.

A Promise can be in one of **three states**:
- `pending`: Initial state, neither fulfilled nor rejected.
- `fulfilled`: The operation completed successfully.
- `rejected`: The operation failed (e.g., due to a network error).


#### Promise Syntax

```javascript
const promise = new Promise(function (resolve, reject) {
  // Perform async operation
});
```
#### Example: Creating and Using a Promise
```javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("I'm a Promise!");
  }, 5000);
});

promise
  .then((value) => console.log(value)) // Logs after 5 seconds: "I'm a Promise!"
  .catch((error) => console.error(error))  // Handles any rejection
  .finally(() => console.log("Done"));     // Runs regardless of success or failure
```
In the above example:

*   A `Promise` is created to handle an asynchronous operation with `resolve` and `reject` callbacks.
*   The `setTimeout` resolves the promise with a value after 5 seconds.
*   `.then()`, `.catch()`, and `.finally()` are used to handle success, errors, and cleanup respectively.

The action flow of a promise will be as below,

![Screenshot](../images/promises.png)

[Back to contents](#contents)

<a id="q053"></a>

## Q053 · Why do you need a promise

Promises are **used to handle asynchronous operations**, especially in languages like JavaScript, which often work with non-blocking operations such as network requests, file I/O, and timers. When an operation is asynchronous, it doesn't immediately return a result; instead, it works in the background and provides the result later. Handling this in a clean, organized way can be difficult without a structured approach.

Promises are used to:

1.  **Handle asynchronous operations**.
2.  **Provide a cleaner alternative to callbacks**.
3.  **Avoid callback hell**.
4.  **Make code more readable and maintainable**.

[Back to contents](#contents)

<a id="q054"></a>

## Q054 · Explain the three states of promise

Promises have three states:

1. **Pending:** This is an initial state of the Promise before an operation begins
2. **Fulfilled:** This state indicates that the specified operation was completed.
3. **Rejected:** This state indicates that the operation did not complete. In this case an error value will be thrown.

[Back to contents](#contents)

<a id="q055"></a>

## Q055 · What is a callback function

A callback function is a function passed into another function as an argument. This function is invoked inside the outer function to complete an action.
Let's take a simple example of how to use callback function

```javascript
function callbackFunction(name) {
  console.log("Hello " + name);
}

function outerFunction(callback) {
  let name = prompt("Please enter your name.");
  callback(name);
}

outerFunction(callbackFunction);
```

[Back to contents](#contents)

<a id="q056"></a>

## Q056 · Why do we need callbacks

The callbacks are needed because javascript is an event driven language. That means instead of waiting for a response, javascript will keep executing while listening for other events.
Let's take an example with the first function invoking an API call(simulated by setTimeout) and the next function which logs the message.

```javascript
function firstFunction() {
  // Simulate a code delay
  setTimeout(function () {
    console.log("First function called");
  }, 1000);
}
function secondFunction() {
  console.log("Second function called");
}
firstFunction();
secondFunction();

// Output:
// Second function called
// First function called
```

As observed from the output, javascript didn't wait for the response of the first function and the remaining code block got executed. So callbacks are used in a way to make sure that certain code doesn’t execute until the other code finishes execution.

[Back to contents](#contents)

<a id="q057"></a>

## Q057 · What is a callback hell

Callback Hell is an anti-pattern with multiple nested callbacks which makes code hard to read and debug when dealing with asynchronous logic. The callback hell looks like below,

```javascript
async1(function(){
    async2(function(){
        async3(function(){
            async4(function(){
                ....
            });
        });
    });
});
```

[Back to contents](#contents)

<a id="q062"></a>

## Q062 · What are the main rules of promise

A promise must follow a specific set of rules:

1. A promise is an object that supplies a standard-compliant `.then()` method
2. A pending promise may transition into either fulfilled or rejected state
3. A fulfilled or rejected promise is settled and it must not transition into any other state.
4. Once a promise is settled, the value must not change.

[Back to contents](#contents)

<a id="q063"></a>

## Q063 · What is callback in callback

You can nest one callback inside in another callback to execute the actions sequentially one by one. This is known as callbacks in callbacks. Beware, too many levels of nesting lead to [Callback hell](#q057)

```javascript
loadScript("/script1.js", function (script) {
  console.log("first script is loaded");

  loadScript("/script2.js", function (script) {
    console.log("second script is loaded");

    loadScript("/script3.js", function (script) {
      console.log("third script is loaded");
      // after all scripts are loaded
    });
  });
});
```

[Back to contents](#contents)

<a id="q064"></a>

## Q064 · What is promise chaining

The process of executing a sequence of asynchronous tasks one after another using promises is known as Promise chaining. Let's take an example of promise chaining for calculating the final result,

```javascript
new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
})
  .then(function (result) {
    console.log(result); // 1
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 2
    return result * 3;
  })
  .then(function (result) {
    console.log(result); // 6
    return result * 4;
  });
```

In the above handlers, the result is passed to the chain of .then() handlers with the below work flow,

1. The initial promise resolves in 1 second,
2. After that `.then` handler is called by logging the result(1) and then return a promise with the value of result \* 2.
3. After that the value passed to the next `.then` handler by logging the result(2) and return a promise with result \* 3.
4. Finally the value passed to the last `.then` handler by logging the result(6) and return a promise with result \* 4.

[Back to contents](#contents)

<a id="q065"></a>

## Q065 · What is promise.all

`Promise.all()` is a built-in JavaScript method used to handle multiple asynchronous operations together. It accepts an iterable of promises (usually an array) and returns a single promise that resolves only when all the input promises have successfully resolved.

If any one of the promises rejects, the whole `Promise.all()` call rejects immediately and the error is passed to the `.catch()` block. The result array contains values in the same order as the input promises, even if they finish at different times.

```javascript
const fetchUser = () => Promise.resolve({ id: 1, name: "John" });
const fetchOrders = () =>
  new Promise((resolve) => setTimeout(() => resolve([101, 102]), 200));
const fetchProfile = () => Promise.resolve("active");

Promise.all([fetchUser(), fetchOrders(), fetchProfile()])
  .then(([user, orders, status]) => {
    console.log(user); // { id: 1, name: 'John' }
    console.log(orders); // [101, 102]
    console.log(status); // 'active'
  })
  .catch((error) => {
    console.log("One of the requests failed:", error);
  });
```

Let's consider a case where one promise rejects:

```javascript
Promise.all([
  Promise.resolve("A"),
  Promise.reject(new Error("Request failed")),
  Promise.resolve("C"),
])
  .then((values) => console.log(values))
  .catch((error) => console.log(error.message)); // Request failed
```

**Key points:**

1. It waits for all promises to resolve.
2. It rejects as soon as any promise fails.
3. The output order matches the input order, not the completion order.
4. Non-promise values are treated as resolved values automatically.

`Promise.all()` is useful when you need to run multiple independent async tasks concurrently and continue only after all of them are done, such as fetching multiple API endpoints together.

[Back to contents](#contents)

<a id="q066"></a>

## Q066 · Does Promise.all() cancel the other Promises?

No. `Promise.all()` does not cancel the other promises. It only waits for all of them to finish, and if any one rejects, the overall `Promise.all()` call rejects immediately.

A JavaScript promise does not have a built-in cancel API. Once a promise starts, it keeps running unless the underlying async operation supports cancellation on its own. For example, `fetch()` supports cancellation using `AbortController`.

```javascript
const controller = new AbortController();
const signal = controller.signal;

const requestA = fetch("/api/a", { signal });
const requestB = Promise.reject(new Error("Server error"));
const requestC = fetch("/api/c", { signal });

Promise.all([requestA, requestB, requestC])
  .then((results) => console.log(results))
  .catch((error) => {
    console.log("Promise.all rejected:", error.message);
    controller.abort(); // Cancels the fetch requests still in progress
  });
```

In the example above, if `requestB` rejects, `Promise.all()` rejects, but `requestA` and `requestC` are not automatically canceled. They continue unless you explicitly abort them using the underlying API or custom logic.

**How to cancel async work:**

1. Use an API that supports cancellation, such as `fetch()` with `AbortController`.
2. For custom promises, you can add a `cancel()` method or a flag to stop work internally.
3. If the work is not cancelable, the promise cannot be truly canceled from outside.

**Note:** `Promise.all()` is about aggregation, not cancellation. It waits for all promises to settle, but it does not stop the other async operations by itself.

[Back to contents](#contents)

<a id="q066a"></a>

## Q066a · What is the difference between `return` and `return await` in async functions

In an `async` function, `return value` simply returns the value or promise. If the value is a rejected promise, the rejection is not caught by a surrounding `try/catch` unless you `await` it first.

`return await value` pauses the function until the promise settles, so a `try/catch` around it can handle errors properly.

```javascript
async function withoutAwait() {
  try {
    return Promise.reject(new Error("Something failed"));
  } catch (error) {
    console.log("This will not run");
    return "fallback";
  }
}

async function withAwait() {
  try {
    return await Promise.reject(new Error("Something failed"));
  } catch (error) {
    console.log("Caught inside the function:", error.message);
    return "fallback";
  }
}

withoutAwait().catch((err) => console.log("outside catch:", err.message));
withAwait().then((value) => console.log("withAwait result:", value));
```

Output:

```javascript
outside catch: Something failed
Caught inside the function: Something failed
withAwait result: fallback
```

In short:

- `return promise` returns the promise without waiting for it.
- `return await promise` waits for the promise and allows the surrounding `try/catch` to catch errors.

`return await` is especially useful when you want to clean up or handle the error inside the same async function before it exits.

[Back to contents](#contents)

<a id="q067"></a>

## Q067 · What is the purpose of the race method in promise

Promise.race() method will return the promise instance which is firstly resolved or rejected. Let's take an example of race() method where promise2 is resolved first

```javascript
var promise1 = new Promise(function (resolve, reject) {
  setTimeout(resolve, 500, "one");
});
var promise2 = new Promise(function (resolve, reject) {
  setTimeout(resolve, 100, "two");
});

Promise.race([promise1, promise2]).then(function (value) {
  console.log(value); // "two" // Both promises will resolve, but promise2 is faster
});
```

[Back to contents](#contents)

<a id="q095"></a>

## Q095 · What are the pros and cons of promises over callbacks

Below are the list of pros and cons of promises over callbacks,

**Pros:**

1. It avoids callback hell which is unreadable
2. Easy to write sequential asynchronous code with .then()
3. Easy to write parallel asynchronous code with Promise.all()
4. Solves some of the common problems of callbacks(call the callback too late, too early, many times and swallow errors/exceptions)

**Cons:**

5. It makes little complex code
6. You need to load a polyfill if ES6 is not supported

[Back to contents](#contents)

<a id="q386"></a>

## Q386 · What are the different ways to deal with Asynchronous Code

Below are the list of different ways to deal with Asynchronous code.

1. Callbacks
2. Promises
3. Async/await
4. Third-party libraries such as async.js,bluebird etc

[Back to contents](#contents)

<a id="q411"></a>

## Q411 · What is an async function

An async function is a function declared with the `async` keyword which enables asynchronous, promise-based behavior to be written in a cleaner style by avoiding promise chains. These functions can contain zero or more `await` expressions.

Let's take a below async function example,

```javascript
async function logger() {
  let data = await fetch("http://someapi.com/users"); // pause until fetch returns
  console.log(data);
}
logger();
```

It is basically syntax sugar over ES2015 promises and generators.

[Back to contents](#contents)

<a id="q412"></a>

## Q412 · How do you prevent promises swallowing errors

While using asynchronous code, JavaScript’s ES6 promises can make your life a lot easier without having callback pyramids and error handling on every second line. But Promises have some pitfalls and the biggest one is swallowing errors by default.

Let's say you expect to print an error to the console for all the below cases,

```javascript
Promise.resolve("promised value").then(function () {
  throw new Error("error");
});

Promise.reject("error value").catch(function () {
  throw new Error("error");
});

new Promise(function (resolve, reject) {
  throw new Error("error");
});
```

But there are many modern JavaScript environments that won't print any errors. You can fix this problem in different ways,

1. **Add catch block at the end of each chain:** You can add catch block to the end of each of your promise chains

   ```javascript
   Promise.resolve("promised value")
     .then(function () {
       throw new Error("error");
     })
     .catch(function (error) {
       console.error(error.stack);
     });
   ```

   But it is quite difficult to type for each promise chain and verbose too.

2. **Add done method:** You can replace first solution's then and catch blocks with done method

   ```javascript
   Promise.resolve("promised value").done(function () {
     throw new Error("error");
   });
   ```

   Let's say you want to fetch data using HTTP and later perform processing on the resulting data asynchronously. You can write `done` block as below,

   ```javascript
   getDataFromHttp()
     .then(function (result) {
       return processDataAsync(result);
     })
     .done(function (processed) {
       displayData(processed);
     });
   ```

   In future, if the processing library API changed to synchronous then you can remove `done` block as below,

   ```javascript
   getDataFromHttp().then(function (result) {
     return displayData(processDataAsync(result));
   });
   ```

   and then you forgot to add `done` block to `then` block leads to silent errors.

3. **Extend ES6 Promises by Bluebird:**
   Bluebird extends the ES6 Promises API to avoid the issue in the second solution. This library has a “default” onRejection handler which will print all errors from rejected Promises to stderr. After installation, you can process unhandled rejections

   ```javascript
   Promise.onPossiblyUnhandledRejection(function (error) {
     throw error;
   });
   ```

   and discard a rejection, just handle it with an empty catch

   ```javascript
   Promise.reject("error value").catch(function () {});
   ```

[Back to contents](#contents)

<a id="q416"></a>

## Q416 · How do you check an object is a promise or not

If you don't know if a value is a promise or not, wrapping the value as `Promise.resolve(value)` which returns a promise

```javascript
function isPromise(object) {
  if (Promise && Promise.resolve) {
    return Promise.resolve(object) == object;
  } else {
    throw "Promise not supported in your environment";
  }
}

var i = 1;
var promise = new Promise(function (resolve, reject) {
  resolve();
});

console.log(isPromise(i)); // false
console.log(isPromise(promise)); // true
```

Another way is to check for `.then()` handler type

```javascript
function isPromise(value) {
  return Boolean(value && typeof value.then === "function");
}
var i = 1;
var promise = new Promise(function (resolve, reject) {
  resolve();
});

console.log(isPromise(i)); // false
console.log(isPromise(promise)); // true
```

[Back to contents](#contents)

<a id="q427"></a>

## Q427 · What is the easiest way to ignore promise errors?

The easiest and safest way to ignore promise errors is void that error. This approach is ESLint friendly too.

```js
await promise.catch((e) => void e);
```

[Back to contents](#contents)

<a id="q452"></a>

## Q452 · How to use await outside of async function prior to ES2022?

Prior to ES2022, if you attempted to use an await outside of an async function resulted in a SyntaxError.

```javascript
await Promise.resolve(console.log("Hello await")); // SyntaxError: await is only valid in async function
```

But you can fix this issue with an alternative IIFE (Immediately Invoked Function Expression) to get access to the feature.

```javascript
(async function () {
  await Promise.resolve(console.log("Hello await")); // Hello await
})();
```

In ES2022, you can write top-level await without writing any hacks.

```javascript
await Promise.resolve(console.log("Hello await")); //Hello await
```

[Back to contents](#contents)

<a id="q480"></a>

## Q480 · What is Promise.any and when should it be used?

`Promise.any()` is a Promise combinator method introduced in ES2021 that takes an iterable of promises and returns a single promise that fulfills as soon as any of the input promises fulfills. It resolves with the value of the first promise that successfully resolves.

**Key Characteristics:**

1. **First Success Wins**: Returns the value of the first fulfilled promise
2. **Ignores Rejections**: Continues waiting even if some promises reject
3. **AggregateError**: Only rejects if all promises reject (with an AggregateError containing all rejection reasons)

**When to Use Promise.any():**

- **Fastest Resource**: When fetching from multiple mirrors/CDNs and you want the first successful response
- **Redundant Services**: When calling multiple redundant APIs and only need one to succeed
- **Fallback Mechanisms**: When you have primary and backup data sources

**Example:**

```javascript
// Fetching from multiple CDNs - use whichever responds first
const cdn1 = fetch('https://cdn1.example.com/data.json');
const cdn2 = fetch('https://cdn2.example.com/data.json');
const cdn3 = fetch('https://cdn3.example.com/data.json');

Promise.any([cdn1, cdn2, cdn3])
  .then(response => response.json())
  .then(data => console.log('First successful response:', data))
  .catch(error => {
    // Only if ALL promises reject
    console.error('All CDNs failed:', error.errors);
  });

// Comparison with other Promise methods:
const promises = [
  Promise.reject('Error 1'),
  Promise.resolve('Success!'),
  Promise.reject('Error 2')
];

// Promise.any() - Returns first fulfilled promise
Promise.any(promises)
  .then(value => console.log(value)); // Output: "Success!"

// Promise.race() - Returns first settled promise (fulfilled or rejected)
Promise.race(promises)
  .catch(error => console.log(error)); // Output: "Error 1"

// Promise.all() - Waits for all or fails on first rejection
Promise.all(promises)
  .catch(error => console.log(error)); // Output: "Error 1"

// Promise.allSettled() - Waits for all, never rejects
Promise.allSettled(promises)
  .then(results => console.log(results));
// Output: [
//   { status: 'rejected', reason: 'Error 1' },
//   { status: 'fulfilled', value: 'Success!' },
//   { status: 'rejected', reason: 'Error 2' }
// ]
```

[Back to contents](#contents)

<a id="q503"></a>

## Q503 · How does Promise.allSettled() differ from Promise.all()?

`Promise.allSettled()` and `Promise.all()` both handle multiple promises, but they behave differently when promises are rejected.

**Promise.all() - fails fast:**
```javascript
const promises = [
  Promise.resolve(1),
  Promise.reject('Error'),
  Promise.resolve(3)
];

Promise.all(promises)
  .then(results => console.log(results))
  .catch(error => console.log(error)); // 'Error'
// Stops at first rejection
```

**Promise.allSettled() - waits for all:**
```javascript
Promise.allSettled(promises)
  .then(results => console.log(results));
/*
[
  { status: 'fulfilled', value: 1 },
  { status: 'rejected', reason: 'Error' },
  { status: 'fulfilled', value: 3 }
]
*/
```

**Practical example - multiple API calls:**
```javascript
async function fetchUserData(userId) {
  const endpoints = [
    fetch(`/api/users/${userId}`),
    fetch(`/api/users/${userId}/posts`),
    fetch(`/api/users/${userId}/comments`)
  ];

  const results = await Promise.allSettled(endpoints);

  return {
    profile: results[0].status === 'fulfilled'
      ? await results[0].value.json()
      : null,
    posts: results[1].status === 'fulfilled'
      ? await results[1].value.json()
      : [],
    comments: results[2].status === 'fulfilled'
      ? await results[2].value.json()
      : []
  };
}
```

**Filtering settled results:**
```javascript
const results = await Promise.allSettled(promises);

const successful = results
  .filter(r => r.status === 'fulfilled')
  .map(r => r.value);

const failed = results
  .filter(r => r.status === 'rejected')
  .map(r => r.reason);

console.log(`${successful.length} succeeded, ${failed.length} failed`);
```

**When to use each:**

| Use Promise.all() when: | Use Promise.allSettled() when: |
|------------------------|-------------------------------|
| All promises must succeed | You need all results regardless of status |
| Failure should stop execution | You want to handle each result independently |
| You want to fail fast | You need a complete report |

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
