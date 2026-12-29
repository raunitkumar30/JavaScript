# My JavaScript Journey

I'm using this repo to keep track of my JavaScript practice and the small projects I build along the way. Each chapter gives me something to look back on, from declaring my first variables to writing the rules for a game.

## My practice so far

| Chapter | What I explored |
| --- | --- |
| [1. Variables](JS%20Practice/Chapter_1/) | I tried `let`, `const`, and `var` and checked what happens when I use a variable before declaring it. |
| [2. Types and comparisons](JS%20Practice/Chapter_2/) | I predicted which values would be truthy or falsy and compared the results of `==` and `===`. |
| [3. Operators](JS%20Practice/Chapter_3/) | I practiced converting values to numbers and used `switch` to choose a calculation. |
| [4. Conditions](JS%20Practice/Chapter_4/) | I used `if` and `else` to assign grades, give weather advice, and decide who wins a round of rock-paper-scissors. |
| [5. Loops](JS%20Practice/Chapter_5/) | My practice here includes reversing a string, adding numbers in an array, and printing a triangle of stars. |
| [6. Functions](JS%20Practice/Chapter_6/) | I practiced arrow functions, default and rest parameters, and closures. I also wrote a function that returns a discount calculator. |
| [7. Arrays](JS%20Practice/Chapter_7/) | I used `filter()` to pick out even numbers, `map()` to add tax to prices, and `reduce()` to total a list of salaries. |
| [8. Objects](JS%20Practice/Chapter_8/) | I worked with nested objects, destructured properties, and used optional chaining to read values that might be missing. |

## Browser practice

Open any of these HTML files directly in a browser. Open the browser's developer console to see logged output.

| Topic | What to try | Notes |
| --- | --- | --- |
| DOM manipulation | Open the [DOM demo](JS%20Practice/DOM_Manipulation/index1.html) to see JavaScript update a heading and link. The [list exercise](JS%20Practice/DOM_Manipulation/question1.html) logs the original list items, replaces the paragraph content, and adds a list item and an image. | [DOM notes](JS%20Practice/DOM_Manipulation/manual.txt) |
| Events and event listeners | In the [events demo](JS%20Practice/Events_%26_Events_Listeners/index1.html), I used `click` to change a paragraph, `input` to log typing, `change` to update a heading, and `submit` to log form values. I used `mousemove` to make an element follow the pointer. | [Event notes on forms, keyboard, and mouse events](JS%20Practice/Events_%26_Events_Listeners/manual.txt) |
| Forms and validation | In the [name validation exercise](JS%20Practice/Forms_and_Form_Validation/index1.html), I used `preventDefault()` to stay on the page and showed an error when the submitted name had two characters or fewer. | [Notes on form values, HTML validation, and regex](JS%20Practice/Forms_and_Form_Validation/manual.txt) |
| Timers and intervals | I explored how `setTimeout()` schedules a one-time action and `setInterval()` repeats it. Try clicking Reset halfway through the download simulation to see how `clearInterval()` stops the updates. | [Timer notes and examples](JS%20Practice/Timers_%26_Intervals/manual.txt) |
| Scope, execution context, and closures | Open the [toaster notification demo](JS%20Practice/Scope_Execution_Context_Closures/index.html) to see how closures let each toaster instance keep its own configuration and independent container. | [Scope and closure notes](JS%20Practice/Scope_Execution_Context_Closures/manual.txt) |
| The `this` keyword | Open the [User Cards app](JS%20Practice/this_keyword/index.html) to see how `.bind(this)` and arrow functions keep `this` bound to the `userManager` object inside DOM event listeners. | [The `this` keyword notes](JS%20Practice/this_keyword/manual.txt) |
| Object-oriented JavaScript | Explored constructor functions, ES6 [Classes](JS%20Practice/Object_Oriented_JS/Classes/index.html), and inheritance with `extends` and `super()` in [Parent-Child Relations](JS%20Practice/Object_Oriented_JS/Parent_child_relation/index.html). | [OOP notes](JS%20Practice/Object_Oriented_JS/manual.txt) |
| Sync & Async | Practiced callbacks, `setTimeout`, and `Promise` `.then()` / `.catch()` handling in [Sync & Async](JS%20Practice/Sync&Async/index.html). | [Sync & Async notes](JS%20Practice/Sync&Async/manual.txt) |
| Fetch API & HTTP basics | Studied GET/POST requests, headers, status codes, JSON parsing, and `response.ok` error handling in [Fetch API & HTTP Basics](JS%20Practice/Fetch_API_HTTP_Basic/index.html). | [Fetch API notes](JS%20Practice/Fetch_API_HTTP_Basic/manual.txt) |

## Small projects

- [Calculator](JS%20Practice/Chapter_3/question4.js) takes two numbers and an operator. I added a message for division by zero.
- [Rock-paper-scissors](JS%20Practice/Chapter_4/question2.js) compares two players' choices. I check for a tie first, then use the rules to pick the winner.
- [Discount calculator](JS%20Practice/Chapter_6/question9.js) was my practice with higher-order functions. I set the discount once and reuse the returned function for different prices.
- [Key Press Display](JS%20Practice/Events_%26_Events_Listeners/Key_Press_Display/index.html) uses a `keydown` listener to show the pressed key in a centered heading. Open it in a browser and press a letter or an arrow key.
- [File Picker](JS%20Practice/Events_%26_Events_Listeners/File_Upload/index.html) opens the browser's file picker from a custom button. I used the `change` event to show the selected filename on the button.
- [Profile Card Creator](JS%20Practice/Events_%26_Events_Listeners/Card_Creation/index.html) builds a card from a name, occupation, description, and image URL. I used `preventDefault()` to keep the page open, created the card with `createElement()`, and reset the form after adding it.
- [Email and Password Validator](JS%20Practice/Forms_and_Form_Validation/E.Mail_Password_Validator/index.html) uses `RegExp.test()` to check the email format and the password rules on submit. I display a separate error under each field that fails its check.
- [Download Simulator](JS%20Practice/Timers_%26_Intervals/Download_Progress/index.html) uses one counter to keep the progress bar and percentage in sync. I disabled Start to prevent overlapping timers and saved the interval ID so I could stop the timer at 100% or reset the download to 0%.
- [Toaster Notification](JS%20Practice/Scope_Execution_Context_Closures/index.html) uses a closure (`createToaster(config)`) so each instance manages its own positioned container, theme, and auto-dismiss timer without overlapping.
- [Call Remainder Notes](JS%20Practice/Project_Part_2/Call_Remainder_Notes/index.html) is a stacked-card call reminder app with modal form validation, circular card navigation, priority filtering, and `localStorage` persistence.
- [User Cards (`this` keyword)](JS%20Practice/this_keyword/index.html) uses a `userManager` object with `.bind(this)` and arrow functions to add, render, and remove user cards dynamically.

## Interview prep

- [Interview Overview](Interview/README.md) & [Question Bank](Interview/Questions.md)
- [Concepts](Interview/Concepts/) — 29 deep-dive guides covering scope, hoisting, coercion, closures, prototypes, the event loop, browser APIs, and more.
- [Coding Questions](Interview/Coding/) — output-based and coding problems across scope, functions/`this`, arrays, objects/classes, and async JavaScript.
- [Examples](Interview/Examples/) — runnable JS snippets and solutions (debounce, throttle, deep merge, closures, event loop order, etc.).

## Advanced JavaScript

Structured notes covering 34 core and advanced topics across 10 folders:

| Module | Topics |
| --- | --- |
| [JavaScript Internals](Advanced_JS/JavaScript%20Internals/README.md) | JS Engine & Runtime, Execution Context, Call Stack |
| [Scope and Hoisting](Advanced_JS/Scope%20and%20Hoisting/README.md) | Scope, Lexical Scope & Scope Chain, Hoisting, Temporal Dead Zone (TDZ) |
| [Objects and Modern JavaScript](Advanced_JS/Objects%20and%20Modern%20JavaScript/README.md) | Primitives vs References, Shallow vs Deep Copy, `this`, Modern JS Syntax |
| [Advanced Functions](Advanced_JS/Advanced%20Functions/README.md) | First-Class, Callbacks, Higher-Order Functions, Closures, Currying, Composition, IIFE |
| [Asynchronous JavaScript](Advanced_JS/Asynchronous%20JavaScript/README.md) | Sync vs Async, Callback Hell, Promises, Chaining, Promise Methods, Promisification |
| [Async/Await and Error Handling](Advanced_JS/Async%20Await%20and%20Error%20Handling/README.md) | `async`/`await`, Error Handling |
| [Event Loop](Advanced_JS/Event%20Loop/README.md) | How Asynchronous JavaScript Actually Works |
| [API Communication](Advanced_JS/API%20Communication/README.md) | JSON, Fetch API |
| [Practical JavaScript](Advanced_JS/Practical%20JavaScript/README.md) | Regular Expressions, Debouncing, Throttling |
| [Modules and Additional Concepts](Advanced_JS/Modules%20and%20Additional%20Concepts/README.md) | CommonJS vs ES Modules, Generator Functions |
