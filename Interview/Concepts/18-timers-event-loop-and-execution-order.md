# Timers, event loop and execution order

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q108 · What is the use of setTimeout](#q108)
- [Q109 · What is the use of setInterval](#q109)
- [Q110 · Why is JavaScript treated as Single threaded](#q110)
- [Q119 · What is the purpose of clearTimeout method](#q119)
- [Q120 · What is the purpose of clearInterval method](#q120)
- [Q238 · What is the event loop](#q238)
- [Q239 · What is the call stack](#q239)
- [Q240 · What is the event queue](#q240)
- [Q389 · What is minimum timeout throttling](#q389)
- [Q390 · How do you implement zero timeout in modern browsers](#q390)
- [Q391 · What are tasks in event loop](#q391)
- [Q392 · What is microtask](#q392)
- [Q393 · What are different event loops](#q393)
- [Q394 · What is the purpose of queueMicrotask](#q394)
- [Q398 · What is an event table](#q398)
- [Q399 · What is a microTask queue](#q399)
- [Q433 · What is the difference between setTimeout, setImmediate and process.nextTick?](#q433)
- [Q438 · What is debouncing?](#q438)
- [Q439 · What is throttling?](#q439)

<a id="q108"></a>

## Q108 · What is the use of setTimeout

The setTimeout() method is used to call a function or evaluate an expression after a specified number of milliseconds. For example, let's log a message after 2 seconds using setTimeout method,

```javascript
setTimeout(function () {
  console.log("Good morning");
}, 2000);
```

[Back to contents](#contents)

<a id="q109"></a>

## Q109 · What is the use of setInterval

The setInterval() method is used to call a function or evaluate an expression at specified intervals (in milliseconds). For example, let's log a message after 2 seconds using setInterval method,

```javascript
setInterval(function () {
  console.log("Good morning");
}, 2000);
```

[Back to contents](#contents)

<a id="q110"></a>

## Q110 · Why is JavaScript treated as Single threaded

JavaScript is a single-threaded language. Because the language specification does not allow the programmer to write code so that the interpreter can run parts of it in parallel in multiple threads or processes. Whereas languages like java, go, C++ can make multi-threaded and multi-process programs.

[Back to contents](#contents)

<a id="q119"></a>

## Q119 · What is the purpose of clearTimeout method

The clearTimeout() function is used in javascript to clear the timeout which has been set by setTimeout()function before that. i.e, The return value of setTimeout() function is stored in a variable and it’s passed into the clearTimeout() function to clear the timer.

For example, the below setTimeout method is used to display the message after 3 seconds. This timeout can be cleared by the clearTimeout() method.

```javascript
<script>
     var msg;
     function greeting() {
        alert('Good morning');
     }
     function start() {
       msg =setTimeout(greeting, 3000);

     }

     function stop() {
         clearTimeout(msg);
     }
</script>
```

[Back to contents](#contents)

<a id="q120"></a>

## Q120 · What is the purpose of clearInterval method

The clearInterval() function is used in javascript to clear the interval which has been set by setInterval() function. i.e, The return value returned by setInterval() function is stored in a variable and it’s passed into the clearInterval() function to clear the interval.

For example, the below setInterval method is used to display the message for every 3 seconds. This interval can be cleared by the clearInterval() method.

```javascript
<script>
     var msg;
     function greeting() {
        alert('Good morning');
     }
     function start() {
       msg = setInterval(greeting, 3000);

     }

     function stop() {
         clearInterval(msg);
     }
</script>
```

[Back to contents](#contents)

<a id="q238"></a>

## Q238 · What is the event loop

The event loop is a process that continuously monitors both the call stack and the event queue and checks whether or not the call stack is empty. If the call stack is empty and there are pending events in the event queue, the event loop dequeues the event from the event queue and pushes it to the call stack. The call stack executes the event, and any additional events generated during the execution are added to the end of the event queue.

**Note:** The event loop allows Node.js to perform non-blocking I/O operations, even though JavaScript is single-threaded, by offloading operations to the system kernel whenever possible. Since most modern kernels are multi-threaded, they can handle multiple operations executing in the background.

[Back to contents](#contents)

<a id="q239"></a>

## Q239 · What is the call stack

Call Stack is a data structure for javascript interpreters to keep track of function calls(creates execution context) in the program. It has two major actions,

1. Whenever you call a function for its execution, you are pushing it to the stack.
2. Whenever the execution is completed, the function is popped out of the stack.

Let's take an example and it's state representation in a diagram format

```javascript
function hungry() {
  eatFruits();
}
function eatFruits() {
  return "I'm eating fruits";
}

// Invoke the `hungry` function
hungry();
```

The above code processed in a call stack as below,

3. Add the `hungry()` function to the call stack list and execute the code.
4. Add the `eatFruits()` function to the call stack list and execute the code.
5. Delete the `eatFruits()` function from our call stack list.
6. Delete the `hungry()` function from the call stack list since there are no items anymore.

![Screenshot](../images/call-stack.png)

[Back to contents](#contents)

<a id="q240"></a>

## Q240 · What is the event queue

The event queue follows the queue data structure. It stores async callbacks to be added to the call stack. It is also known as the Callback Queue or Macrotask Queue.

Whenever the call stack receives an async function, it is moved into the Web API. Based on the function, Web API executes it and awaits the result. Once it is finished, it moves the callback into the event queue (the callback of a promise is moved into the microtask queue).

The event loop constantly checks whether or not the call stack is empty. Once the call stack is empty and there is a callback in the event queue, the event loop moves the callback into the call stack. But if there is a callback in the microtask queue as well, it is moved first. The microtask queue has a higher priority than the event queue.

[Back to contents](#contents)

<a id="q389"></a>

## Q389 · What is minimum timeout throttling

Both browser and NodeJS javascript environments throttles with a minimum delay that is greater than 0ms. That means even though setting a delay of 0ms will not happen instantaneously.
**Browsers:** They have a minimum delay of 4ms. This throttle occurs when successive calls are triggered due to callback nesting(certain depth) or after a certain number of successive intervals.
Note: The older browsers have a minimum delay of 10ms.
**Nodejs:** They have a minimum delay of 1ms. This throttle happens when the delay is larger than 2147483647 or less than 1.
The best example to explain this timeout throttling behavior is the order of below code snippet.

```javascript
function runMeFirst() {
  console.log("My script is initialized");
}
setTimeout(runMeFirst, 0);
console.log("Script loaded");
```

and the output would be in

```cmd
Script loaded
My script is initialized
```

If you don't use `setTimeout`, the order of logs will be sequential.

```javascript
function runMeFirst() {
  console.log("My script is initialized");
}
runMeFirst();
console.log("Script loaded");
```

and the output is,

```cmd
My script is initialized
Script loaded
```

[Back to contents](#contents)

<a id="q390"></a>

## Q390 · How do you implement zero timeout in modern browsers

You can't use setTimeout(fn, 0) to execute the code immediately due to minimum delay of greater than 0ms. But you can use window.postMessage() to achieve this behavior.

[Back to contents](#contents)

<a id="q391"></a>

## Q391 · What are tasks in event loop

A task is any javascript code/program which is scheduled to be run by the standard mechanisms such as initially starting to run a program, run an event callback, or an interval or timeout being fired. All these tasks are scheduled on a task queue.
Below are the list of use cases to add tasks to the task queue,

1. When a new javascript program is executed directly from console or running by the `<script>` element, the task will be added to the task queue.
2. When an event fires, the event callback added to task queue
3. When a setTimeout or setInterval is reached, the corresponding callback added to task queue

[Back to contents](#contents)

<a id="q392"></a>

## Q392 · What is microtask

A microtask is a type of JavaScript callback that is scheduled to run immediately after the currently executing script and before the next event loop tick. Microtasks are executed after the current task completes and before any new tasks (macrotasks) are run. This ensures a fast and predictable update cycle.

Common sources of microtasks stored in the microtask queue include:

1. **Promises:**
   When a Promise is resolved or rejected, its `.then()`, `.catch()`, and `.finally()` callbacks are placed in the microtask queue.

   ```javascript
   Promise.resolve().then(() => {
    console.log('Microtask from a Promise');
   });
   ```

 2. **queueMicrotask():**

    A method that explicitly schedules a function to be run in the microtask queue.

    ```javascript
     queueMicrotask(() => {
        console.log('Microtask from  queueMicrotask');
      });
    ```

 3. **MutationObserver callbacks:**

    Observers changes in the DOM and triggers a callback as a microtask.

    ```javascript
       const observer = new MutationObserver(() => {
         console.log('Microtask from MutationObserver');
       })
       observer.observe(document.body, {childList: true});
    ```

 4. **await:**
    Await internally uses Promises, so the code after `await` is scheduled as a microtask.

    ```javascript
     async function asyncFunction() {
       await null;
       console.log('Microtask from Await'); // Schedule this code as microtask
     }
    ```
**Note:** All of these microtasks are processed in the same turn of the event loop.

[Back to contents](#contents)

<a id="q393"></a>

## Q393 · What are different event loops

In JavaScript, there are multiple event loops that can be used depending on the context of your application. The most common event loops are:

1. The Browser Event Loop
2. The Node.js Event Loop

- Browser Event Loop: The Browser Event Loop is used in client-side JavaScript applications and is responsible for handling events that occur within the browser environment, such as user interactions (clicks, keypresses, etc.), HTTP requests, and other asynchronous actions.

- The Node.js Event Loop is used in server-side JavaScript applications and is responsible for handling events that occur within the Node.js runtime environment, such as file I/O, network I/O, and other asynchronous actions.

[Back to contents](#contents)

<a id="q394"></a>

## Q394 · What is the purpose of queueMicrotask

The `queueMicrotask` function is used to schedule a microtask, which is a function that will be executed asynchronously in the microtask queue. The purpose of `queueMicrotask` is to ensure that a function is executed after the current task has finished, but before the browser performs any rendering or handles user events.

Example:

```javascript
console.log("Start"); //1

queueMicrotask(() => {
  console.log("Inside microtask"); // 3
});

console.log("End"); //2
```

By using queueMicrotask, you can ensure that certain tasks or callbacks are executed at the earliest opportunity during the JavaScript event loop, making it useful for performing work that needs to be done asynchronously but with higher priority than regular `setTimeout` or `setInterval` callbacks.

[Back to contents](#contents)

<a id="q398"></a>

## Q398 · What is an event table

Event Table is a data structure that stores and keeps track of all the events which will be executed asynchronously like after some time interval or after the resolution of some API requests. i.e Whenever you call a setTimeout function or invoke async operation, it is added to the Event Table.
It doesn't not execute functions on it’s own. The main purpose of the event table is to keep track of events and send them to the Event Queue as shown in the below diagram.

![Screenshot](../images/event-table.png)

[Back to contents](#contents)

<a id="q399"></a>

## Q399 · What is a microTask queue

Microtask Queue is the new queue where all the tasks initiated by promise objects get processed before the callback queue.
The microtasks queue are processed before the next rendering and painting jobs. But if these microtasks are running for a long time then it leads to visual degradation.

[Back to contents](#contents)

<a id="q433"></a>

## Q433 · What is the difference between setTimeout, setImmediate and process.nextTick?

1. **Set Timeout:** setTimeout() is to schedule execution of a one-time callback after delay milliseconds.
2. **Set Immediate:** The setImmediate function is used to execute a function right after the current event loop finishes.
3. **Process NextTick:** If process.nextTick() is called in a given phase, all the callbacks passed to process.nextTick() will be resolved before the event loop continues. This will block the event loop and create I/O Starvation if process.nextTick() is called recursively.

[Back to contents](#contents)

<a id="q438"></a>

## Q438 · What is debouncing?

Debouncing is a programming technique used to limit how often a function is executed. Specifically, it ensures that a function is only triggered after a certain amount of time has passed since it was last invoked. This prevents unnecessary or excessive function calls, which can help optimize performance and reduce unnecessary CPU usage or API requests.

For example, when a user types in a search box, you typically want to wait until they’ve finished typing before fetching suggestions. Without debouncing, an API call would be triggered on every keystroke, potentially causing performance issues. With debouncing, the function call is postponed until the user stops typing for a specified period (e.g., 300ms). If the user types again before this time elapses, the timer resets.

**Typical use cases for debouncing include:**

*   Search box suggestions (wait until typing pauses before fetching results)
*   Auto-saving text fields (save only after the user stops typing)
*   Preventing double-clicks on buttons
*   Handling window resize or scroll events efficiently

**Example Debounce Function:**

JavaScript

```css
function debounce(func, timeout = 500) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
}
```

**Usage Example:**

JavaScript

```css
function fetchResults() {
  console.log("Fetching input suggestions");
}
const processChange = debounce(fetchResults, 300);

// Attach to input element
<input type="text" onkeyup="processChange()" />

// Attach to button
<button onclick="processChange()">Click me</button>

// Attach to window event
window.addEventListener("scroll", processChange);
```

**How it works:**
When `processChange` is invoked (e.g., by typing or clicking), any pending execution is canceled, and the function is scheduled to run after the specified delay. If another event occurs before the delay is up, the timer resets, and the function will only run after events have stopped for the delay duration.

Debouncing is an essential tool for improving user experience and application performance, especially when dealing with events that can fire rapidly and repeatedly.

[Back to contents](#contents)

<a id="q439"></a>

## Q439 · What is throttling?

Throttling is a programming technique used to control the rate at which a function is executed. When an event is triggered continuously—such as during window resizing, scrolling, or mouse movement—throttling ensures that the associated event handler is not called more often than a specified interval. This helps improve performance by reducing the number of expensive function calls and preventing performance bottlenecks.

**Common use cases:**

*   Window resize events
*   Scroll events
*   Mouse movement or drag events
*   API rate limiting

**How does throttling work?**
Throttling will execute the function at most once every specified time interval, ignoring additional calls until the interval has passed.

**Example: Throttle Implementation and Usage**

JavaScript

```css
// Simple throttle function: allows 'func' to run at most once every 'limit' ms
function throttle(func, limit) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Usage: throttling a scroll event handler
function handleScrollAnimation() {
  console.log('Scroll event triggered');
}

window.addEventListener(
  "scroll",
  throttle(handleScrollAnimation, 100) // Will run at most once every 100ms
);
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
