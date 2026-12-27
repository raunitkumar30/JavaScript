# Workers, messaging and progressive web apps

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q032 · What is a service worker](#q032)
- [Q033 · How do you manipulate DOM using a service worker](#q033)
- [Q034 · How do you reuse information across service worker restarts](#q034)
- [Q037 · What is a post message](#q037)
- [Q049 · How do you check web workers browser support](#q049)
- [Q050 · Give an example of a web worker](#q050)
- [Q051 · What are the restrictions of web workers on DOM](#q051)
- [Q118 · What are PWAs](#q118)
- [Q141 · What is an app shell model](#q141)
- [Q327 · Is PostMessage secure](#q327)
- [Q328 · What are the problems with postmessage target origin as wildcard](#q328)
- [Q329 · How do you avoid receiving postMessages from attackers](#q329)
- [Q330 · Can I avoid using postMessages completely](#q330)
- [Q331 · Is postMessages synchronous](#q331)

<a id="q032"></a>

## Q032 · What is a service worker

A Service worker is basically a script (JavaScript file) that runs in the background, separate from a web page and provides features that don't need a web page or user interaction. Some of the major features of service workers are Rich offline experiences(offline first web application development), periodic background syncs, push notifications, intercept and handle network requests and programmatically managing a cache of responses.

[Back to contents](#contents)

<a id="q033"></a>

## Q033 · How do you manipulate DOM using a service worker

Service worker can't access the DOM directly. But it can communicate with the pages it controls by responding to messages sent via the `postMessage` interface, and those pages can manipulate the DOM.

[Back to contents](#contents)

<a id="q034"></a>

## Q034 · How do you reuse information across service worker restarts

The problem with service worker is that it gets terminated when not in use, and restarted when it's next needed, so you cannot rely on global state within a service worker's `onfetch` and `onmessage` handlers. In this case, service workers will have access to IndexedDB API in order to persist and reuse across restarts.

[Back to contents](#contents)

<a id="q037"></a>

## Q037 · What is a post message

Post message is a method that enables cross-origin communication between Window objects.(i.e, between a page and a pop-up that it spawned, or between a page and an iframe embedded within it). Generally, scripts on different pages are allowed to access each other if and only if the pages follow same-origin policy(i.e, pages share the same protocol, port number, and host).

[Back to contents](#contents)

<a id="q049"></a>

## Q049 · How do you check web workers browser support

You need to check browser support for web workers before using it

```javascript
if (typeof Worker !== "undefined") {
  // code for Web worker support.
} else {
  // Sorry! No Web Worker support..
}
```

[Back to contents](#contents)

<a id="q050"></a>

## Q050 · Give an example of a web worker

You need to follow below steps to start using web workers for counting example

1. Create a Web Worker File: You need to write a script to increment the count value. Let's name it as counter.js

```javascript
let i = 0;

function timedCount() {
  i = i + 1;
  postMessage(i);
  setTimeout("timedCount()", 500);
}

timedCount();
```

Here postMessage() method is used to post a message back to the HTML page

2. Create a Web Worker Object: You can create a web worker object by checking for browser support. Let's name this file as web_worker_example.js

```javascript
if (typeof w == "undefined") {
  w = new Worker("counter.js");
}
```

and we can receive messages from web worker

```javascript
w.onmessage = function (event) {
  document.getElementById("message").innerHTML = event.data;
};
```

3. Terminate a Web Worker:
   Web workers will continue to listen for messages (even after the external script is finished) until it is terminated. You can use the terminate() method to terminate listening to the messages.

```javascript
w.terminate();
```

4. Reuse the Web Worker: If you set the worker variable to undefined you can reuse the code

```javascript
w = undefined;
```

[Back to contents](#contents)

<a id="q051"></a>

## Q051 · What are the restrictions of web workers on DOM

WebWorkers don't have access to below javascript objects since they are defined in an external files

1. Window object
2. Document object
3. Parent object

[Back to contents](#contents)

<a id="q118"></a>

## Q118 · What are PWAs

Progressive web applications (PWAs) are a type of mobile app delivered through the web, built using common web technologies including HTML, CSS and JavaScript. These PWAs are deployed to servers, accessible through URLs, and indexed by search engines.

[Back to contents](#contents)

<a id="q141"></a>

## Q141 · What is an app shell model

An application shell (or app shell) architecture is one way to build a Progressive Web App that reliably and instantly loads on your users' screens, similar to what you see in native applications. It is useful for getting some initial HTML to the screen fast without a network.

[Back to contents](#contents)

<a id="q327"></a>

## Q327 · Is PostMessage secure

Yes, postMessages can be considered very secure as long as the programmer/developer is careful about checking the origin and source of an arriving message. But if you try to send/receive a message without verifying its source will create cross-site scripting attacks.

[Back to contents](#contents)

<a id="q328"></a>

## Q328 · What are the problems with postmessage target origin as wildcard

The second argument of postMessage method specifies which origin is allowed to receive the message. If you use the wildcard “\*” as an argument then any origin is allowed to receive the message. In this case, there is no way for the sender window to know if the target window is at the target origin when sending the message. If the target window has been navigated to another origin, the other origin would receive the data. Hence, this may lead to XSS vulnerabilities.

```javascript
targetWindow.postMessage(message, "*");
```

[Back to contents](#contents)

<a id="q329"></a>

## Q329 · How do you avoid receiving postMessages from attackers

Since the listener listens for any message, an attacker can trick the application by sending a message from the attacker’s origin, which gives an impression that the receiver received the message from the actual sender’s window. You can avoid this issue by validating the origin of the message on the receiver's end using the “message.origin” attribute.

For example, let's check the sender's origin [http://www.some-sender.com](http://www.some-sender.com) on receiver side [www.some-receiver.com](http://www.some-receiver.com),

```javascript
//Listener on http://www.some-receiver.com/
window.addEventListener("message", function(message){
    if(/^http://www\.some-sender\.com$/.test(message.origin)){
         console.log('You received the data from valid sender', message.data);
   }
});
```

[Back to contents](#contents)

<a id="q330"></a>

## Q330 · Can I avoid using postMessages completely

You cannot avoid using postMessages completely(or 100%). Even though your application doesn’t use postMessage considering the risks, a lot of third party scripts use postMessage to communicate with the third party service. So your application might be using postMessage without your knowledge.

[Back to contents](#contents)

<a id="q331"></a>

## Q331 · Is postMessages synchronous

The postMessages are synchronous in IE8 browser but they are asynchronous in IE9 and all other modern browsers (i.e, IE9+, Firefox, Chrome, Safari).Due to this asynchronous behaviour, we use a callback mechanism when the postMessage is returned.

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
