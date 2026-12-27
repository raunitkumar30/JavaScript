# DOM, rendering and browser APIs

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q078 · What is the difference between window and document](#q078)
- [Q091 · How do you find operating system details](#q091)
- [Q096 · What is the difference between an attribute and a property](#q096)
- [Q107 · What is BOM](#q107)
- [Q163 · How do you change the style of a HTML element](#q163)
- [Q168 · How do you detect a mobile browser](#q168)
- [Q169 · How do you detect a mobile browser without regexp](#q169)
- [Q170 · How do you get the image width and height using JS](#q170)
- [Q174 · What are the properties used to get size of window](#q174)
- [Q177 · What are the ways to execute javascript after a page load](#q177)
- [Q183 · How do you detect a browser language preference](#q183)
- [Q185 · How do you detect if javascript is disabled on the page](#q185)
- [Q214 · How do you print the contents of web page](#q214)
- [Q294 · How do you invoke javascript code in an iframe from the parent page](#q294)
- [Q296 · How do you load CSS and JS files dynamically](#q296)
- [Q297 · What are the different methods to find HTML elements in DOM](#q297)
- [Q298 · What is jQuery](#q298)
- [Q302 · How to set the cursor to wait](#q302)
- [Q359 · What is the difference between reflow and repaint](#q359)
- [Q378 · How do you create copy to clipboard button](#q378)
- [Q388 · What is web speech API](#q388)
- [Q435 · How do you create custom HTML element?](#q435)
- [Q467 · What are the different ways to execute external scripts?](#q467)
- [Q469 · How to detect system dark mode in javascript?](#q469)
- [Q470 · What is the purpose of requestAnimationFrame method?](#q470)
- [Q500 · How does the Intersection Observer API work?](#q500)
- [Q509 · How does the Mutation Observer API work?](#q509)

<a id="q078"></a>

## Q078 · What is the difference between window and document

Below are the main differences between window and document,

| Window                                                                        | Document                                                                                       |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| It is the root level element in any web page                                  | It is the direct child of the window object. This is also known as Document Object Model (DOM) |
| By default window object is available implicitly in the page                  | You can access it via window.document or document.                                             |
| It has methods like alert(), confirm() and properties like document, location | It provides methods like getElementById, getElementsByTagName, createElement etc               |

[Back to contents](#contents)

<a id="q091"></a>

## Q091 · How do you find operating system details

The window.navigator object contains information about the visitor's browser OS details. Some of the OS properties are available under platform property,

```javascript
console.log(navigator.platform);
```

[Back to contents](#contents)

<a id="q096"></a>

## Q096 · What is the difference between an attribute and a property

Attributes are defined on the HTML markup whereas properties are defined on the DOM. For example, the below HTML element has 2 attributes: `type` and `value`,

```javascript
<input type="text" value="Name:">
```

You can retrieve the attribute value as below, for example after typing "Good morning" into the input field:

```javascript
const input = document.querySelector("input");
console.log(input.getAttribute("value")); // Good morning
console.log(input.value); // Good morning
```

And after you change the value of the text field to "Good evening", it becomes like

```javascript
console.log(input.getAttribute("value")); // Good evening
console.log(input.value); // Good evening
```

[Back to contents](#contents)

<a id="q107"></a>

## Q107 · What is BOM

The Browser Object Model (BOM) allows JavaScript to "talk to" the browser. It consists of the objects navigator, history, screen, location and document which are children of the window. The Browser Object Model is not standardized and can change based on different browsers.

![Screenshot](../images/bom.png)

[Back to contents](#contents)

<a id="q163"></a>

## Q163 · How do you change the style of a HTML element

You can change inline style or classname of a HTML element using javascript DOM-manipulation

1. **Using style property:** You can modify inline style using style property

```javascript
document.getElementById("title").style.fontSize = "30px";
```

2. **Using ClassName property:** It is easy to modify element class using className property

```javascript
document.getElementById("title").className = "custom-title";
```

[Back to contents](#contents)

<a id="q168"></a>

## Q168 · How do you detect a mobile browser

You can use regex which returns a true or false value depending on whether or not the user is browsing with a mobile.

```javascript
window.mobilecheck = function () {
  var mobileCheck = false;
  (function (a) {
    if (
      /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(
        a
      ) ||
      /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
        a.substr(0, 4)
      )
    )
      mobileCheck = true;
  })(navigator.userAgent || navigator.vendor || window.opera);
  return mobileCheck;
};
```

[Back to contents](#contents)

<a id="q169"></a>

## Q169 · How do you detect a mobile browser without regexp

You can detect mobile browsers by simply running through a list of devices and checking if the useragent matches anything. This is an alternative solution for RegExp usage,

```javascript
function detectmob() {
  if (
    navigator.userAgent.match(/Android/i) ||
    navigator.userAgent.match(/webOS/i) ||
    navigator.userAgent.match(/iPhone/i) ||
    navigator.userAgent.match(/iPad/i) ||
    navigator.userAgent.match(/iPod/i) ||
    navigator.userAgent.match(/BlackBerry/i) ||
    navigator.userAgent.match(/Windows Phone/i)
  ) {
    return true;
  } else {
    return false;
  }
}
```

[Back to contents](#contents)

<a id="q170"></a>

## Q170 · How do you get the image width and height using JS

You can programmatically get the image and check the dimensions(width and height) using JavaScript.

```javascript
var img = new Image();
img.onload = function () {
  console.log(this.width + "x" + this.height);
};
img.src = "http://www.google.com/intl/en_ALL/images/logo.gif";
```

[Back to contents](#contents)

<a id="q174"></a>

## Q174 · What are the properties used to get size of window

You can use innerWidth, innerHeight, clientWidth, clientHeight properties of windows, document element and document body objects to find the size of a window. Let's use a combination of these properties to calculate the size of a window or document,

```javascript
var width =
  window.innerWidth ||
  document.documentElement.clientWidth ||
  document.body.clientWidth;

var height =
  window.innerHeight ||
  document.documentElement.clientHeight ||
  document.body.clientHeight;
```

[Back to contents](#contents)

<a id="q177"></a>

## Q177 · What are the ways to execute javascript after a page load

You can execute javascript after page load in many different ways,

1. **window.onload:**

```javascript
window.onload = function ...
```

2. **document.onload:**

```javascript
document.onload = function ...
```

3. **body onload:**

```javascript
<body onload="script();">
```

[Back to contents](#contents)

<a id="q183"></a>

## Q183 · How do you detect a browser language preference

You can use the navigator object to detect a browser language preference as below,

```javascript
var language =
  (navigator.languages && navigator.languages[0]) || // Chrome / Firefox
  navigator.language || // All browsers
  navigator.userLanguage; // IE <= 10

console.log(language);
```

[Back to contents](#contents)

<a id="q185"></a>

## Q185 · How do you detect if javascript is disabled on the page

You can use the `<noscript>` tag to detect whether JavaScript is disabled or not. The code block inside `<noscript>` gets executed when JavaScript is disabled, and is typically used to display alternative content when the page is generated in JavaScript.

```javascript
<script type="javascript">
    // JS related code goes here
</script>
<noscript>
    <a href="next_page.html?noJS=true">JavaScript is disabled in the page. Please click Next Page</a>
</noscript>
```

[Back to contents](#contents)

<a id="q214"></a>

## Q214 · How do you print the contents of web page

The `window` object provides a `print()` method which is used to print the contents of the current window. It opens a Print dialog box which lets you choose between various printing options. Let's see the usage of print method in an example,

```html
<input type="button" value="Print" onclick="window.print()" />
```

**Note:** In most browsers, it will block while the print dialog is open.

[Back to contents](#contents)

<a id="q294"></a>

## Q294 · How do you invoke javascript code in an iframe from the parent page

Initially iFrame needs to be accessed using either `document.getElementBy` or `window.frames`. After that `contentWindow` property of iFrame gives the access for targetFunction

```javascript
document.getElementById("targetFrame").contentWindow.targetFunction();
window.frames[0].frameElement.contentWindow.targetFunction(); // Accessing iframe this way may not work in latest versions chrome and firefox
```

[Back to contents](#contents)

<a id="q296"></a>

## Q296 · How do you load CSS and JS files dynamically

You can create both link and script elements in the DOM and append them as child to head tag. Let's create a function to add script and style resources as below,

```javascript
function loadAssets(filename, filetype) {
  if (filetype == "css") {
    // External CSS file
    var fileReference = document.createElement("link");
    fileReference.setAttribute("rel", "stylesheet");
    fileReference.setAttribute("type", "text/css");
    fileReference.setAttribute("href", filename);
  } else if (filetype == "js") {
    // External JavaScript file
    var fileReference = document.createElement("script");
    fileReference.setAttribute("type", "text/javascript");
    fileReference.setAttribute("src", filename);
  }
  if (typeof fileReference != "undefined")
    document.getElementsByTagName("head")[0].appendChild(fileReference);
}
```

[Back to contents](#contents)

<a id="q297"></a>

## Q297 · What are the different methods to find HTML elements in DOM

If you want to access any element in an HTML page, you need to start with accessing the document object. Later you can use any of the below methods to find the HTML element,

1. `document.getElementById(id)`: It finds an element by Id
2. `document.getElementsByTagName(name)`: It finds an element by tag name (returns an node list)
3. `document.getElementsByClassName(name)`: It finds an element by class name (returns an node list)
4. `document.querySelector(cssSelector)`: It finds an element by css selector
5. `document.querySelectorAll(cssSelector)`: It finds all elements by css selector (returns a node list)

[Back to contents](#contents)

<a id="q298"></a>

## Q298 · What is jQuery

jQuery is a popular cross-browser JavaScript library that provides Document Object Model (DOM) traversal, event handling, animations and AJAX interactions by minimizing the discrepancies across browsers. It is widely famous with its philosophy of “Write less, do more”. For example, you can display welcome message on the page load using jQuery as below,

```javascript
$(document).ready(function () {
  // It selects the document and apply the function on page load
  alert("Welcome to jQuery world");
});
```

**Note:** You can download it from jquery's official site or install it from CDNs, like google.

[Back to contents](#contents)

<a id="q302"></a>

## Q302 · How to set the cursor to wait

The cursor can be set to wait in JavaScript by using the property `cursor`. Let's perform this behavior on page load using the below function.

```javascript
function myFunction() {
  window.document.body.style.cursor = "wait";
}
```

and this function invoked on page load

```html
<body onload="myFunction()"></body>
```

[Back to contents](#contents)

<a id="q359"></a>

## Q359 · What is the difference between reflow and repaint

A _repaint_ occurs when changes are made which affect the visibility of an element, but not its layout. Examples of this include outline, visibility, or background color. A _reflow_ involves changes that affect the layout of a portion of the page (or the whole page). Resizing the browser window, changing the font, content changing (such as user typing text), using JavaScript methods involving computed styles, adding or removing elements from the DOM, and changing an element's classes are a few of the things that can trigger reflow. Reflow of an element causes the subsequent reflow of all child and ancestor elements as well as any elements following it in the DOM.

[Back to contents](#contents)

<a id="q378"></a>

## Q378 · How do you create copy to clipboard button

You need to select the content(using .select() method) of the input element and execute the copy command with execCommand (i.e, execCommand('copy')). You can also execute other system commands like cut and paste.

```javascript
document.querySelector("#copy-button").onclick = function () {
  // Select the content
  document.querySelector("#copy-input").select();
  // Copy to the clipboard
  document.execCommand("copy");
};
```

[Back to contents](#contents)

<a id="q388"></a>

## Q388 · What is web speech API

Web speech API is used to enable modern browsers recognize and synthesize speech(i.e, voice data into web apps). This API was introduced by W3C Community in the year 2012. It has two main parts:

1. **SpeechRecognition (Asynchronous Speech Recognition or Speech-to-Text):** It provides the ability to recognize voice context from an audio input and respond accordingly. This is accessed by the `SpeechRecognition` interface.
   The example below shows how to use this API to get text from speech,

```javascript
window.SpeechRecognition =
  window.webkitSpeechRecognition || window.SpeechRecognition; // webkitSpeechRecognition for Chrome and SpeechRecognition for FF
const recognition = new window.SpeechRecognition();
recognition.onresult = (event) => {
  // SpeechRecognitionEvent type
  const speechToText = event.results[0][0].transcript;
  console.log(speechToText);
};
recognition.start();
```

In this API, browser is going to ask you for permission to use your microphone

2. **SpeechSynthesis (Text-to-Speech):** It provides the ability to recognize voice context from an audio input and respond. This is accessed by the `SpeechSynthesis` interface.
   For example, the below code is used to get voice/speech from text,

```javascript
if ("speechSynthesis" in window) {
  var speech = new SpeechSynthesisUtterance("Hello World!");
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}
```

The above examples can be tested on chrome(33+) browser's developer console.
**Note:** This API is still a working draft and only available in Chrome and Firefox browsers(ofcourse Chrome only implemented the specification)

[Back to contents](#contents)

<a id="q435"></a>

## Q435 · How do you create custom HTML element?

The creation of custom HTML elements involves two main steps,

1. **Define your custom HTML element:** First you need to define some custom class by extending HTMLElement class.
   After that define your component properties (styles,text etc) using `connectedCallback` method.
   **Note:** The browser exposes a function called `customElements.define` inorder to reuse the element.
   ```javascript
   class CustomElement extends HTMLElement {
     connectedCallback() {
       this.innerHTML = "This is a custom element";
     }
   }
   customElements.define("custom-element", CustomElement);
   ```
2. **Use custom element just like other HTML element:** Declare your custom element as a HTML tag.

```javascript
   <body>
        <custom-element>
   </body>
```

[Back to contents](#contents)

<a id="q467"></a>

## Q467 · What are the different ways to execute external scripts?

There are three different ways to execute external scripts,

1. async: The script is downloaded in parallel to parsing the page, and executed as soon as it is available even before parsing completes. The parsing of the page is going to be interuppted once the script is downloaded completely and then the script is executed. Thereafter, the parsing of the remaining page will continue.

   The syntax for async usage is as shown below,

   ```html
   <script src="demo.js" async></script>
   ```

2. defer: The script is downloaded in parallel to parsing the page, and executed after the page has finished parsing.

   The syntax for defer usage is as shown below,

   ```html
   <script src="demo.js" defer></script>
   ```

3. Neither async or defer: The script is downloaded and executed immediately by blocking parsing of the page until the script execution is completed.

**Note:** You should only use either async or defer attribute if the `src` attribute is present.

[Back to contents](#contents)

<a id="q469"></a>

## Q469 · How to detect system dark mode in javascript?

The combination of `Window.matchMedia()` utility method along with media query is used to check if the user has selected a dark color scheme in their operating system settings or not. The CSS media query `prefers-color-scheme` needs to be passed to identify system color theme.

The following javascript code describes the usage,

```javascript
const hasDarkColorScheme = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;
```

You can also watch changes to system color scheme using `addEventListener`,

```javascript
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (event) => {
    const theme = event.matches ? "dark" : "light";
  });
```

**Note:** The matchMedia method returns **MediaQueryList** object stores information from a media query.

[Back to contents](#contents)

<a id="q470"></a>

## Q470 · What is the purpose of requestAnimationFrame method?

The requestAnimationFrame() method in JavaScript is used to schedule a function to be called before the next repaint of the browser window, allowing you to create smooth, efficient animations. It's primarily used for animations and visual updates, making it an essential tool for improving performance when you're animating elements on the web.

```javascript
const element = document.getElementById("myElement");
function animate() {
let currentPosition = parseInt(window.getComputedStyle(element).left, 10);

// Move the element 2px per frame
currentPosition += 2;
element.style.left = currentPosition + "px";
// If the element hasn't moved off-screen, request the next frame
if (currentPosition < window.innerWidth) {
requestAnimationFrame(animate);
}
}
// Start the animation
requestAnimationFrame(animate);
```

[Back to contents](#contents)

<a id="q500"></a>

## Q500 · How does the Intersection Observer API work?

The Intersection Observer API provides a way to asynchronously observe changes in the intersection of a target element with an ancestor element or the viewport.

**Basic usage:**
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log('Element is visible');
      entry.target.classList.add('visible');
    } else {
      console.log('Element is not visible');
    }
  });
});

const target = document.querySelector('.observe-me');
observer.observe(target);
```

**Lazy loading images:**
```javascript
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.add('loaded');
      observer.unobserve(img); // Stop observing after loading
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});
```

**Infinite scrolling:**
```javascript
const infiniteScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      loadMoreContent();
    }
  });
}, {
  rootMargin: '100px' // Trigger 100px before reaching the element
});

const sentinel = document.querySelector('.load-more-trigger');
infiniteScroll.observe(sentinel);
```

**Options:**
```javascript
const options = {
  root: null, // viewport (default)
  rootMargin: '0px 0px -100px 0px', // Shrink observation area
  threshold: [0, 0.25, 0.5, 0.75, 1] // Trigger at multiple visibility levels
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    console.log(`Visibility: ${entry.intersectionRatio * 100}%`);
  });
}, options);
```

**Tracking visibility time:**
```javascript
let visibilityStartTime;

const visibilityObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      visibilityStartTime = Date.now();
    } else if (visibilityStartTime) {
      const visibilityDuration = Date.now() - visibilityStartTime;
      console.log(`Element was visible for ${visibilityDuration}ms`);
      visibilityStartTime = null;
    }
  });
});
```

[Back to contents](#contents)

<a id="q509"></a>

## Q509 · How does the Mutation Observer API work?

The MutationObserver API provides a way to watch for changes to the DOM tree, replacing the deprecated mutation events.

**Basic usage:**
```javascript
const observer = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    console.log('Type:', mutation.type);
    console.log('Target:', mutation.target);
  });
});

const config = {
  attributes: true,
  childList: true,
  subtree: true
};

const targetNode = document.getElementById('observed');
observer.observe(targetNode, config);

// Later: stop observing
observer.disconnect();
```

**Observing attribute changes:**
```javascript
const observer = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    if (mutation.type === 'attributes') {
      const oldValue = mutation.oldValue;
      const newValue = mutation.target.getAttribute(mutation.attributeName);
      console.log(`${mutation.attributeName}: ${oldValue} → ${newValue}`);
    }
  });
});

observer.observe(element, {
  attributes: true,
  attributeOldValue: true,
  attributeFilter: ['class', 'data-status']
});
```

**Observing child nodes:**
```javascript
const observer = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    mutation.addedNodes.forEach(node => {
      console.log('Added:', node);
    });
    mutation.removedNodes.forEach(node => {
      console.log('Removed:', node);
    });
  });
});

observer.observe(container, {
  childList: true,
  subtree: true
});
```

**Practical example - lazy loading images when added to DOM:**
```javascript
const imageObserver = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    mutation.addedNodes.forEach(node => {
      if (node.tagName === 'IMG' && node.dataset.src) {
        loadImage(node);
      }
      // Check descendants
      if (node.querySelectorAll) {
        node.querySelectorAll('img[data-src]').forEach(loadImage);
      }
    });
  });
});

function loadImage(img) {
  img.src = img.dataset.src;
  delete img.dataset.src;
}

imageObserver.observe(document.body, {
  childList: true,
  subtree: true
});
```

**Observing text content changes:**
```javascript
const observer = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    if (mutation.type === 'characterData') {
      console.log('Text changed:', mutation.target.textContent);
    }
  });
});

observer.observe(textNode, {
  characterData: true,
  characterDataOldValue: true
});
```

**Configuration options:**
```javascript
const config = {
  attributes: true,           // Watch attribute changes
  attributeOldValue: true,    // Record old attribute values
  attributeFilter: ['class'], // Only watch specific attributes
  childList: true,            // Watch child nodes
  subtree: true,              // Watch all descendants
  characterData: true,        // Watch text content
  characterDataOldValue: true // Record old text content
};
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
