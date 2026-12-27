# Engines, runtimes, memory and performance

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q233 · What is nodejs](#q233)
- [Q299 · What is V8 JavaScript engine](#q299)
- [Q397 · What is heap](#q397)
- [Q403 · Is Node.js completely single threaded](#q403)
- [Q413 · What is deno](#q413)
- [Q456 · What are the possible reasons for memory leaks?](#q456)
- [Q457 · What are the optimization techniques of V8 engine?](#q457)
- [Q465 · What are hidden classes?](#q465)
- [Q466 · What is inline caching?](#q466)
- [Q485 · What are WeakRef and FinalizationRegistry used for?](#q485)
- [Q513 · What is the Performance API and how is it used for measuring performance?](#q513)

<a id="q233"></a>

## Q233 · What is nodejs

Node.js is a server-side platform built on Chrome's JavaScript runtime for easily building fast and scalable network applications. It is an event-based, non-blocking, asynchronous I/O runtime that uses Google's V8 JavaScript engine and libuv library.

[Back to contents](#contents)

<a id="q299"></a>

## Q299 · What is V8 JavaScript engine

V8 is an open source high-performance JavaScript engine used by the Google Chrome browser, written in C++. It is also being used in the node.js project. It implements ECMAScript and WebAssembly, and runs on Windows 7 or later, macOS 10.12+, and Linux systems that use x64, IA-32, ARM, or MIPS processors.
**Note:** It can run standalone, or can be embedded into any C++ application.

[Back to contents](#contents)

<a id="q397"></a>

## Q397 · What is heap

Heap(Or memory heap) is the memory location where objects are stored when we define variables. i.e, This is the place where all the memory allocations and de-allocation take place. Both heap and call-stack are two containers of JS runtime.
Whenever runtime comes across variables and function declarations in the code it stores them in the Heap.

![Screenshot](../images/heap.png)

[Back to contents](#contents)

<a id="q403"></a>

## Q403 · Is Node.js completely single threaded

Node is a single thread, but some of the functions included in the Node.js standard library(e.g, fs module functions) are not single threaded. i.e, Their logic runs outside of the Node.js single thread to improve the speed and performance of a program.

[Back to contents](#contents)

<a id="q413"></a>

## Q413 · What is deno

Deno is a simple, modern and secure runtime for JavaScript and TypeScript that uses V8 JavaScript engine and the Rust programming language. It solves the inherent problems of Node.Js and has been officially released in May 2018. Unlike Node.JS, by default Deno executes the code in a sandbox, which means that runtime has no access to below areas:

1. The file system
2. The network
3. Execution of other scripts
4. The environment variables

[Back to contents](#contents)

<a id="q456"></a>

## Q456 · What are the possible reasons for memory leaks?

Memory leaks can lead to poor performance, slow loading times and even crashes in web applications. Some of the common causes of memory leaks are listed below,

1. The execessive usage of global variables or omitting the `var` keyword in local scope.
2. Forgetting to clear the timers set up by `setTimeout` or `setInterval`.
3. Closures retain references to variables from their parent scope, which leads to variables might not garbage collected even they are no longer used.

[Back to contents](#contents)

<a id="q457"></a>

## Q457 · What are the optimization techniques of V8 engine?

V8 engine uses the below optimization techniques.

1. **Inline expansion:** It is a compiler optimization by replacing the function calls with the corresponding function blocks.
2. **Copy elision:** This is a compiler optimization method to prevent expensive extra objects from being duplicated or copied.
3. **Inline caching:** It is a runtime optimization technique where it caches the execution of older tasks those can be lookup while executing the same task in the future.

[Back to contents](#contents)

<a id="q465"></a>

## Q465 · What are hidden classes?

Since JavaScript is a dynamic programming language, you can add or remove properties and methods from objects on the fly at runtime. This nature of JavaScript increases the dynamic dictionary lookups(because objects implemented as HashTables in memory) for retrieving a property on an object.

Let's consider the following example to see how the additional properties `age` and `gender` added at runtime.

```javascript
function Person(name) {
  this.name = name;
}

var person1 = new Person("John");
var person2 = new Person("Randy");

person1.age = 40;
person1.gender = "Male";

person2.gender = "Female";
person2.age = 50;
```

As a result, this behavior leads to lower JavaScript performance compared to the contiguous buffer method used in non-dynamic languages. The V8 engine provided a solution named **hidden classes** to optimize the access time when retrieving a property on an object. This optimization is achieved by sharing hidden classes among objects created in a similar fashion. These hidden classes are attached to each and every object to track its shape.

When V8 engine sees the constructor function(e.g, Person) is declared, it creates a hidden class (let's say Class01) without any offsets. Once the first property assignment statement (`this.name = name`) is executed, V8 engine will create a new hidden class (let's say Class02), inheriting all properties from the previous hidden class (Class01), and assign the property to offset 0. This process enables compiler to skip dictionary lookup when you try to retrieve the same property(i.e, name). Instead, V8 will directly point to Class02. The same procedure happens when you add new properties to the object.

For example, adding `age` and `gender` properties to `Person` constructor leads to transition of hidden classes(Class02 -> Class03 -> Class04). If you create a second object(Person2) based on the same Person object, both Class01 and Class02 hidden classes are going to be shared. However, the hidden classes Class03 and Class04 cannot be shared because second object has been modified with a different order of properties assignment.

Since both the objects(person1 and person2) do not share the hidden classes, now V8 engine cannot use **Inline Caching** technique for the faster access of properties.

[Back to contents](#contents)

<a id="q466"></a>

## Q466 · What is inline caching?

Inline caching is an optimization technique based on the observation that repeated calls to same function tends to occur on same type of objects. The V8 compiler stores a cache of the type of objects that were passed as a parameter in recent method calls. Upon next time when same function is called, compiler can directly search for the type in cache.

Let's consider an example where the compiler stores the shape type in cache for repeated calls in the loop.

```js
let shape = { width: 30, height: 20 }; // Compiler store the type in cache as { width: <int>, height: <int>} after repeated calls

function area(obj) {
  //Calculate area
}
for (let i = 0; i < 100; i++) {
  area(shape);
}
```

After few successful calls of the same area method to its same hidden class, V8 engine omits the hidden class lookup and simply adds the offset of the property to the object pointer itself. As a result, it increases the execution speed.

There are mainly 3 types of inline caching possible:

1. Monomorphic: This is a optimized caching technique in which there can be always same type of objects passed.
2. Polymorphic: This ia slightly optimized caching technique in which limited number of different types of objects can be passed.
3. Megamorphic: It is an unoptimized caching in which any number of different objects can be passed.

[Back to contents](#contents)

<a id="q485"></a>

## Q485 · What are WeakRef and FinalizationRegistry used for?

`WeakRef` and `FinalizationRegistry` are advanced features (introduced in ES2021) for managing memory and object lifecycles in JavaScript. They provide low-level control over garbage collection behavior.

**WeakRef (Weak Reference):**

A `WeakRef` creates a weak reference to an object, meaning it doesn't prevent the object from being garbage collected. Unlike regular references, holding a WeakRef doesn't keep the object alive.

**Syntax:**

```javascript
const weakRef = new WeakRef(targetObject);
const obj = weakRef.deref(); // Get the object (or undefined if collected)
```

**WeakRef Examples:**

```javascript
// Creating a weak reference
let obj = { name: 'Important Data', value: 42 };
const weakRef = new WeakRef(obj);

// Access the object
console.log(weakRef.deref()); // { name: 'Important Data', value: 42 }

// Remove strong reference
obj = null;

// At some point, after garbage collection
console.log(weakRef.deref()); // undefined (object was collected)

// Practical use: Caching without memory leaks
class ImageCache {
  #cache = new Map();

  getImage(url) {
    const weakRef = this.#cache.get(url);
    if (weakRef) {
      const image = weakRef.deref();
      if (image) {
        console.log('Cache hit!');
        return image;
      }
    }

    // Load image if not in cache or was collected
    console.log('Cache miss, loading...');
    const newImage = this.loadImage(url);
    this.#cache.set(url, new WeakRef(newImage));
    return newImage;
  }

  loadImage(url) {
    // Simulate loading
    return { url, data: `Image data for ${url}` };
  }
}

const cache = new ImageCache();
const img1 = cache.getImage('photo.jpg'); // Cache miss
const img2 = cache.getImage('photo.jpg'); // Cache hit!
```

**FinalizationRegistry:**

`FinalizationRegistry` allows you to register callbacks that run after objects are garbage collected. This enables cleanup actions when objects are no longer needed.

**Syntax:**

```javascript
const registry = new FinalizationRegistry((heldValue) => {
  // Cleanup callback when object is garbage collected
  console.log('Cleaning up:', heldValue);
});

registry.register(targetObject, heldValue, unregisterToken);
```

**FinalizationRegistry Examples:**

```javascript
// Basic usage
const registry = new FinalizationRegistry((filename) => {
  console.log(`File ${filename} can be deleted - object was collected`);
  // Perform cleanup: close file handles, free resources, etc.
});

let fileObject = { name: 'temp.txt', handle: 'handle123' };
registry.register(fileObject, 'temp.txt');

// When fileObject is garbage collected, the callback runs
fileObject = null; // Remove strong reference

// Real-world example: Resource management
class FileManager {
  #registry = new FinalizationRegistry((filepath) => {
    this.#closeFile(filepath);
  });

  #openFiles = new Map();

  openFile(filepath) {
    const handle = this.#actuallyOpenFile(filepath);
    const file = { filepath, handle };

    this.#openFiles.set(filepath, handle);
    this.#registry.register(file, filepath);

    return file;
  }

  #actuallyOpenFile(filepath) {
    console.log(`Opening ${filepath}`);
    return { /* file handle */ };
  }

  #closeFile(filepath) {
    const handle = this.#openFiles.get(filepath);
    if (handle) {
      console.log(`Auto-closing ${filepath}`);
      // Close file handle
      this.#openFiles.delete(filepath);
    }
  }
}

// Database connection pooling
class ConnectionPool {
  #registry = new FinalizationRegistry((connectionId) => {
    console.log(`Connection ${connectionId} released`);
    this.#releaseConnection(connectionId);
  });

  #connections = new Map();

  getConnection() {
    const connectionId = Math.random().toString(36);
    const connection = { id: connectionId, query: () => {} };

    this.#connections.set(connectionId, connection);
    this.#registry.register(connection, connectionId);

    return connection;
  }

  #releaseConnection(connectionId) {
    this.#connections.delete(connectionId);
    // Return connection to pool
  }
}

// Using unregister token to prevent cleanup
const cleanupRegistry = new FinalizationRegistry((msg) => {
  console.log('Cleanup:', msg);
});

let importantObj = { data: 'important' };
const token = {}; // Unregister token

cleanupRegistry.register(importantObj, 'important data', token);

// Later, if you want to prevent cleanup
cleanupRegistry.unregister(token); // Callback won't run even after GC
```

**Combined Example - Cache with Cleanup:**

```javascript
class SmartCache {
  #cache = new Map();
  #registry = new FinalizationRegistry((key) => {
    console.log(`Removing cache entry: ${key}`);
    this.#cache.delete(key);
  });

  set(key, value) {
    const weakRef = new WeakRef(value);
    this.#cache.set(key, weakRef);
    this.#registry.register(value, key, weakRef);
  }

  get(key) {
    const weakRef = this.#cache.get(key);
    if (!weakRef) return undefined;

    const value = weakRef.deref();
    if (value === undefined) {
      // Object was collected, clean up map
      this.#cache.delete(key);
    }
    return value;
  }

  has(key) {
    return this.get(key) !== undefined;
  }

  delete(key) {
    const weakRef = this.#cache.get(key);
    if (weakRef) {
      this.#registry.unregister(weakRef);
      this.#cache.delete(key);
    }
  }
}

const cache = new SmartCache();
let data = { huge: 'dataset' };
cache.set('myData', data);

console.log(cache.get('myData')); // { huge: 'dataset' }

data = null; // Remove strong reference
// After GC, cache entry is automatically cleaned up
```

**Important Caveats:**

1. **Non-Deterministic**: Garbage collection timing is unpredictable
2. **No Guarantees**: The finalization callback may never run (e.g., if the process exits)
3. **Performance**: These are advanced features; use only when necessary
4. **Avoid Over-Use**: Regular JavaScript patterns are usually better
5. **Not for Critical Logic**: Don't rely on finalization for business logic

**When to Use:**

- ✅ Caching large objects that can be recreated
- ✅ Managing native resources (file handles, sockets)
- ✅ Automatic cleanup of external resources
- ✅ Memory-sensitive applications
- ❌ Not for regular object lifecycle management
- ❌ Not for critical cleanup (use explicit cleanup instead)

[Back to contents](#contents)

<a id="q513"></a>

## Q513 · What is the Performance API and how is it used for measuring performance?

The Performance API provides high-precision timing information for measuring web application performance.

**Basic timing:**
```javascript
// High-resolution timestamp
const start = performance.now();

// Some operation
for (let i = 0; i < 1000000; i++) {}

const end = performance.now();
console.log(`Operation took ${end - start} milliseconds`);
```

**Navigation timing:**
```javascript
// Get page load metrics
const perfData = performance.getEntriesByType('navigation')[0];

console.log('DNS lookup:', perfData.domainLookupEnd - perfData.domainLookupStart);
console.log('TCP connection:', perfData.connectEnd - perfData.connectStart);
console.log('Request time:', perfData.responseStart - perfData.requestStart);
console.log('Response time:', perfData.responseEnd - perfData.responseStart);
console.log('DOM processing:', perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart);
console.log('Total load time:', perfData.loadEventEnd - perfData.fetchStart);
```

**Custom performance marks and measures:**
```javascript
// Mark the start of an operation
performance.mark('operation-start');

// Do some work
await fetchData();
processData();

// Mark the end
performance.mark('operation-end');

// Measure the duration
performance.measure('operation', 'operation-start', 'operation-end');

// Get the measurement
const measures = performance.getEntriesByName('operation');
console.log(`Operation took ${measures[0].duration}ms`);

// Clean up
performance.clearMarks();
performance.clearMeasures();
```

**Resource timing:**
```javascript
// Get all resource timings
const resources = performance.getEntriesByType('resource');

resources.forEach(resource => {
  console.log(`${resource.name}:`);
  console.log(`  Duration: ${resource.duration}ms`);
  console.log(`  Size: ${resource.transferSize} bytes`);
  console.log(`  Type: ${resource.initiatorType}`);
});

// Filter specific resources
const images = performance.getEntriesByType('resource')
  .filter(r => r.initiatorType === 'img');
```

**Function execution time:**
```javascript
function measureFunction(fn, ...args) {
  const start = performance.now();
  const result = fn(...args);
  const end = performance.now();

  console.log(`${fn.name} took ${end - start}ms`);
  return result;
}

async function measureAsync(fn, ...args) {
  const start = performance.now();
  const result = await fn(...args);
  const end = performance.now();

  console.log(`${fn.name} took ${end - start}ms`);
  return result;
}

measureFunction(expensiveOperation, arg1, arg2);
await measureAsync(asyncOperation, arg1);
```

**Performance Observer (monitoring):**
```javascript
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach(entry => {
    console.log(`${entry.name}: ${entry.duration}ms`);
  });
});

// Observe specific entry types
observer.observe({ entryTypes: ['measure', 'resource', 'navigation'] });

// Later: disconnect
observer.disconnect();
```

**Real User Monitoring (RUM):**
```javascript
function sendPerformanceMetrics() {
  const navigation = performance.getEntriesByType('navigation')[0];

  const metrics = {
    dns: navigation.domainLookupEnd - navigation.domainLookupStart,
    tcp: navigation.connectEnd - navigation.connectStart,
    ttfb: navigation.responseStart - navigation.requestStart,
    download: navigation.responseEnd - navigation.responseStart,
    domInteractive: navigation.domInteractive - navigation.fetchStart,
    domComplete: navigation.domComplete - navigation.fetchStart,
    loadComplete: navigation.loadEventEnd - navigation.fetchStart
  };

  // Send to analytics
  fetch('/api/metrics', {
    method: 'POST',
    body: JSON.stringify(metrics)
  });
}

window.addEventListener('load', () => {
  setTimeout(sendPerformanceMetrics, 0);
});
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
