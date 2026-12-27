# Iterators and generators

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q236 · What is an Iterator](#q236)
- [Q237 · How does synchronous iteration works](#q237)
- [Q325 · What is for...of statement](#q325)
- [Q414 · How do you make an object iterable in javascript](#q414)
- [Q420 · What are the different kinds of generators](#q420)
- [Q421 · What are the built-in iterables](#q421)
- [Q422 · What are the differences between for...of and for...in statements](#q422)
- [Q491 · What are generator functions and how do they work?](#q491)
- [Q499 · What is the purpose of Symbol.iterator and how do you use it?](#q499)
- [Q501 · What are async iterators and how are they different from regular iterators?](#q501)
- [Q507 · What is the difference between synchronous and asynchronous generators?](#q507)

<a id="q236"></a>

## Q236 · What is an Iterator

An iterator is an object which defines a sequence and a return value upon its termination. It implements the Iterator protocol with a `next()` method which returns an object with two properties: `value` (the next value in the sequence) and `done` (which is true if the last value in the sequence has been consumed).

[Back to contents](#contents)

<a id="q237"></a>

## Q237 · How does synchronous iteration works

Synchronous iteration was introduced in ES6 and it works with below set of components,

**Iterable:** It is an object which can be iterated over via a method whose key is Symbol.iterator.

**Iterator:** It is an object returned by invoking `[Symbol.iterator]()` on an iterable. This iterator object wraps each iterated element in an object and returns it via `next()` method one by one.

**IteratorResult:** It is an object returned by `next()` method. The object contains two properties; the `value` property contains an iterated element and the `done` property determines whether the element is the last element or not.

Let's demonstrate synchronous iteration with an array as below

```javascript
const iterable = ["one", "two", "three"];
const iterator = iterable[Symbol.iterator]();
console.log(iterator.next()); // { value: 'one', done: false }
console.log(iterator.next()); // { value: 'two', done: false }
console.log(iterator.next()); // { value: 'three', done: false }
console.log(iterator.next()); // { value: 'undefined, done: true }
```

[Back to contents](#contents)

<a id="q325"></a>

## Q325 · What is for...of statement

The for...of statement creates a loop iterating over iterable objects or elements such as built-in String, Array, Array-like objects (like arguments or NodeList), TypedArray, Map, Set, and user-defined iterables. The basic usage of for...of statement on arrays would be as below,

```javascript
let arrayIterable = [10, 20, 30, 40, 50];

for (let value of arrayIterable) {
  value++;
  console.log(value); // 11 21 31 41 51
}
```

[Back to contents](#contents)

<a id="q414"></a>

## Q414 · How do you make an object iterable in javascript

By default, plain objects are not iterable. But you can make the object iterable by defining a `Symbol.iterator` property on it.

Let's demonstrate this with an example,

```javascript
const collection = {
  one: 1,
  two: 2,
  three: 3,
  [Symbol.iterator]() {
    const values = Object.keys(this);
    let i = 0;
    return {
      next: () => {
        return {
          value: this[values[i++]],
          done: i > values.length,
        };
      },
    };
  },
};

const iterator = collection[Symbol.iterator]();

console.log(iterator.next()); // → {value: 1, done: false}
console.log(iterator.next()); // → {value: 2, done: false}
console.log(iterator.next()); // → {value: 3, done: false}
console.log(iterator.next()); // → {value: undefined, done: true}
```

The above process can be simplified using a generator function,

```javascript
const collection = {
  one: 1,
  two: 2,
  three: 3,
  [Symbol.iterator]: function* () {
    for (let key in this) {
      yield this[key];
    }
  },
};
const iterator = collection[Symbol.iterator]();
console.log(iterator.next()); // {value: 1, done: false}
console.log(iterator.next()); // {value: 2, done: false}
console.log(iterator.next()); // {value: 3, done: false}
console.log(iterator.next()); // {value: undefined, done: true}
```

[Back to contents](#contents)

<a id="q420"></a>

## Q420 · What are the different kinds of generators

There are five kinds of generators,

1. **Generator function declaration:**

   ```javascript
   function* myGenFunc() {
     yield 1;
     yield 2;
     yield 3;
   }
   const genObj = myGenFunc();
   ```

2. **Generator function expressions:**

   ```javascript
   const myGenFunc = function* () {
     yield 1;
     yield 2;
     yield 3;
   };
   const genObj = myGenFunc();
   ```

3. **Generator method definitions in object literals:**

   ```javascript
   const myObj = {
     *myGeneratorMethod() {
       yield 1;
       yield 2;
       yield 3;
     },
   };
   const genObj = myObj.myGeneratorMethod();
   ```

4. **Generator method definitions in class:**

   ```javascript
   class MyClass {
     *myGeneratorMethod() {
       yield 1;
       yield 2;
       yield 3;
     }
   }
   const myObject = new MyClass();
   const genObj = myObject.myGeneratorMethod();
   ```

5. **Generator as a computed property:**

   ```javascript
   const SomeObj = {
     *[Symbol.iterator]() {
       yield 1;
       yield 2;
       yield 3;
     },
   };

   console.log(Array.from(SomeObj)); // [ 1, 2, 3 ]
   ```

[Back to contents](#contents)

<a id="q421"></a>

## Q421 · What are the built-in iterables

Below are the list of built-in iterables in javascript,

1. Arrays and TypedArrays
2. Strings: Iterate over each character or Unicode code-points
3. Maps: iterate over its key-value pairs
4. Sets: iterates over their elements
5. arguments: An array-like special variable in functions
6. DOM collection such as NodeList

[Back to contents](#contents)

<a id="q422"></a>

## Q422 · What are the differences between for...of and for...in statements

Both for...in and for...of statements iterate over js data structures. The only difference is over what they iterate:

1. for..in iterates over all enumerable property keys of an object
2. for..of iterates over the values of an iterable object.

Let's explain this difference with an example,

```javascript
let arr = ["a", "b", "c"];

arr.newProp = "newVlue";

// key are the property keys
for (let key in arr) {
  console.log(key); // 0, 1, 2 & newProp
}

// value are the property values
for (let value of arr) {
  console.log(value); // a, b, c
}
```

Since for..in loop iterates over the keys of the object, the first loop logs 0, 1, 2 and newProp while iterating over the array object. The for..of loop iterates over the values of a arr data structure and logs a, b, c in the console.

[Back to contents](#contents)

<a id="q491"></a>

## Q491 · What are generator functions and how do they work?

Generator functions are special functions that can pause execution and resume later, allowing them to produce a sequence of values over time instead of computing them all at once.

```javascript
function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numberGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }
```

**Key features:**

1. **Lazy evaluation:**
   ```javascript
   function* infiniteSequence() {
     let i = 0;
     while (true) {
       yield i++;
     }
   }
   ```

2. **Two-way communication:**
   ```javascript
   function* twoWay() {
     const x = yield 'First';
     yield `Got: ${x}`;
   }

   const gen = twoWay();
   console.log(gen.next());      // { value: 'First', done: false }
   console.log(gen.next('data')); // { value: 'Got: data', done: false }
   ```

3. **Delegating to other generators:**
   ```javascript
   function* gen1() { yield 1; yield 2; }
   function* gen2() {
     yield* gen1();
     yield 3;
   }
   ```

**Practical uses:** iterating large datasets, implementing custom iterators, managing async flows (though async/await is now preferred).

[Back to contents](#contents)

<a id="q499"></a>

## Q499 · What is the purpose of Symbol.iterator and how do you use it?

`Symbol.iterator` is a well-known symbol that specifies the default iterator for an object, making it iterable with `for...of` loops and spread operators.

```javascript
// Built-in iterables use Symbol.iterator
const arr = [1, 2, 3];
const iterator = arr[Symbol.iterator]();

console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
console.log(iterator.next()); // { value: 3, done: false }
console.log(iterator.next()); // { value: undefined, done: true }
```

**Creating custom iterables:**
```javascript
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }

  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;

    return {
      next() {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { done: true };
      }
    };
  }
}

const range = new Range(1, 5);
for (const num of range) {
  console.log(num); // 1, 2, 3, 4, 5
}

console.log([...range]); // [1, 2, 3, 4, 5]
```

**Using generator function:**
```javascript
class Countdown {
  constructor(start) {
    this.start = start;
  }

  *[Symbol.iterator]() {
    for (let i = this.start; i >= 0; i--) {
      yield i;
    }
  }
}

const countdown = new Countdown(5);
console.log([...countdown]); // [5, 4, 3, 2, 1, 0]
```

**Practical example - infinite sequence:**
```javascript
const fibonacci = {
  [Symbol.iterator]() {
    let prev = 0, curr = 1;
    return {
      next() {
        [prev, curr] = [curr, prev + curr];
        return { value: prev, done: false };
      }
    };
  }
};

// Get first 10 fibonacci numbers
const fib10 = [];
for (const num of fibonacci) {
  fib10.push(num);
  if (fib10.length === 10) break;
}
console.log(fib10); // [1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
```

[Back to contents](#contents)

<a id="q501"></a>

## Q501 · What are async iterators and how are they different from regular iterators?

Async iterators allow you to iterate over asynchronous data sources using `for await...of` loops, where each iteration can wait for a Promise to resolve.

**Regular iterator (synchronous):**
```javascript
const syncIterable = {
  [Symbol.iterator]() {
    let i = 0;
    return {
      next() {
        if (i < 3) {
          return { value: i++, done: false };
        }
        return { done: true };
      }
    };
  }
};

for (const val of syncIterable) {
  console.log(val); // 0, 1, 2
}
```

**Async iterator:**
```javascript
const asyncIterable = {
  [Symbol.asyncIterator]() {
    let i = 0;
    return {
      async next() {
        if (i < 3) {
          await new Promise(resolve => setTimeout(resolve, 1000));
          return { value: i++, done: false };
        }
        return { done: true };
      }
    };
  }
};

(async () => {
  for await (const val of asyncIterable) {
    console.log(val); // 0, 1, 2 (one per second)
  }
})();
```

**Async generator function:**
```javascript
async function* fetchPages(urls) {
  for (const url of urls) {
    const response = await fetch(url);
    const data = await response.json();
    yield data;
  }
}

(async () => {
  const urls = ['api/page1', 'api/page2', 'api/page3'];
  for await (const page of fetchPages(urls)) {
    console.log(page);
  }
})();
```

**Practical example - reading file streams:**
```javascript
async function* readLines(filePath) {
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    yield line;
  }
}

(async () => {
  for await (const line of readLines('large-file.txt')) {
    console.log(line);
  }
})();
```

**Key differences:**

| Regular Iterator | Async Iterator |
|-----------------|----------------|
| Returns `{ value, done }` | Returns `Promise<{ value, done }>` |
| `Symbol.iterator` | `Symbol.asyncIterator` |
| Used with `for...of` | Used with `for await...of` |
| Synchronous | Asynchronous |
| `next()` method | `async next()` method |

[Back to contents](#contents)

<a id="q507"></a>

## Q507 · What is the difference between synchronous and asynchronous generators?

Synchronous and asynchronous generators differ in how they produce values and handle asynchronous operations.

**Synchronous generator:**
```javascript
function* syncGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = syncGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
```

**Asynchronous generator:**
```javascript
async function* asyncGenerator() {
  yield await Promise.resolve(1);
  yield await Promise.resolve(2);
  yield await Promise.resolve(3);
}

(async () => {
  for await (const value of asyncGenerator()) {
    console.log(value); // 1, 2, 3
  }
})();
```

**Comparison:**

| Synchronous Generator | Asynchronous Generator |
|----------------------|------------------------|
| `function*` | `async function*` |
| Returns iterator | Returns async iterator |
| `.next()` returns `{ value, done }` | `.next()` returns `Promise<{ value, done }>` |
| Used with `for...of` | Used with `for await...of` |
| Cannot await inside | Can await inside |

**Practical example - data streaming:**
```javascript
// Sync generator - in-memory data
function* readFileSync(lines) {
  for (const line of lines) {
    yield line;
  }
}

// Async generator - streaming data
async function* readFileAsync(filePath) {
  const stream = createReadStream(filePath);
  const reader = stream.getReader();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    yield value;
  }
}
```

**Async generator with delays:**
```javascript
async function* ticker(interval, max) {
  let count = 0;
  while (count < max) {
    await new Promise(resolve => setTimeout(resolve, interval));
    yield count++;
  }
}

(async () => {
  for await (const tick of ticker(1000, 5)) {
    console.log(tick); // 0, 1, 2, 3, 4 (one per second)
  }
})();
```

**Combining generators:**
```javascript
async function* fetchPages(urls) {
  for (const url of urls) {
    const response = await fetch(url);
    yield await response.json();
  }
}

async function* processPages(urls) {
  for await (const page of fetchPages(urls)) {
    yield processPage(page);
  }
}
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
