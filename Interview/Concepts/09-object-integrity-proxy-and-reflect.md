# Object integrity, Proxy and Reflect

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q180 · What is the freeze method](#q180)
- [Q181 · What is the purpose of the freeze method](#q181)
- [Q182 · Why do I need to use the freeze method](#q182)
- [Q191 · How do you determine whether object is frozen or not](#q191)
- [Q196 · What is a proxy object](#q196)
- [Q197 · What is the purpose of the seal method](#q197)
- [Q198 · What are the applications of the seal method](#q198)
- [Q199 · What are the differences between the freeze and seal methods](#q199)
- [Q200 · How do you determine if an object is sealed or not](#q200)
- [Q263 · How do you check whether an object can be extended or not](#q263)
- [Q264 · How do you prevent an object from being extend](#q264)
- [Q265 · What are the different ways to make an object non-extensible](#q265)
- [Q464 · What are the real world use cases of proxy?](#q464)
- [Q479 · What is the difference between const and Object.freeze](#q479)
- [Q492 · What is the Reflect API and when should you use it?](#q492)
- [Q508 · What are Proxy traps and what operations can they intercept?](#q508)
- [Q515 · How do you prevent prototype pollution attacks in JavaScript?](#q515)

<a id="q180"></a>

## Q180 · What is the freeze method

The **`freeze()`** method is used to freeze an object. Freezing an object does not allow adding new properties to an object, prevents removing, and prevents changing the enumerability, configurability, or writability of existing properties. i.e. It returns the passed object and does not create a frozen copy.

```javascript
const obj = {
  prop: 100,
};

Object.freeze(obj);
obj.prop = 200; // Throws an error in strict mode

console.log(obj.prop); //100
```

Remember freezing is only applied to the top-level properties in objects but not for nested objects.
For example, let's try to freeze user object which has employment details as nested object and observe that details have been changed.

```javascript
const user = {
  name: "John",
  employment: {
    department: "IT",
  },
};

Object.freeze(user);
user.employment.department = "HR";
```

**Note:** It causes a TypeError if the argument passed is not an object.

[Back to contents](#contents)

<a id="q181"></a>

## Q181 · What is the purpose of the freeze method

Below are the main benefits of using freeze method,

1. It is used for freezing objects and arrays.
2. It is used to make an object immutable.

[Back to contents](#contents)

<a id="q182"></a>

## Q182 · Why do I need to use the freeze method

In the Object-oriented paradigm, an existing API contains certain elements that are not intended to be extended, modified, or re-used outside of their current context. Hence it works as the `final` keyword which is used in various languages.

[Back to contents](#contents)

<a id="q191"></a>

## Q191 · How do you determine whether object is frozen or not

`Object.isFrozen()` method is used to determine if an object is frozen or not.An object is frozen if all of the below conditions hold true,

1. If it is not extensible.
2. If all of its properties are non-configurable.
3. If all its data properties are non-writable.
   The usage is going to be as follows,

```javascript
const object = {
  property: "Welcome JS world",
};
Object.freeze(object);
console.log(Object.isFrozen(object));
```

[Back to contents](#contents)

<a id="q196"></a>

## Q196 · What is a proxy object

The Proxy object is used to define custom behavior for fundamental operations such as property lookup, assignment, enumeration, function invocation, etc.

A proxy is created with two parameters: a target object which you want to proxy and a handler object which contains methods to intercept fundamental operations. The syntax would be as follows,

```javascript
var p = new Proxy(target, handler);
```

Let's take a look at below examples of proxy object and how the get method which customize the lookup behavior,

```javascript
//Example1:

const person = {
  name: "Sudheer Jonna",
  age: 35,
};

const handler = {
  get(target, prop) {
    if (prop === "name") {
      return "Mr. " + target[prop];
    }
    return target[prop];
  },
};

const proxy = new Proxy(person, handler);

//Example2:

var handler1 = {
  get: function (obj, prop) {
    return prop in obj ? obj[prop] : 100;
  },
};

var p = new Proxy({}, handler1);
p.a = 10;
p.b = null;

console.log(p.a, p.b); // 10, null
console.log("c" in p, p.c); // false, 100
```

In the above code, it uses `get` handler which define the behavior of the proxy when an operation is performed on it. These proxies are mainly used for some of the below cross-cutting concerns.

1. Logging
2. Authentication or Authorization
3. Data binding and observables
4. Function parameter validation

**Note:** This feature was introduced with ES6.

[Back to contents](#contents)

<a id="q197"></a>

## Q197 · What is the purpose of the seal method

The `Object.seal()` method is used to seal an object, by preventing new properties from being added to it and marking all existing properties as non-configurable. But **values of present properties can still be changed as long as they are writable**. The next level of immutability would be the [`Object.freeze()`](#q180) method. Let's see the below example to understand more about `seal()` method

```javascript
const object = {
  property: "Welcome JS world",
};
Object.seal(object);
object.property = "Welcome to object world";
console.log(Object.isSealed(object)); // true
delete object.property; // You cannot delete when sealed
console.log(object.property); //Welcome to object world
```

[Back to contents](#contents)

<a id="q198"></a>

## Q198 · What are the applications of the seal method

Below are the main applications of `Object.seal()` method,

1. It is used for sealing objects and arrays.
2. It is used to make properties of an object non-configurable.

[Back to contents](#contents)

<a id="q199"></a>

## Q199 · What are the differences between the freeze and seal methods

If an object is frozen using the `Object.freeze()` method then its properties become immutable and no changes can be made in them whereas if an object is sealed using the `Object.seal()` method then the changes can be made in the existing properties of the object.

[Back to contents](#contents)

<a id="q200"></a>

## Q200 · How do you determine if an object is sealed or not

The `Object.isSealed()` method is used to determine if an object is sealed or not. An object is sealed if all of the below conditions hold true

1. If it is not extensible.
2. If all of its properties are non-configurable.
3. If it is not removable (but not necessarily non-writable).
   Let's see it in the action

```javascript
const object = {
  property: "Hello, Good morning",
};

Object.seal(object); // Using seal() method to seal the object

console.log(Object.isSealed(object)); // checking whether the object is sealed or not
```

[Back to contents](#contents)

<a id="q263"></a>

## Q263 · How do you check whether an object can be extended or not

The `Object.isExtensible()` method is used to determine if an object is extendable or not. i.e, Whether it can have new properties added to it or not.

```javascript
const newObject = {};
console.log(Object.isExtensible(newObject)); //true
```

**Note:** By default, all the objects are extendable. i.e, The new properties can be added or modified.

[Back to contents](#contents)

<a id="q264"></a>

## Q264 · How do you prevent an object from being extend

The `Object.preventExtensions()` method is used to prevent new properties from ever being added to an object. In other words, it prevents future extensions to the object. Let's see the usage of this property,

```javascript
const newObject = {};
Object.preventExtensions(newObject); // NOT extendable

try {
  Object.defineProperty(newObject, "newProperty", {
    // Adding new property
    value: 100,
  });
} catch (e) {
  console.log(e); // TypeError: Cannot define property newProperty, object is not extensible
}
```

[Back to contents](#contents)

<a id="q265"></a>

## Q265 · What are the different ways to make an object non-extensible

You can mark an object non-extensible in 3 ways,

1. `Object.preventExtensions`
2. `Object.seal`
3. `Object.freeze`

```javascript
var newObject = {};

Object.preventExtensions(newObject); // Prevent objects are non-extensible
Object.isExtensible(newObject); // false

var sealedObject = Object.seal({}); // Sealed objects are non-extensible
Object.isExtensible(sealedObject); // false

var frozenObject = Object.freeze({}); // Frozen objects are non-extensible
Object.isExtensible(frozenObject); // false
```

[Back to contents](#contents)

<a id="q464"></a>

## Q464 · What are the real world use cases of proxy?

Proxies are not used in regular day to day JavaScript work but they enabled many exciting programming patterns. Some of the real world use cases are listed below,

1. Vue3 used proxy concept to implement reactive state
2. SolidJS implemented reactive stores
3. Immerjs built upon proxy to track updates to immutable updates
4. ZenStack improved Prisma ORM for access control layer

[Back to contents](#contents)

<a id="q479"></a>

## Q479 · What is the difference between const and Object.freeze

The main difference is that `const` applies to **variables** (bindings), while `Object.freeze()` applies to **values** (objects).

1. **`const`**: Prevents the reassignment of a variable identifier. It ensures that the variable name always points to the same memory reference. However, if the variable holds an object or array, the *contents* of that object can still be modified.
2. **`Object.freeze()`**: Prevents the modification of an object's properties. It makes the object immutable (you cannot add, remove, or change properties), but it does not affect the variable assignment itself (unless the variable is also declared with `const`).

**Example:**

```javascript
  // Case 1: Using const (Reassignment prevented, Mutation allowed)
  const person = { name: "John" };
  person.name = "Doe"; // ✅ Allowed: The object is mutable
  console.log(person.name); // "Doe"

  // person = { name: "Jane" }; // ❌ Error: Assignment to constant variable

  // Case 2: Using Object.freeze (Reassignment allowed, Mutation prevented)
  let profile = { name: "John" };
  Object.freeze(profile);

  profile.name = "Doe"; // ❌ Ignored (or throws TypeError in strict mode)
  console.log(profile.name); // "John"

  profile = { name: "Jane" }; // ✅ Allowed: 'profile' is declared with 'let'
  console.log(profile.name); // "Jane"
```

[Back to contents](#contents)

<a id="q492"></a>

## Q492 · What is the Reflect API and when should you use it?

The Reflect API is a built-in object that provides methods for interceptable JavaScript operations. It mirrors many Object methods but with some improvements.

```javascript
const obj = { name: 'John', age: 30 };

// Setting properties
Reflect.set(obj, 'city', 'New York');

// Getting properties
console.log(Reflect.get(obj, 'name')); // 'John'

// Checking property existence
console.log(Reflect.has(obj, 'age')); // true

// Deleting properties
Reflect.deleteProperty(obj, 'age');
```

**Advantages over Object methods:**

1. **Returns boolean for success/failure:**
   ```javascript
   // Object.defineProperty throws on failure
   try {
     Object.defineProperty(obj, 'prop', { value: 1 });
   } catch (e) {}

   // Reflect.defineProperty returns boolean
   const success = Reflect.defineProperty(obj, 'prop', { value: 1 });
   ```

2. **Works perfectly with Proxy traps:**
   ```javascript
   const handler = {
     set(target, prop, value, receiver) {
       console.log(`Setting ${prop} to ${value}`);
       return Reflect.set(target, prop, value, receiver);
     }
   };

   const proxy = new Proxy({}, handler);
   proxy.name = 'John'; // Logs: Setting name to John
   ```

3. **Function.prototype.apply made simpler:**
   ```javascript
   // Old way
   Function.prototype.apply.call(Math.max, null, [1, 2, 3]);

   // Reflect way
   Reflect.apply(Math.max, null, [1, 2, 3]); // 3
   ```

[Back to contents](#contents)

<a id="q508"></a>

## Q508 · What are Proxy traps and what operations can they intercept?

Proxy traps are handler methods that intercept fundamental operations on objects, allowing you to customize their behavior.

**Available traps:**
```javascript
const handler = {
  // Property access
  get(target, prop, receiver) {
    console.log(`Getting ${prop}`);
    return Reflect.get(target, prop, receiver);
  },

  // Property assignment
  set(target, prop, value, receiver) {
    console.log(`Setting ${prop} to ${value}`);
    return Reflect.set(target, prop, value, receiver);
  },

  // Property deletion
  deleteProperty(target, prop) {
    console.log(`Deleting ${prop}`);
    return Reflect.deleteProperty(target, prop);
  },

  // 'in' operator
  has(target, prop) {
    console.log(`Checking ${prop}`);
    return Reflect.has(target, prop);
  },

  // Object.keys, for...in
  ownKeys(target) {
    return Reflect.ownKeys(target);
  },

  // Function calls
  apply(target, thisArg, args) {
    console.log(`Called with ${args}`);
    return Reflect.apply(target, thisArg, args);
  },

  // new operator
  construct(target, args) {
    console.log(`Constructed with ${args}`);
    return Reflect.construct(target, args);
  },

  // Object.getPrototypeOf
  getPrototypeOf(target) {
    return Reflect.getPrototypeOf(target);
  },

  // Object.setPrototypeOf
  setPrototypeOf(target, proto) {
    return Reflect.setPrototypeOf(target, proto);
  },

  // Object.isExtensible
  isExtensible(target) {
    return Reflect.isExtensible(target);
  },

  // Object.preventExtensions
  preventExtensions(target) {
    return Reflect.preventExtensions(target);
  },

  // Object.getOwnPropertyDescriptor
  getOwnPropertyDescriptor(target, prop) {
    return Reflect.getOwnPropertyDescriptor(target, prop);
  },

  // Object.defineProperty
  defineProperty(target, prop, descriptor) {
    return Reflect.defineProperty(target, prop, descriptor);
  }
};
```

**Validation example:**
```javascript
const validator = {
  set(target, prop, value) {
    if (prop === 'age') {
      if (typeof value !== 'number' || value < 0) {
        throw new TypeError('Age must be a positive number');
      }
    }
    target[prop] = value;
    return true;
  }
};

const person = new Proxy({}, validator);
person.age = 30; // OK
// person.age = -5; // Throws error
```

**Property access logging:**
```javascript
function createLoggingProxy(obj, name = 'object') {
  return new Proxy(obj, {
    get(target, prop) {
      console.log(`${name}.${String(prop)} accessed`);
      const value = target[prop];
      if (typeof value === 'object' && value !== null) {
        return createLoggingProxy(value, `${name}.${String(prop)}`);
      }
      return value;
    }
  });
}

const user = createLoggingProxy({ name: 'John', address: { city: 'NYC' } });
user.address.city; // Logs: object.address accessed, object.address.city accessed
```

**Negative array indices:**
```javascript
function createArray(arr) {
  return new Proxy(arr, {
    get(target, prop) {
      const index = Number(prop);
      if (index < 0) {
        return target[target.length + index];
      }
      return target[prop];
    }
  });
}

const arr = createArray([1, 2, 3, 4, 5]);
console.log(arr[-1]); // 5
console.log(arr[-2]); // 4
```

**Function argument validation:**
```javascript
function validateArgs(fn, validators) {
  return new Proxy(fn, {
    apply(target, thisArg, args) {
      validators.forEach((validator, i) => {
        if (!validator(args[i])) {
          throw new Error(`Invalid argument at position ${i}`);
        }
      });
      return Reflect.apply(target, thisArg, args);
    }
  });
}

const add = validateArgs(
  (a, b) => a + b,
  [
    x => typeof x === 'number',
    x => typeof x === 'number'
  ]
);

console.log(add(1, 2)); // 3
// add('1', 2); // Throws error
```

[Back to contents](#contents)

<a id="q515"></a>

## Q515 · How do you prevent prototype pollution attacks in JavaScript?

Prototype pollution is a security vulnerability where attackers inject properties into Object.prototype, affecting all objects in the application.

**Vulnerable code:**
```javascript
function merge(target, source) {
  for (let key in source) {
    target[key] = source[key];
  }
  return target;
}

// Attack payload
const malicious = JSON.parse('{"__proto__": {"polluted": "yes"}}');
merge({}, malicious);

console.log({}.polluted); // "yes" - all objects are polluted!
```

**Prevention 1: Use Object.create(null):**
```javascript
// Create objects without prototype
const safeObj = Object.create(null);
safeObj.__proto__ = { polluted: 'yes' };
console.log(safeObj.polluted); // undefined

// For configuration objects
const config = Object.create(null);
config.apiUrl = 'https://api.example.com';
```

**Prevention 2: Check for dangerous keys:**
```javascript
function safeMerge(target, source) {
  const dangerousKeys = ['__proto__', 'constructor', 'prototype'];

  for (let key in source) {
    if (dangerousKeys.includes(key)) {
      continue; // Skip dangerous keys
    }
    if (source.hasOwnProperty(key)) {
      target[key] = source[key];
    }
  }
  return target;
}
```

**Prevention 3: Use Map instead of objects:**
```javascript
const safeMap = new Map();
safeMap.set('__proto__', 'value');
// No pollution risk
```

**Prevention 4: Freeze Object.prototype:**
```javascript
Object.freeze(Object.prototype);
Object.freeze(Object);

// Now pollution attempts will fail
Object.prototype.polluted = 'no';
console.log({}.polluted); // undefined
```

**Prevention 5: Validate object paths:**
```javascript
function setDeepProperty(obj, path, value) {
  const parts = path.split('.');
  const dangerous = ['__proto__', 'constructor', 'prototype'];

  // Validate each part of the path
  if (parts.some(part => dangerous.includes(part))) {
    throw new Error('Invalid property path');
  }

  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!(parts[i] in current)) {
      current[parts[i]] = {};
    }
    current = current[parts[i]];
  }

  current[parts[parts.length - 1]] = value;
}
```

**Prevention 6: Use libraries with protection:**
```javascript
// Use lodash's merge with customizer
const _ = require('lodash');

function safeMergeCustomizer(objValue, srcValue, key) {
  const dangerous = ['__proto__', 'constructor', 'prototype'];
  if (dangerous.includes(key)) {
    return objValue; // Keep original value
  }
}

const result = _.mergeWith({}, source, safeMergeCustomizer);
```

**Prevention 7: Schema validation:**
```javascript
const Ajv = require('ajv');
const ajv = new Ajv();

const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    age: { type: 'number' }
  },
  additionalProperties: false // Reject unknown properties
};

const validate = ajv.compile(schema);

function safeProcess(data) {
  if (!validate(data)) {
    throw new Error('Invalid data');
  }
  return data;
}
```

**Prevention 8: JSON.parse with reviver:**
```javascript
function safeJSONParse(text) {
  return JSON.parse(text, (key, value) => {
    const dangerous = ['__proto__', 'constructor', 'prototype'];
    if (dangerous.includes(key)) {
      return undefined; // Filter out dangerous keys
    }
    return value;
  });
}

const safe = safeJSONParse('{"__proto__": {"polluted": "yes"}}');
console.log({}.polluted); // undefined
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
