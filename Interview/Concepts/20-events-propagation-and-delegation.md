# Events, propagation and delegation

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q080 · How do you detect caps lock key turned on or not](#q080)
- [Q087 · What is an event flow](#q087)
- [Q088 · What is event capturing](#q088)
- [Q089 · What is event bubbling](#q089)
- [Q092 · What is the difference between document load and DOMContentLoaded events](#q092)
- [Q102 · What are events](#q102)
- [Q104 · What is the use of preventDefault method](#q104)
- [Q105 · What is the use of stopPropagation method](#q105)
- [Q106 · What are the steps involved in return false usage](#q106)
- [Q111 · What is an event delegation](#q111)
- [Q383 · How do you disable right click in the web page](#q383)
- [Q463 · What are the event phases of a browser?](#q463)
- [Q477 · Why is it important to remove event listeners after use?](#q477)

<a id="q080"></a>

## Q080 · How do you detect caps lock key turned on or not

The `mouseEvent getModifierState()` is used to return a boolean value that indicates whether the specified modifier key is activated or not. The modifiers such as CapsLock, ScrollLock and NumLock are activated when they are clicked, and deactivated when they are clicked again.

Let's take an input element to detect the CapsLock on/off behavior with an example:

```html
<input type="password" onmousedown="enterInput(event)" />

<p id="feedback"></p>

<script>
  function enterInput(e) {
    var flag = e.getModifierState("CapsLock");
    if (flag) {
      document.getElementById("feedback").innerHTML = "CapsLock activated";
    } else {
      document.getElementById("feedback").innerHTML =
        "CapsLock not activated";
    }
  }
</script>
```

[Back to contents](#contents)

<a id="q087"></a>

## Q087 · What is an event flow

Event flow refers to the order in which events are handled in the browser when a user interacts with elements on a webpage like clicking, typing, hovering, etc.

When you click an element that is nested in various other elements, before your click actually reaches its destination, or target element, it must trigger the click event for each of its parent elements first, starting at the top with the global window object.

Hence, there are three phases in JavaScript’s event flow:

1. Event Capturing(Top to Bottom): The event starts from the window/document and moves down the DOM tree toward the target element.
2. Target phase: The event reaches the target element — the element that was actually interacted with.
3. Event Bubbling(Bottom to Top): The event then bubbles back up from the target element to the root.

[Back to contents](#contents)

<a id="q088"></a>

## Q088 · What is event capturing

Event capturing is a phase of event propagation in which an event is first intercepted by the outermost ancestor element, then travels downward through the DOM hierarchy until it reaches the target (innermost) element.

To handle events during the capturing phase, you need to pass `true` as the third argument to the `addEventListener` method.

 ```javascript
  <div>
    <button class="child">Hello</button>
  </div>

  <script>
    const parent = document.querySelector("div");
    const child = document.querySelector(".child");

    // Capturing phase: parent listener (runs first)
    parent.addEventListener("click", function () {
      console.log("Parent (capturing)");
    }, true); // `true` enables capturing

    // Bubbling phase: child listener (runs after)
    child.addEventListener("click", function () {
      console.log("Child (bubbling)");
    });
  </script>
  // Parent (capturing)
  // Child (bubbling)
 ```

[Back to contents](#contents)

<a id="q089"></a>

## Q089 · What is event bubbling

Event bubbling is a type of event propagation in which an event first triggers on the innermost target element (the one the user interacted with), and then bubbles up through its ancestors in the DOM hierarchy — eventually reaching the outermost elements, like the document or window.

By default, event listeners in JavaScript are triggered during the bubbling phase, unless specified otherwise.

```javascript
<div>
  <button class="child">Hello</button>
</div>

<script>
  const parent = document.querySelector("div");
  const child = document.querySelector(".child");

  // Bubbling phase (default)
  parent.addEventListener("click", function () {
    console.log("Parent");
  });

  child.addEventListener("click", function () {
    console.log("Child");
  });
</script>
//Child
//Parent
```

Here, at first, the event triggers on the child button. Thereafter it bubbles up and triggers the parent div's event handler.

[Back to contents](#contents)

<a id="q092"></a>

## Q092 · What is the difference between document load and DOMContentLoaded events

The `DOMContentLoaded` event is fired when the initial HTML document has been completely loaded and parsed, without waiting for assets(stylesheets, images, and subframes) to finish loading. Whereas The load event is fired when the whole page has loaded, including all dependent resources(stylesheets, images).

[Back to contents](#contents)

<a id="q102"></a>

## Q102 · What are events

Events are "things" that happen to HTML elements. When JavaScript is used in HTML pages, JavaScript can `react` on these events. Some of the examples of HTML events are,

1. Web page has finished loading
2. Input field was changed
3. Button was clicked

Let's describe the behavior of click event for button element,

```javascript
<!doctype html>
<html>
 <head>
   <script>
     function greeting() {
       alert('Hello! Good morning');
     }
   </script>
 </head>
 <body>
   <button type="button" onclick="greeting()">Click me</button>
 </body>
</html>
```

[Back to contents](#contents)

<a id="q104"></a>

## Q104 · What is the use of preventDefault method

The preventDefault() method cancels the event if it is cancelable, meaning that the default action or behaviour that belongs to the event will not occur. For example, prevent form submission when clicking on submit button and prevent opening the page URL when clicking on hyperlink are some common use cases.

```javascript
document
  .getElementById("link")
  .addEventListener("click", function (event) {
    event.preventDefault();
  });
```

**Note:** Remember that not all events are cancelable.

[Back to contents](#contents)

<a id="q105"></a>

## Q105 · What is the use of stopPropagation method

The stopPropagation method is used to stop the event from bubbling up the event chain. For example, the below nested divs with stopPropagation method prevents default event propagation when clicking on nested div(Div1)

```javascript
<p>Click DIV1 Element</p>
<div onclick="secondFunc()">DIV 2
  <div onclick="firstFunc(event)">DIV 1</div>
</div>

<script>
function firstFunc(event) {
  alert("DIV 1");
  event.stopPropagation();
}

function secondFunc() {
  alert("DIV 2");
}
</script>
```

[Back to contents](#contents)

<a id="q106"></a>

## Q106 · What are the steps involved in return false usage

The return false statement in event handlers performs the below steps,

1. First it stops the browser's default action or behaviour.
2. It prevents the event from propagating the DOM
3. Stops callback execution and returns immediately when called.

[Back to contents](#contents)

<a id="q111"></a>

## Q111 · What is an event delegation

Event delegation is a technique where you attach **one event listener to a parent element** instead of adding listeners to each child element. It works because events bubble up from the target element to its parents.

For example, if you wanted to detect field changes inside a specific form, you can use event delegation technique,

```javascript
var form = document.querySelector("#registration-form");

// Listen for changes to fields inside the form
form.addEventListener(
  "input",
  function (event) {
    // Log the field that was changed
    console.log(event.target);
  },
  false
);
```

[Back to contents](#contents)

<a id="q383"></a>

## Q383 · How do you disable right click in the web page

The right click on the page can be disabled by returning false from the `oncontextmenu` attribute on the body element.

```html
<body oncontextmenu="return false;"></body>
```

[Back to contents](#contents)

<a id="q463"></a>

## Q463 · What are the event phases of a browser?

There are 3 phases in the lifecycle of an event propagation in JavaScript,

1. **Capturing phase:** This phase goes down gradually from the top of the DOM tree to the target element when a nested element clicked. Before the click event reaching the final destination element, the click event of each parent's element must be triggered.

2. **Target phase:** This is the phase where the event originally occurred reached the target element .

3. **Bubbling phase:** This is reverse of the capturing phase. In this pase, the event bubbles up from the target element through it's parent element, an ancestor and goes all the way to the global window object.

The pictorial representation of these 3 event phases in DOM looks like below,

![Screenshot](../images/event-flow.png)

[Back to contents](#contents)

<a id="q477"></a>

## Q477 · Why is it important to remove event listeners after use?

In JavaScript, you need to be mindful of removing event listeners to avoid memory leaks — especially in long-lived apps like single-page applications (SPAs) or when working with frameworks/libraries. Eventhough JavaScript has automatic garbage collection, memory leaks can still happen if:

1. A DOM element is removed, but a listener still references it.
2. A callback (event listener) holds a reference to a large object or closure that can't be cleaned up.
3. Global objects like window, document etc retain listeners indefinitely unless manually removed.

So if you add any event listeners to DOM element, it is a good practice to remove it after its usage as shown below,

```javascript
   const button = document.getElementById("btn");

    function handleClick() {
      console.log("Clicked!");
    }

    button.addEventListener("click", handleClick);

    // Always remove when done
    button.removeEventListener("click", handleClick);
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
