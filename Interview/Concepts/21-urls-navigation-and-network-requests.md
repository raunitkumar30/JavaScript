# URLs, navigation and network requests

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q024 · How do you decode or encode a URL in JavaScript?](#q024)
- [Q058 · What are server-sent events](#q058)
- [Q059 · How do you receive server-sent event notifications](#q059)
- [Q060 · How do you check browser support for server-sent events](#q060)
- [Q061 · What are the events available for server sent events](#q061)
- [Q079 · How do you access history in javascript](#q079)
- [Q097 · What is same-origin policy](#q097)
- [Q121 · How do you redirect new page in javascript](#q121)
- [Q124 · How do you get the current url with javascript](#q124)
- [Q125 · What are the various url properties of location object](#q125)
- [Q126 · How do you get query string values in javascript](#q126)
- [Q171 · How do you make synchronous HTTP request](#q171)
- [Q172 · How do you make asynchronous HTTP request](#q172)
- [Q212 · How do you encode an URL](#q212)
- [Q213 · How do you decode an URL](#q213)
- [Q286 · How do I modify the url without reloading the page](#q286)
- [Q289 · How to get the value from get parameters](#q289)
- [Q382 · How do you capture browser back button](#q382)
- [Q385 · What is AJAX](#q385)
- [Q387 · How to cancel a fetch request](#q387)
- [Q505 · What is the AbortController API and how is it used?](#q505)

<a id="q024"></a>

## Q024 · How do you decode or encode a URL in JavaScript?

`encodeURI()` function is used to encode an URL. This function requires a URL string as a parameter and return that encoded string.
`decodeURI()` function is used to decode an URL. This function requires an encoded URL string as parameter and return that decoded string.

**Note:** If you want to encode characters such as `/ ? : @ & = + $ #` then you need to use `encodeURIComponent()`.

```javascript
let uri = "employeeDetails?name=john&occupation=manager";
let encoded_uri = encodeURI(uri);
let decoded_uri = decodeURI(encoded_uri);
```

[Back to contents](#contents)

<a id="q058"></a>

## Q058 · What are server-sent events

Server-sent events (SSE) is a server push technology enabling a browser to receive automatic updates from a server via HTTP connection without resorting to polling. These are a one way communications channel - events flow from server to client only. This has been used in Facebook/Twitter/X updates, stock price updates, news feeds etc.

[Back to contents](#contents)

<a id="q059"></a>

## Q059 · How do you receive server-sent event notifications

The EventSource object is used to receive server-sent event notifications. For example, you can receive messages from server as below,

```javascript
if (typeof EventSource !== "undefined") {
  var source = new EventSource("sse_generator.js");
  source.onmessage = function (event) {
    document.getElementById("output").innerHTML += event.data + "<br>";
  };
}
```

[Back to contents](#contents)

<a id="q060"></a>

## Q060 · How do you check browser support for server-sent events

You can perform browser support for server-sent events before using it as below,

```javascript
if (typeof EventSource !== "undefined") {
  // Server-sent events supported. Let's have some code here!
} else {
  // No server-sent events supported
}
```

[Back to contents](#contents)

<a id="q061"></a>

## Q061 · What are the events available for server sent events

Below are the list of events available for server sent events
| Event | Description |
|---- | ---------
| onopen | It is used when a connection to the server is opened |
| onmessage | This event is used when a message is received |
| onerror | It happens when an error occurs|

[Back to contents](#contents)

<a id="q079"></a>

## Q079 · How do you access history in javascript

The window.history object contains the browser's history. You can load previous and next URLs in the history using back() and next() methods.

```javascript
function goBack() {
  window.history.back();
}
function goForward() {
  window.history.forward();
}
```

**Note:** You can also access history without window prefix.

[Back to contents](#contents)

<a id="q097"></a>

## Q097 · What is same-origin policy

The same-origin policy is a policy that prevents JavaScript from making requests across domain boundaries. An origin is defined as a combination of URI scheme, hostname, and port number. If you enable this policy then it prevents a malicious script on one page from obtaining access to sensitive data on another web page using Document Object Model(DOM).

[Back to contents](#contents)

<a id="q121"></a>

## Q121 · How do you redirect new page in javascript

In vanilla javascript, you can redirect to a new page using the `location` property of window object. The syntax would be as follows,

```javascript
function redirect() {
  window.location.href = "newPage.html";
}
```

[Back to contents](#contents)

<a id="q124"></a>

## Q124 · How do you get the current url with javascript

You can use `window.location.href` expression to get the current url path and you can use the same expression for updating the URL too. You can also use `document.URL` for read-only purposes but this solution has issues in FF.

```javascript
console.log("location.href", window.location.href); // Returns full URL
```

[Back to contents](#contents)

<a id="q125"></a>

## Q125 · What are the various url properties of location object

The below `Location` object properties can be used to access URL components of the page,

1. href - The entire URL
2. protocol - The protocol of the URL
3. host - The hostname and port of the URL
4. hostname - The hostname of the URL
5. port - The port number in the URL
6. pathname - The path name of the URL
7. search - The query portion of the URL
8. hash - The anchor portion of the URL

[Back to contents](#contents)

<a id="q126"></a>

## Q126 · How do you get query string values in javascript

You can use URLSearchParams to get query string values in javascript. Let's see an example to get the client code value from URL query string,

```javascript
const urlParams = new URLSearchParams(window.location.search);
const clientCode = urlParams.get("clientCode");
```

[Back to contents](#contents)

<a id="q171"></a>

## Q171 · How do you make synchronous HTTP request

Browsers provide an XMLHttpRequest object which can be used to make synchronous HTTP requests from JavaScript.

```javascript
function httpGet(theUrl) {
  var xmlHttpReq = new XMLHttpRequest();
  xmlHttpReq.open("GET", theUrl, false); // false for synchronous request
  xmlHttpReq.send(null);
  return xmlHttpReq.responseText;
}
```

[Back to contents](#contents)

<a id="q172"></a>

## Q172 · How do you make asynchronous HTTP request

Browsers provide an XMLHttpRequest object which can be used to make asynchronous HTTP requests from JavaScript by passing the 3rd parameter as true.

```javascript
function httpGetAsync(theUrl, callback) {
  var xmlHttpReq = new XMLHttpRequest();
  xmlHttpReq.onreadystatechange = function () {
    if (xmlHttpReq.readyState == 4 && xmlHttpReq.status == 200)
      callback(xmlHttpReq.responseText);
  };
  xmlHttpReq.open("GET", theUrl, true); // true for asynchronous
  xmlHttpReq.send(null);
}
```

Today this is considered deprecated, because an async `fetch` call (in browsers later than 2016) is simpler and more robust.

[Back to contents](#contents)

<a id="q212"></a>

## Q212 · How do you encode an URL

The `encodeURI()` function is used to encode complete URI which has special characters except (, / ? : @ & = + $ #) characters.

```javascript
var uri = "https://mozilla.org/?x=шеллы";
var encoded = encodeURI(uri);
console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B
```

[Back to contents](#contents)

<a id="q213"></a>

## Q213 · How do you decode an URL

The `decodeURI()` function is used to decode a Uniform Resource Identifier (URI) previously created by `encodeURI()`.

```javascript
var uri = "https://mozilla.org/?x=шеллы";
var encoded = encodeURI(uri);
console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B
try {
  console.log(decodeURI(encoded)); // "https://mozilla.org/?x=шеллы"
} catch (e) {
  // catches a malformed URI
  console.error(e);
}
```

[Back to contents](#contents)

<a id="q286"></a>

## Q286 · How do I modify the url without reloading the page

The `window.location.href` property will be helpful to modify the url but it reloads the page. HTML5 introduced the `history.pushState()` and `history.replaceState()` methods, which allow you to add and modify history entries, respectively. For example, you can use pushState as below,

```javascript
window.history.pushState("page2", "Title", "/page2.html");
```

This mechanism is used by routing libraries of frameworks like React and Angular in order to simulate the behaviour of a multi-page-website, even though they are only SPA (Single Page Applications).

[Back to contents](#contents)

<a id="q289"></a>

## Q289 · How to get the value from get parameters

The `new URL()` object accepts the url string and `searchParams` property of this object can be used to access the get parameters.

```javascript
let urlString = "http://www.some-domain.com/about.html?x=1&y=2&z=3"; //window.location.href
let url = new URL(urlString);
let parameterZ = url.searchParams.get("z");
console.log(parameterZ); // 3
```

[Back to contents](#contents)

<a id="q382"></a>

## Q382 · How do you capture browser back button

The `beforeunload` event is triggered when the window, the document and its resources are about to be unloaded. This event is helpful to warn users about losing the current data and detect back button event.

```javascript
window.addEventListener("beforeunload", () => {
  console.log("Clicked browser back button");
});
```

You can also use `popstate` event to detect the browser back button.
**Note:** The history entry has been activated using `history.pushState` method.

```javascript
window.addEventListener("popstate", () => {
  console.log("Clicked browser back button");
  box.style.backgroundColor = "white";
});

const box = document.getElementById("div");

box.addEventListener("click", () => {
  box.style.backgroundColor = "blue";
  window.history.pushState({}, null, null);
});
```


In the preceeding code, When the box element clicked, its background color appears in blue color and changed to while color upon clicking the browser back button using `popstate` event handler. The `state` property of `popstate` contains the copy of history entry's state object.

[Back to contents](#contents)

<a id="q385"></a>

## Q385 · What is AJAX

AJAX stands for Asynchronous JavaScript and XML and it is a group of related technologies(HTML, CSS, JavaScript, XMLHttpRequest API etc) used to display data asynchronously. i.e. We can send data to the server and get data from the server without reloading the web page.

[Back to contents](#contents)

<a id="q387"></a>

## Q387 · How to cancel a fetch request

Until a few days back, One shortcoming of native promises is no direct way to cancel a fetch request. But the new `AbortController` from js specification allows you to use a signal to abort one or multiple fetch calls.
The basic flow of cancelling a fetch request would be as below,

1. Create an `AbortController` instance
2. Get the signal property of an instance and pass the signal as a fetch option for signal
3. Call the AbortController's abort property to cancel all fetches that use that signal
   For example, passing the same signal to multiple fetch calls will cancel all requests with that signal,

```javascript
const controller = new AbortController();
const { signal } = controller;

fetch("http://localhost:8000", { signal })
  .then((response) => {
    console.log(`Request 1 is complete!`);
  })
  .catch((e) => {
    if (e.name === "AbortError") {
      // We know it's been canceled!
    }
  });

fetch("http://localhost:8000", { signal })
  .then((response) => {
    console.log(`Request 2 is complete!`);
  })
  .catch((e) => {
    if (e.name === "AbortError") {
      // We know it's been canceled!
    }
  });

// Wait 2 seconds to abort both requests
setTimeout(() => controller.abort(), 2000);
```

[Back to contents](#contents)

<a id="q505"></a>

## Q505 · What is the AbortController API and how is it used?

The AbortController API provides a way to abort one or more asynchronous operations, particularly useful for canceling fetch requests.

**Basic usage:**
```javascript
const controller = new AbortController();
const signal = controller.signal;

fetch('https://api.example.com/data', { signal })
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(err => {
    if (err.name === 'AbortError') {
      console.log('Fetch aborted');
    }
  });

// Cancel the request
controller.abort();
```

**Timeout implementation:**
```javascript
function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  return fetch(url, { signal: controller.signal })
    .then(response => {
      clearTimeout(timeoutId);
      return response;
    })
    .catch(err => {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        throw new Error('Request timed out');
      }
      throw err;
    });
}

fetchWithTimeout('https://api.example.com/slow-endpoint', 3000);
```

**Canceling multiple requests:**
```javascript
const controller = new AbortController();
const signal = controller.signal;

Promise.all([
  fetch('/api/users', { signal }),
  fetch('/api/posts', { signal }),
  fetch('/api/comments', { signal })
]).catch(err => {
  if (err.name === 'AbortError') {
    console.log('All requests aborted');
  }
});

// Cancel all requests
controller.abort();
```

**React component example:**
```javascript
useEffect(() => {
  const controller = new AbortController();

  async function fetchData() {
    try {
      const response = await fetch('/api/data', {
        signal: controller.signal
      });
      const data = await response.json();
      setData(data);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err);
      }
    }
  }

  fetchData();

  // Cleanup: abort on unmount
  return () => controller.abort();
}, []);
```

**Custom abortable operations:**
```javascript
function abortablePromise(promise, signal) {
  return new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => {
      reject(new DOMException('Aborted', 'AbortError'));
    });

    promise.then(resolve, reject);
  });
}

const controller = new AbortController();
abortablePromise(
  new Promise(resolve => setTimeout(resolve, 5000)),
  controller.signal
).catch(err => console.log(err.name)); // 'AbortError'

controller.abort();
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
