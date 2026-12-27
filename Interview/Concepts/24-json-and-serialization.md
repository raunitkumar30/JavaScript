# JSON and serialization

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q004 · What is JSON and its common operations](#q004)
- [Q113 · What is JSON](#q113)
- [Q114 · What are the syntax rules of JSON](#q114)
- [Q115 · What is the purpose JSON stringify](#q115)
- [Q116 · How do you parse JSON string](#q116)
- [Q117 · Why do you need JSON](#q117)
- [Q150 · How do you define JSON arrays](#q150)
- [Q511 · What are the different ways to handle circular references in JSON?](#q511)

<a id="q004"></a>

## Q004 · What is JSON and its common operations

**JSON (JavaScript Object Notation)** is a lightweight, text-based data format that uses JavaScript object syntax for structuring data. It was popularized by Douglas Crockford and is widely used for transmitting data between a server and a client in web applications. JSON files typically have a `.json` extension and use the MIME type `application/json`.

#### Common Operations with JSON

1. **Parsing**: Transforming a JSON-formatted string into a native JavaScript object.
  ```js
  const obj = JSON.parse(jsonString);
  ```
  - Example:
    ```js
    const jsonString = '{"name":"John","age":30}';
    const obj = JSON.parse(jsonString);  // { name: "John", age: 30 }
    ```

2. **Stringification**: Converting a JavaScript object into a JSON-formatted string, commonly used for data transmission or storage.
  ```js
  const jsonString = JSON.stringify(object);
  ```
  - Example:
    ```js
    const obj = { name: "Jane", age: 25 };
    const jsonString = JSON.stringify(obj);  // '{"name":"Jane","age":25}'
    ```

[Back to contents](#contents)

<a id="q113"></a>

## Q113 · What is JSON

JSON (JavaScript Object Notation) is a lightweight format that is used for data interchanging. It is based on a subset of JavaScript language in the way objects are built in JavaScript.

[Back to contents](#contents)

<a id="q114"></a>

## Q114 · What are the syntax rules of JSON

Below are the list of syntax rules of JSON

1. The data is in name/value pairs
2. The data is separated by commas
3. Curly braces hold objects
4. Square brackets hold arrays

[Back to contents](#contents)

<a id="q115"></a>

## Q115 · What is the purpose JSON stringify

When sending data to a web server, the data has to be in a string format. You can achieve this by converting JSON object into a string using stringify() method.

```javascript
var userJSON = { name: "John", age: 31 };
var userString = JSON.stringify(userJSON);
console.log(userString); //"{"name":"John","age":31}"
```

[Back to contents](#contents)

<a id="q116"></a>

## Q116 · How do you parse JSON string

When receiving the data from a web server, the data is always in a string format. But you can convert this string value to a javascript object using parse() method.

```javascript
var userString = '{"name":"John","age":31}';
var userJSON = JSON.parse(userString);
console.log(userJSON); // {name: "John", age: 31}
```

[Back to contents](#contents)

<a id="q117"></a>

## Q117 · Why do you need JSON

When exchanging data between a browser and a server, the data can only be text. Since JSON is text only, it can easily be sent to and from a server, and used as a data format by any programming language.

[Back to contents](#contents)

<a id="q150"></a>

## Q150 · How do you define JSON arrays

JSON arrays are written inside square brackets and arrays contain javascript objects. For example, the JSON array of users would be as below,

```javascript
"users":[
  {"firstName":"John", "lastName":"Abrahm"},
  {"firstName":"Anna", "lastName":"Smith"},
  {"firstName":"Shane", "lastName":"Warn"}
]
```

[Back to contents](#contents)

<a id="q511"></a>

## Q511 · What are the different ways to handle circular references in JSON?

Circular references occur when an object references itself directly or indirectly, causing `JSON.stringify()` to throw an error.

**Problem:**
```javascript
const obj = { name: 'John' };
obj.self = obj; // Circular reference

// JSON.stringify(obj); // Throws: TypeError: Converting circular structure to JSON
```

**Solution 1: Custom replacer function:**
```javascript
function stringifyWithCircular(obj) {
  const seen = new WeakSet();
  return JSON.stringify(obj, (key, value) => {
    if (typeof value === 'object' && value !== null) {
      if (seen.has(value)) {
        return '[Circular]';
      }
      seen.add(value);
    }
    return value;
  });
}

const obj = { name: 'John' };
obj.self = obj;
console.log(stringifyWithCircular(obj));
// {"name":"John","self":"[Circular]"}
```

**Solution 2: flatted library (preserves structure):**
```javascript
import { stringify, parse } from 'flatted';

const obj = { name: 'John' };
obj.self = obj;

const serialized = stringify(obj);
const deserialized = parse(serialized);
console.log(deserialized.self === deserialized); // true
```

**Solution 3: Manual tracking with paths:**
```javascript
function safeStringify(obj, space) {
  const seen = new Map();
  let index = 0;

  return JSON.stringify(obj, function(key, value) {
    if (typeof value === 'object' && value !== null) {
      if (seen.has(value)) {
        return `[Circular:${seen.get(value)}]`;
      }
      seen.set(value, index++);
    }
    return value;
  }, space);
}
```

**Solution 4: Remove circular references:**
```javascript
function removeCircular(obj) {
  const seen = new WeakSet();

  function detect(obj) {
    if (typeof obj === 'object' && obj !== null) {
      if (seen.has(obj)) {
        return undefined;
      }
      seen.add(obj);

      if (Array.isArray(obj)) {
        return obj.map(detect).filter(x => x !== undefined);
      }

      const cleaned = {};
      for (const [key, value] of Object.entries(obj)) {
        const cleaned value = detect(value);
        if (cleanedValue !== undefined) {
          cleaned[key] = cleanedValue;
        }
      }
      return cleaned;
    }
    return obj;
  }

  return detect(obj);
}

const obj = { name: 'John', child: { name: 'Jane' } };
obj.child.parent = obj;
const clean = removeCircular(obj);
console.log(JSON.stringify(clean));
```

**Solution 5: Using toJSON method:**
```javascript
class Node {
  constructor(name) {
    this.name = name;
    this.parent = null;
    this.children = [];
  }

  toJSON() {
    return {
      name: this.name,
      children: this.children,
      // Exclude parent to avoid circular reference
    };
  }
}

const root = new Node('root');
const child = new Node('child');
root.children.push(child);
child.parent = root;

console.log(JSON.stringify(root)); // Works fine
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
