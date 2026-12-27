# Maps, sets and binary data

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q008 · How do you compare Object and Map](#q008)
- [Q205 · What is a WeakSet](#q205)
- [Q206 · What are the differences between WeakSet and Set](#q206)
- [Q207 · List down the collection of methods available on WeakSet](#q207)
- [Q208 · What is a WeakMap](#q208)
- [Q209 · What are the differences between WeakMap and Map](#q209)
- [Q210 · List down the collection of methods available on WeakMap](#q210)
- [Q322 · What are typed arrays](#q322)
- [Q338 · What is ArrayBuffer](#q338)
- [Q498 · What are the differences between Map and Object for storing key-value pairs?](#q498)
- [Q514 · What are the differences between SharedArrayBuffer and ArrayBuffer?](#q514)
- [Q516 · What is the Atomics API and when should it be used?](#q516)

<a id="q008"></a>

## Q008 · How do you compare Object and Map

**Objects** and **Maps** both allow you to associate keys with values, retrieve those values, delete keys, and check if a key exists. Historically, Objects have been used as Maps, but there are several key differences that make `Map` a better choice in certain scenarios:

| Feature                  | Object                                              | Map                                                      |
|--------------------------|-----------------------------------------------------|----------------------------------------------------------|
| **Key Types**            | Only strings and symbols are valid keys             | Any value can be used as a key (objects, functions, primitives) |
| **Key Order**            | Keys are unordered (in practice, insertion order is mostly preserved for string keys, but not guaranteed) | Keys are ordered by insertion; iteration follows insertion order |
| **Size Property**        | No built-in way to get the number of keys; must use `Object.keys(obj).length` | Use the `.size` property for the number of entries        |
| **Iterability**          | Not directly iterable; must use `Object.keys`, `Object.values`, or `Object.entries` | Directly iterable with `for...of`, `.keys()`, `.values()`, `.entries()` |
| **Prototype**            | Has a prototype chain; may have default properties that can collide with custom keys (can be avoided with `Object.create(null)`) | Does not have a prototype, so there are no default keys   |
| **Performance**          | May be less efficient for frequent additions/removals | Optimized for frequent additions and deletions            |
| **Serialization**        | Can be easily serialized to JSON                    | Cannot be directly serialized to JSON                     |

[Back to contents](#contents)

<a id="q205"></a>

## Q205 · What is a WeakSet

A `WeakSet` is used to store a collection of weakly(weak references) held objects. The syntax would be as follows,

```javascript
new WeakSet([iterable]);
```

Let's see the below example to explain it's behavior,

```javascript
var ws = new WeakSet();
var user = {};
ws.add(user);
ws.has(user); // true
ws.delete(user); // removes user from the set
ws.has(user); // false, user has been removed
```

[Back to contents](#contents)

<a id="q206"></a>

## Q206 · What are the differences between WeakSet and Set

The main difference is that references to objects in `Set` are strong while references to objects in `WeakSet` are weak. i.e, An object in `WeakSet` can be garbage collected if there is no other reference to it.
Other differences are:

1. `Set` can store any value whereas `WeakSet` can store only collections of objects
2. `WeakSet` does not have size property unlike `Set`
3. `WeakSet` does not have methods such as clear, keys, values, entries, forEach.
4. `WeakSet` is not iterable.

[Back to contents](#contents)

<a id="q207"></a>

## Q207 · List down the collection of methods available on WeakSet

Below are the list of methods available on `WeakSet`,

1. `add(value)`: A new object is appended with the given value
2. `delete(value)`: Deletes the value from the collection.
3. `has(value)`: It returns true if the value is present in the collection, otherwise it returns false.

Let's see the functionality of all the above methods in an example,

```javascript
var weakSetObject = new WeakSet();
var firstObject = {};
var secondObject = {};
// add(value)
weakSetObject.add(firstObject);
weakSetObject.add(secondObject);
console.log(weakSetObject.has(firstObject)); //true
weakSetObject.delete(secondObject);
```

[Back to contents](#contents)

<a id="q208"></a>

## Q208 · What is a WeakMap

A `WeakMap` object is a collection of key/value pairs in which the keys are weakly referenced. In this case, keys must be objects and the values can be arbitrary values. The syntax looks like the following:

```javascript
new WeakMap([iterable]);
```

Let's see the below example to explain it's behavior,

```javascript
var ws = new WeakMap();
var user = {};
ws.set(user);
ws.has(user); // true
ws.delete(user); // removes user from the map
ws.has(user); // false, user has been removed
```

[Back to contents](#contents)

<a id="q209"></a>

## Q209 · What are the differences between WeakMap and Map

The main difference is that references to key objects in `Map` are strong while references to key objects in `WeakMap` are weak. i.e, A key object in `WeakMap` can be garbage collected if there is no other reference to it.
Other differences are,

1. `Map` can store any key type whereas `WeakMap` can store only collections of key objects
2. `WeakMap` does not have size property unlike `Map`
3. `WeakMap` does not have methods such as clear, keys, values, entries, forEach.
4. `WeakMap` is not iterable.

[Back to contents](#contents)

<a id="q210"></a>

## Q210 · List down the collection of methods available on WeakMap

Below are the list of methods available on `WeakMap`,

1. `set(key, value)`: Sets the value for the key in the `WeakMap` object. Returns the `WeakMap` object.
2. `delete(key)`: Removes any value associated to the key.
3. `has(key)`: Returns a Boolean asserting whether a value has been associated to the key in the `WeakMap` object or not.
4. `get(key)`: Returns the value associated to the key, or undefined if there is none.
   Let's see the functionality of all the above methods in an example,

```javascript
var weakMapObject = new WeakMap();
var firstObject = {};
var secondObject = {};
// set(key, value)
weakMapObject.set(firstObject, "John");
weakMapObject.set(secondObject, 100);
console.log(weakMapObject.has(firstObject)); //true
console.log(weakMapObject.get(firstObject)); // John
weakMapObject.delete(secondObject);
```

[Back to contents](#contents)

<a id="q322"></a>

## Q322 · What are typed arrays

Typed arrays are array-like objects from ECMAScript 6 API for handling binary data. JavaScript provides 12 Typed array types,

1. Int8Array: An array of 8-bit signed integers
2. Uint8Array: An array of 8-bit unsigned integers
3. Uint8ClampedArray: An array of 8-bit unsigned integers clamped to 0-255
4. Int16Array: An array of 16-bit signed integers
5. Uint16Array: An array of 16-bit unsigned integers
6. Int32Array: An array of 32-bit signed integers
7. Uint32Array: An array of 32-bit unsigned integers
8. BigInt64Array: An array of 64-bit signed BigInts
9. BigUint64Array: An array of 64-bit unsigned BigInts
10. Float16Array: An array of 16-bit floating point numbers
11. Float32Array: An array of 32-bit floating point numbers
12. Float64Array: An array of 64-bit floating point numbers

For example, you can create an array of 8-bit signed integers as below

```javascript
const a = new Int8Array();
// You can pre-allocate n bytes
const bytes = 1024;
const a = new Int8Array(bytes);
```

[Back to contents](#contents)

<a id="q338"></a>

## Q338 · What is ArrayBuffer

An ArrayBuffer object is used to represent a generic, fixed-length raw binary data buffer. You can create it as below,

```javascript
let buffer = new ArrayBuffer(16); // create a buffer of length 16
alert(buffer.byteLength); // 16
```

To manipulate an ArrayBuffer, we need to use a “view” object.

```javascript
//Create a DataView referring to the buffer
let view = new DataView(buffer);
```

[Back to contents](#contents)

<a id="q498"></a>

## Q498 · What are the differences between Map and Object for storing key-value pairs?

While both Map and Object store key-value pairs, they have significant differences:

**Key types:**
```javascript
// Object - keys are always strings or symbols
const obj = {};
obj[1] = 'one';
console.log(Object.keys(obj)); // ['1'] - converted to string

// Map - keys can be any type
const map = new Map();
map.set(1, 'one');
map.set({}, 'object');
map.set(() => {}, 'function');
```

**Size property:**
```javascript
const map = new Map([['a', 1], ['b', 2]]);
console.log(map.size); // 2

const obj = { a: 1, b: 2 };
console.log(Object.keys(obj).length); // Manual counting
```

**Iteration:**
```javascript
const map = new Map([['a', 1], ['b', 2]]);

// Map is directly iterable
for (const [key, value] of map) {
  console.log(key, value);
}

// Object requires Object.entries()
for (const [key, value] of Object.entries(obj)) {
  console.log(key, value);
}
```

**Comparison table:**

| Feature | Map | Object |
|---------|-----|--------|
| Key types | Any type | String/Symbol only |
| Size | `map.size` | `Object.keys(obj).length` |
| Iteration | Direct iteration | Requires conversion |
| Order | Insertion order guaranteed | Not guaranteed (pre-ES2015) |
| Performance | Better for frequent additions/deletions | Better for simple lookups |
| Prototype | No prototype pollution risk | Has prototype chain |
| JSON support | No direct support | Native support |

**When to use Map:**
```javascript
// Frequent additions and deletions
const cache = new Map();
cache.set(key1, value1);
cache.delete(key1);

// Non-string keys
const weakMap = new Map();
const domElement = document.getElementById('btn');
weakMap.set(domElement, { clicks: 0 });
```

**When to use Object:**
```javascript
// Simple data structures
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

// JSON serialization needed
const data = { name: 'John', age: 30 };
JSON.stringify(data);
```

[Back to contents](#contents)

<a id="q514"></a>

## Q514 · What are the differences between SharedArrayBuffer and ArrayBuffer?

SharedArrayBuffer and ArrayBuffer are both fixed-length binary data buffers, but SharedArrayBuffer allows sharing memory between multiple workers/threads.

**ArrayBuffer (not shared):**
```javascript
// Regular ArrayBuffer
const buffer = new ArrayBuffer(16);
const view = new Int32Array(buffer);

view[0] = 42;
console.log(view[0]); // 42

// Transferable but not shared
worker.postMessage(buffer, [buffer]);
// buffer is now neutered (length = 0)
```

**SharedArrayBuffer (shared memory):**
```javascript
// Main thread
const sharedBuffer = new SharedArrayBuffer(16);
const sharedView = new Int32Array(sharedBuffer);

sharedView[0] = 42;

// Send to worker (shared, not transferred)
worker.postMessage(sharedBuffer);

// Both main thread and worker can access the same memory
sharedView[0] = 100; // Worker will see this change
```

**Key differences:**

| ArrayBuffer | SharedArrayBuffer |
|-------------|-------------------|
| Single context only | Multiple contexts (workers/threads) |
| Transferred (moved) between workers | Shared between workers |
| No synchronization needed | Requires Atomics for safe access |
| Always available | Requires secure context (HTTPS) |
| Original becomes neutered after transfer | Original remains valid |

**Using Atomics with SharedArrayBuffer:**
```javascript
// Main thread
const sab = new SharedArrayBuffer(4);
const view = new Int32Array(sab);

worker.postMessage(sab);

// Atomic operations
Atomics.store(view, 0, 42);        // Write atomically
Atomics.add(view, 0, 10);          // Add 10 atomically
const value = Atomics.load(view, 0); // Read atomically

// Wait/notify pattern
Atomics.wait(view, 0, 0);          // Wait until value changes
Atomics.notify(view, 0, 1);        // Wake one waiter
```

**Worker communication example:**
```javascript
// Main thread
const sharedBuffer = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT * 2);
const sharedArray = new Int32Array(sharedBuffer);

const worker = new Worker('worker.js');
worker.postMessage({ buffer: sharedBuffer });

// Increment counter atomically
setInterval(() => {
  const oldValue = Atomics.add(sharedArray, 0, 1);
  console.log('Main thread incremented to:', oldValue + 1);
}, 1000);

// worker.js
self.onmessage = function(e) {
  const sharedArray = new Int32Array(e.data.buffer);

  setInterval(() => {
    const oldValue = Atomics.add(sharedArray, 1, 1);
    console.log('Worker incremented to:', oldValue + 1);
  }, 1000);
};
```

**Security requirements for SharedArrayBuffer:**
```javascript
// Requires these headers:
// Cross-Origin-Opener-Policy: same-origin
// Cross-Origin-Embedder-Policy: require-corp

// Check availability
if (typeof SharedArrayBuffer !== 'undefined') {
  console.log('SharedArrayBuffer is available');
} else {
  console.log('SharedArrayBuffer is not available');
}
```

[Back to contents](#contents)

<a id="q516"></a>

## Q516 · What is the Atomics API and when should it be used?

The Atomics API provides atomic operations on SharedArrayBuffer, ensuring thread-safe access to shared memory in multi-threaded JavaScript (workers).

**Basic atomic operations:**
```javascript
const sab = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT * 4);
const view = new Int32Array(sab);

// Atomic store - write a value
Atomics.store(view, 0, 42);

// Atomic load - read a value
const value = Atomics.load(view, 0); // 42

// Atomic add - add and return old value
const oldValue = Atomics.add(view, 0, 10); // returns 42, view[0] is now 52

// Atomic sub - subtract
Atomics.sub(view, 0, 2); // view[0] is now 50

// Atomic exchange - swap values
const prev = Atomics.exchange(view, 0, 100); // returns 50, view[0] is now 100

// Compare and exchange
const replaced = Atomics.compareExchange(view, 0, 100, 200);
// If view[0] === 100, set it to 200 and return 100
// Otherwise, return current value
```

**Wait and notify (worker synchronization):**
```javascript
// Main thread
const sab = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
const view = new Int32Array(sab);

worker.postMessage(sab);

// Wait for worker to set value to 1
Atomics.wait(view, 0, 0); // Blocks until view[0] !== 0
console.log('Worker has finished');

// Worker thread
self.onmessage = function(e) {
  const view = new Int32Array(e.data);

  // Do some work
  performTask();

  // Signal completion
  Atomics.store(view, 0, 1);
  Atomics.notify(view, 0, 1); // Wake up one waiting thread
};
```

**Mutex implementation:**
```javascript
class Mutex {
  constructor(sab, index) {
    this.sab = sab;
    this.index = index;
  }

  lock() {
    const view = new Int32Array(this.sab);
    while (true) {
      const oldValue = Atomics.compareExchange(view, this.index, 0, 1);
      if (oldValue === 0) {
        return; // Successfully acquired lock
      }
      Atomics.wait(view, this.index, 1); // Wait if locked
    }
  }

  unlock() {
    const view = new Int32Array(this.sab);
    Atomics.store(view, this.index, 0);
    Atomics.notify(view, this.index, 1);
  }
}

// Usage
const mutex = new Mutex(sab, 0);
mutex.lock();
try {
  // Critical section
  criticalOperation();
} finally {
  mutex.unlock();
}
```

**Counter with atomic operations:**
```javascript
class AtomicCounter {
  constructor() {
    this.sab = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
    this.view = new Int32Array(this.sab);
  }

  increment() {
    return Atomics.add(this.view, 0, 1) + 1;
  }

  decrement() {
    return Atomics.sub(this.view, 0, 1) - 1;
  }

  get value() {
    return Atomics.load(this.view, 0);
  }

  set value(val) {
    Atomics.store(this.view, 0, val);
  }
}
```

**Available atomic operations:**
```javascript
// Arithmetic
Atomics.add(typedArray, index, value)
Atomics.sub(typedArray, index, value)

// Bitwise
Atomics.and(typedArray, index, value)
Atomics.or(typedArray, index, value)
Atomics.xor(typedArray, index, value)

// Memory
Atomics.load(typedArray, index)
Atomics.store(typedArray, index, value)
Atomics.exchange(typedArray, index, value)
Atomics.compareExchange(typedArray, index, expectedValue, replacementValue)

// Synchronization
Atomics.wait(typedArray, index, value, timeout)
Atomics.notify(typedArray, index, count)

// Utility
Atomics.isLockFree(size)
```

**When to use Atomics:**
- Sharing data between web workers
- Implementing locks, semaphores, or other synchronization primitives
- Building concurrent data structures
- High-performance parallel computing
- Avoiding race conditions in shared memory

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
