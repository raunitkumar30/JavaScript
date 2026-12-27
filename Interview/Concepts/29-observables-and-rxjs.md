# Observables and RxJS

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q396 · What are the differences between promises and observables](#q396)
- [Q404 · What are the common use cases of observables](#q404)
- [Q405 · What is RxJS](#q405)
- [Q409 · What is an observable](#q409)

<a id="q396"></a>

## Q396 · What are the differences between promises and observables

Some of the major difference in a tabular form

| Promises                                                           | Observables                                                                              |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Emits only a single value at a time                                | Emits multiple values over a period of time(stream of values ranging from 0 to multiple) |
| Eager in nature; they are going to be called immediately           | Lazy in nature; they require subscription to be invoked                                  |
| Promise is always asynchronous even though it resolved immediately | Observable can be either synchronous or asynchronous                                     |
| Doesn't provide any operators                                      | Provides operators such as map, forEach, filter, reduce, retry, and retryWhen etc        |
| Cannot be canceled                                                 | Canceled by using unsubscribe() method                                                   |

[Back to contents](#contents)

<a id="q404"></a>

## Q404 · What are the common use cases of observables

Some of the most common use cases of observables are web sockets with push notifications, user input changes, repeating intervals, etc

[Back to contents](#contents)

<a id="q405"></a>

## Q405 · What is RxJS

RxJS (Reactive Extensions for JavaScript) is a library for implementing reactive programming using observables that makes it easier to compose asynchronous or callback-based code. It also provides utility functions for creating and working with observables.

[Back to contents](#contents)

<a id="q409"></a>

## Q409 · What is an observable

An Observable is basically a function that can return a stream of values either synchronously or asynchronously to an observer over time. The consumer can get the value by calling `subscribe()` method.
Let's look at a simple example of an Observable

```javascript
import { Observable } from "rxjs";

const observable = new Observable((observer) => {
  setTimeout(() => {
    observer.next("Message from a Observable!");
  }, 3000);
});

observable.subscribe((value) => console.log(value));
```

![Screenshot](../images/observables.png)

**Note:** Observables are not part of the JavaScript language yet but they are being proposed to be added to the language

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
