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

## Small projects

- [Calculator](JS%20Practice/Chapter_3/question4.js) takes two numbers and an operator. I added a message for division by zero.
- [Rock-paper-scissors](JS%20Practice/Chapter_4/question2.js) compares two players' choices. I check for a tie first, then use the rules to pick the winner.
- [Discount calculator](JS%20Practice/Chapter_6/question9.js) was my practice with higher-order functions. I set the discount once and reuse the returned function for different prices.
- [Key Press Display](JS%20Practice/Events_%26_Events_Listeners/Key_Press_Display/index.html) uses a `keydown` listener to show the pressed key in a centered heading. Open it in a browser and press a letter or an arrow key.
- [File Picker](JS%20Practice/Events_%26_Events_Listeners/File_Upload/index.html) opens the browser's file picker from a custom button. I used the `change` event to show the selected filename on the button.
- [Profile Card Creator](JS%20Practice/Events_%26_Events_Listeners/Card_Creation/index.html) builds a card from a name, occupation, description, and image URL. I used `preventDefault()` to keep the page open, created the card with `createElement()`, and reset the form after adding it.
