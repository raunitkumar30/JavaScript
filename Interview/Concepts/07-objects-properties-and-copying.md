# Objects, properties and copying

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q001 · What are the possible ways to create objects in JavaScript](#q001)
- [Q127 · How do you check if a key exists in an object](#q127)
- [Q128 · How do you loop through or enumerate javascript object](#q128)
- [Q129 · How do you test for an empty object](#q129)
- [Q137 · How do you add a key value pair in javascript](#q137)
- [Q149 · What are the recommendations to create new object](#q149)
- [Q192 · How do you determine two values same or not using object](#q192)
- [Q193 · What is the purpose of using object is method](#q193)
- [Q194 · How do you copy properties from one object to other](#q194)
- [Q195 · What are the applications of the assign method](#q195)
- [Q201 · How do you get enumerable key and value pairs](#q201)
- [Q202 · What is the main difference between Object.values and Object.entries method](#q202)
- [Q203 · How can you get the list of keys of any object](#q203)
- [Q218 · What are javascript accessors](#q218)
- [Q219 · How do you define property on Object constructor](#q219)
- [Q220 · What is the difference between get and defineProperty](#q220)
- [Q221 · What are the advantages of Getters and Setters](#q221)
- [Q222 · Can I add getters and setters using defineProperty method](#q222)
- [Q226 · What are the different ways to access object properties](#q226)
- [Q256 · What is an object initializer](#q256)
- [Q266 · How do you define multiple properties on an object](#q266)
- [Q282 · How do you list all properties of an object](#q282)
- [Q283 · How do you get property descriptors of an object](#q283)
- [Q284 · What are the attributes provided by a property descriptor](#q284)
- [Q319 · What are enhanced object literals](#q319)
- [Q347 · What is the difference between Shallow and Deep copy](#q347)
- [Q478 · What is structuredClone and how is it used for deep copying objects?](#q478)
- [Q490 · What is the difference between Object.create() and Object.assign()?](#q490)
- [Q495 · What is the difference between Object.keys(), Object.values(), and Object.entries()?](#q495)
- [Q502 · What is the purpose of Object.getOwnPropertyDescriptors()?](#q502)

<a id="q001"></a>

## Q001 · What are the possible ways to create objects in JavaScript

There are many ways to create objects in javascript as mentioned below:

1. **Object literal syntax:**

   The object literal syntax (or object initializer), is a comma-separated set of name-value pairs wrapped in curly braces.

   ```javascript
   var object = {
     name: "Sudheer",
     age: 34,
   };
   ```

   Object literal property values can be of any data type, including array, function, and nested object.

   **Note:** This is one of the easiest ways to create an object and it's most commonly used for creating simple, ad-hoc objects.

2. **Object constructor:**

   The simplest way to create an empty object is using the `Object` constructor. Currently this approach is not recommended.

   ```javascript
   var object = new Object();
   ```

   The `Object()` is a built-in constructor function so "new" keyword is not required for creating plain objects. The above code snippet can be re-written as:

   ```javascript
   var object = Object();
   ```
   However, `Object()` can be used to either create a plain object or convert a given value into its corresponding object wrapper, whereas `new Object()` is specifically used to explicitly create a new object instance.

3. **Object's create method:**

   The `create` method of Object is used to create a new object by passing the specified prototype object and properties as arguments, i.e., this pattern is helpful to create new objects based on existing objects. In other words, this is useful for setting up **prototypal inheritance**. The second argument is optional and it is used to create properties on a newly created object.

   The following code creates a new empty object whose prototype is null.

   ```javascript
   var object = Object.create(null);
   ```

   The following example creates an object along with additional new properties.

   ```javascript
   let vehicle = {
     wheels: "4",
     fuelType: "Gasoline",
     color: "Green",
   };
   let carProps = {
     type: {
       value: "Volkswagen",
     },
     model: {
       value: "Golf",
     },
   };

   var car = Object.create(vehicle, carProps);
   console.log(car);
   ```

4. **Function constructor:**

   In this approach, create any function and apply the new operator to create object instances. This was the main way to do constructor-based OOP before ES6 classes.

   ```javascript
   function Person(name) {
     this.name = name;
     this.age = 21;
   }
   var object = new Person("Sudheer");
   ```
5. **Function constructor with prototype:**

   This is similar to function constructor but it uses prototype for their properties and methods. Using prototype means you're sharing methods/properties across instances, which saves memory and improve performance.

   ```javascript
   function Person() {}
   Person.prototype.name = "Sudheer";
   var object = new Person();
   ```

   This is equivalent to creating an instance with `Object.create` method with a function prototype and then calling that function with an instance and parameters as arguments.

   ```javascript
   function func(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
   }

   var instance = new func(1, 2, 3);
   ```

   **(OR)**

   ```javascript
   function func(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
   }
   // Create a new instance using function prototype.
   var newInstance = Object.create(func.prototype);

   // Call the function
   var result = func.call(newInstance, 1, 2, 3);

   // If the result is a non-null object then use it otherwise just use the new instance.
   console.log(result && typeof result === 'object' ? result : newInstance);
   ```

6. **Object's assign method:**

   The `Object.assign` method is used to copy all the properties from one or more source objects and stores them into a target object. This is mainly used for cloning and merging

   The following code creates a new staff object by copying properties of his working company and the car he owns.

   ```javascript
   const orgObject = { company: "XYZ Corp" };
   const carObject = { name: "Toyota" };
   const staff = Object.assign({}, orgObject, carObject);
   ```

7. **ES6 Class syntax:**

   ES6 introduces class feature to create objects. This is syntactic sugar over the prototype-based system.

   ```javascript
   class Person {
     constructor(name) {
       this.name = name;
     }
   }

   var object = new Person("Sudheer");
   ```

8. **Singleton pattern:**

   A Singleton is an object which can only be instantiated one time. Repeated calls to its constructor return the same instance. This way one can ensure that they don't accidentally create multiple instances.

    ##### Singleton with Closure (Classic JS Pattern)
    ```javascript
    const Singleton = (function () {
    let instance;

    function createInstance() {
      return { name: "Sudheer" };
    }

    return {
      getInstance: function () {
        if (!instance) {
          instance = createInstance();
        }
        return instance;
      }
    };
    })();

    // Usage
    const obj1 = Singleton.getInstance();
    const obj2 = Singleton.getInstance();

    console.log(obj1 === obj2); // true
    ```
     In modern JavaScript applications, singletons are commonly implemented using ES6 modules for their built-in caching behavior, or closures for encapsulated state management.

[Back to contents](#contents)

<a id="q127"></a>

## Q127 · How do you check if a key exists in an object

You can check whether a key exists in an object or not using three approaches,

1. **Using in operator:** You can use the in operator whether a key exists in an object or not

   ```javascript
   "key" in obj;
   ```

   and If you want to check if a key doesn't exist, remember to use parenthesis,

   ```javascript
   !("key" in obj);
   ```

2. **Using hasOwnProperty method:** You can use `hasOwnProperty` to particularly test for properties of the object instance (and not inherited properties)

   ```javascript
   obj.hasOwnProperty("key"); // true
   ```

3. **Using undefined comparison:** If you access a non-existing property from an object, the result is undefined. Let’s compare the properties against undefined to determine the existence of the property.

   ```javascript
   const user = {
     name: "John",
   };

   console.log(user.name !== undefined); // true
   console.log(user.nickName !== undefined); // false
   ```

[Back to contents](#contents)

<a id="q128"></a>

## Q128 · How do you loop through or enumerate javascript object

You can use the `for-in` loop to loop through javascript object. You can also make sure that the key you get is an actual property of an object, and doesn't come from the prototype using `hasOwnProperty` method.

```javascript
var object = {
  k1: "value1",
  k2: "value2",
  k3: "value3",
};

for (var key in object) {
  if (object.hasOwnProperty(key)) {
    console.log(key + " -> " + object[key]); // k1 -> value1 ...
  }
}
```

[Back to contents](#contents)

<a id="q129"></a>

## Q129 · How do you test for an empty object

There are different solutions based on ECMAScript versions

1. **Using Object entries(ECMA 7+):** You can use object entries length along with constructor type.

```javascript
Object.entries(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well
```

2. **Using Object keys(ECMA 5+):** You can use object keys length along with constructor type.

```javascript
Object.keys(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well
```

3. **Using for-in with hasOwnProperty(Pre-ECMA 5):** You can use a for-in loop along with hasOwnProperty.

```javascript
function isEmpty(obj) {
  for (var prop in obj) {
    if (obj.hasOwnProperty(prop)) {
      return false;
    }
  }

  return JSON.stringify(obj) === JSON.stringify({});
}
```

[Back to contents](#contents)

<a id="q137"></a>

## Q137 · How do you add a key value pair in javascript

There are two possible solutions to add new properties to an object.

Let's take a simple object to explain these solutions.

```javascript
var object = {
  key1: value1,
  key2: value2,
};
```

1. **Using dot notation:** This solution is useful when you know the name of the property

```javascript
object.key3 = "value3";
```

2. **Using square bracket notation:** This solution is useful when the name of the property is dynamically determined or the key's name is non-JS like "user-name"

```javascript
obj["key3"] = "value3";
```

[Back to contents](#contents)

<a id="q149"></a>

## Q149 · What are the recommendations to create new object

It is recommended to avoid creating new objects using `new Object()`. Instead you can initialize values based on it's type to create the objects.

1. Assign {} instead of new Object()
2. Assign "" instead of new String()
3. Assign 0 instead of new Number()
4. Assign false instead of new Boolean()
5. Assign [] instead of new Array()
6. Assign /()/ instead of new RegExp()
7. Assign function (){} instead of new Function()

You can define them as an example,

```javascript
var v1 = {};
var v2 = "";
var v3 = 0;
var v4 = false;
var v5 = [];
var v6 = /()/;
var v7 = function () {};
```

[Back to contents](#contents)

<a id="q192"></a>

## Q192 · How do you determine two values same or not using object

The `Object.is()` method determines whether two values are the same value. For example, the usage with different types of values would be,

```javascript
Object.is("hello", "hello"); // true
Object.is(window, window); // true
Object.is([], []); // false
```

Two values are considered identical if one of the following holds:

1. both undefined
2. both null
3. both true or both false
4. both strings of the same length with the same characters in the same order
5. both the same object (means both object have same reference)
6. both numbers and
   both +0
   both -0
   both NaN
   both non-zero and both not NaN and both have the same value.

[Back to contents](#contents)

<a id="q193"></a>

## Q193 · What is the purpose of using object is method

Some of the applications of Object's `is` method are follows,

1. It is used for comparison of two strings.
2. It is used for comparison of two numbers.
3. It is used for comparing the polarity of two numbers.
4. It is used for comparison of two objects.

[Back to contents](#contents)

<a id="q194"></a>

## Q194 · How do you copy properties from one object to other

You can use the `Object.assign()` method which is used to copy the values and properties from one or more source objects to a target object. It returns the target object which has properties and values copied from the source objects. The syntax would be as below,

```javascript
Object.assign(target, ...sources);
```

Let's take example with one source and one target object,

```javascript
const target = { a: 1, b: 2 };
const source = { b: 3, c: 4 };

const returnedTarget = Object.assign(target, source);

console.log(target); // { a: 1, b: 3, c: 4 }

console.log(returnedTarget); // { a: 1, b: 3, c: 4 }
```

As observed in the above code, there is a common property(`b`) from source to target so it's value has been overwritten.

[Back to contents](#contents)

<a id="q195"></a>

## Q195 · What are the applications of the assign method

Below are the some of main applications of `Object.assign()` method,

1. It is used for cloning an object.
2. It is used to merge objects with the same properties.

[Back to contents](#contents)

<a id="q201"></a>

## Q201 · How do you get enumerable key and value pairs

The `Object.entries()` method is used to return an array of a given object's own enumerable string-keyed property [key, value] pairs, in the same order as that provided by a `for...in` loop. Let's see the functionality of `object.entries()` method in an example,

```javascript
const object = {
  a: "Good morning",
  b: 100,
};

for (let [key, value] of Object.entries(object)) {
  console.log(`${key}: ${value}`); // a: 'Good morning'
  // b: 100
}
```

**Note:** The order is not guaranteed as object defined.

[Back to contents](#contents)

<a id="q202"></a>

## Q202 · What is the main difference between Object.values and Object.entries method

The `Object.values()` method's behavior is similar to `Object.entries()` method but it returns an array of values instead [key,value] pairs.

```javascript
const object = {
  a: "Good morning",
  b: 100,
};

for (let value of Object.values(object)) {
  console.log(`${value}`); // 'Good morning \n100'
}
```

[Back to contents](#contents)

<a id="q203"></a>

## Q203 · How can you get the list of keys of any object

You can use the `Object.keys()` method which is used to return an array of a given object's own property names, in the same order as we get with a normal loop. For example, you can get the keys of a user object,

```javascript
const user = {
  name: "John",
  gender: "male",
  age: 40,
};

console.log(Object.keys(user)); //['name', 'gender', 'age']
```

[Back to contents](#contents)

<a id="q218"></a>

## Q218 · What are javascript accessors

ECMAScript 5 introduced javascript object accessors or computed properties through getters and setters. Getters uses the `get` keyword whereas Setters uses the `set` keyword.

```javascript
var user = {
  firstName: "John",
  lastName: "Abraham",
  language: "en",
  get lang() {
    return this.language;
  },
  set lang(lang) {
    this.language = lang;
  },
};
console.log(user.lang); // getter access lang as en
user.lang = "fr";
console.log(user.lang); // setter used to set lang as fr
```

[Back to contents](#contents)

<a id="q219"></a>

## Q219 · How do you define property on Object constructor

The `Object.defineProperty()` static method is used to define a new property directly on an object, or modify an existing property on an object, and returns the object. Let's see an example to know how to define property,

```javascript
const newObject = {};

Object.defineProperty(newObject, "newProperty", {
  value: 100,
  writable: false,
});

console.log(newObject.newProperty); // 100

newObject.newProperty = 200; // It throws an error in strict mode due to writable setting
```

[Back to contents](#contents)

<a id="q220"></a>

## Q220 · What is the difference between get and defineProperty

Both have similar results unless you use classes. If you use `get` the property will be defined on the prototype of the object whereas using `Object.defineProperty()` the property will be defined on the instance it is applied to.

[Back to contents](#contents)

<a id="q221"></a>

## Q221 · What are the advantages of Getters and Setters

Below are the list of benefits of Getters and Setters,

1. They provide simpler syntax
2. They are used for defining computed properties, or accessors in JS.
3. Useful to provide equivalence relation between properties and methods
4. They can provide better data quality
5. Useful for doing things behind the scenes with the encapsulated logic.

[Back to contents](#contents)

<a id="q222"></a>

## Q222 · Can I add getters and setters using defineProperty method

Yes, You can use the `Object.defineProperty()` method to add Getters and Setters. For example, the below counter object uses increment, decrement, add and subtract properties,

```javascript
var obj = { counter: 0 };

// Define getters
Object.defineProperty(obj, "increment", {
  get: function () {
    this.counter++;
    return this.counter;
  },
});
Object.defineProperty(obj, "decrement", {
  get: function () {
    this.counter--;
    return this.counter;
  },
});

// Define setters
Object.defineProperty(obj, "add", {
  set: function (value) {
    this.counter += value;
  },
});
Object.defineProperty(obj, "subtract", {
  set: function (value) {
    this.counter -= value;
  },
});

obj.add = 10;
obj.subtract = 5;
console.log(obj.increment); //6
console.log(obj.decrement); //5
```

[Back to contents](#contents)

<a id="q226"></a>

## Q226 · What are the different ways to access object properties

There are 3 possible ways for accessing the property of an object.

1. **Dot notation:** It uses dot for accessing the properties

```javascript
objectName.property;
```

2. **Square brackets notation:** It uses square brackets for property access

```javascript
objectName["property"];
```

3. **Expression notation:** It uses expression in the square brackets

```javascript
objectName[expression];
```

[Back to contents](#contents)

<a id="q256"></a>

## Q256 · What is an object initializer

An object initializer is an expression that describes the initialization of an Object. The syntax for this expression is represented as a comma-delimited list of zero or more pairs of property names and associated values of an object, enclosed in curly braces ({}). This is also known as literal notation. It is one of the ways to create an object.

```javascript
var initObject = { a: "John", b: 50, c: {} };

console.log(initObject.a); // John
```

[Back to contents](#contents)

<a id="q266"></a>

## Q266 · How do you define multiple properties on an object

The `Object.defineProperties()` method is used to define new or modify existing properties directly on an object and returning the object. Let's define multiple properties on an empty object,

```javascript
const newObject = {};

Object.defineProperties(newObject, {
  newProperty1: {
    value: "John",
    writable: true,
  },
  newProperty2: {},
});
```

[Back to contents](#contents)

<a id="q282"></a>

## Q282 · How do you list all properties of an object

You can use the `Object.getOwnPropertyNames()` method which returns an array of all properties found directly in a given object. Let's see the usage of this in an example below:

```javascript
const newObject = {
  a: 1,
  b: 2,
  c: 3,
};

console.log(Object.getOwnPropertyNames(newObject));
["a", "b", "c"];
```

[Back to contents](#contents)

<a id="q283"></a>

## Q283 · How do you get property descriptors of an object

You can use the `Object.getOwnPropertyDescriptors()` method which returns all own property descriptors of a given object. The example usage of this method is below,

```javascript
const newObject = {
  a: 1,
  b: 2,
  c: 3,
};
const descriptorsObject = Object.getOwnPropertyDescriptors(newObject);
console.log(descriptorsObject.a.writable); //true
console.log(descriptorsObject.a.configurable); //true
console.log(descriptorsObject.a.enumerable); //true
console.log(descriptorsObject.a.value); // 1
```

[Back to contents](#contents)

<a id="q284"></a>

## Q284 · What are the attributes provided by a property descriptor

A property descriptor is a record which has the following attributes

1. `value`: The value associated with the property
2. `writable`: Determines whether the value associated with the property can be changed or not
3. `configurable`: Returns true if the type of this property descriptor can be changed and if the property can be deleted from the corresponding object.
4. `enumerable`: Determines whether the property appears during enumeration of the properties on the corresponding object or not.
5. `set`: A function which serves as a setter for the property
6. `get`: A function which serves as a getter for the property

[Back to contents](#contents)

<a id="q319"></a>

## Q319 · What are enhanced object literals

Object literals make it easy to quickly create objects with properties inside the curly braces. For example, it provides shorter syntax for common object property definition as below.

```javascript
//ES6
var x = 10,
  y = 20;
obj = { x, y };
console.log(obj); // {x: 10, y:20}
//ES5
var x = 10,
  y = 20;
obj = { x: x, y: y };
console.log(obj); // {x: 10, y:20}
```

[Back to contents](#contents)

<a id="q347"></a>

## Q347 · What is the difference between Shallow and Deep copy

There are two ways to copy an object,

**Shallow Copy:**
Shallow copy is a bitwise copy of an object. A new object is created that has an exact copy of the values in the original object. If any of the fields of the object are references to other objects, just the reference addresses are copied i.e., only the memory address is copied.

**Example**

```javascript
var empDetails = {
  name: "John",
  age: 25,
  expertise: "Software Developer",
};
```

to create a duplicate

```javascript
var empDetailsShallowCopy = empDetails; //Shallow copying!
```

if we change some property value in the duplicate one like this:

```javascript
empDetailsShallowCopy.name = "Johnson";
```

The above statement will also change the name of `empDetails`, since we have a shallow copy. That means we're losing the original data as well.

**Deep copy:**
A deep copy copies all fields, and makes copies of dynamically allocated memory pointed to by the fields. A deep copy occurs when an object is copied along with the objects to which it refers.

**Example**

```javascript
var empDetails = {
  name: "John",
  age: 25,
  expertise: "Software Developer",
};
```

Create a deep copy by using the properties from the original object into new variable

```javascript
var empDetailsDeepCopy = {
  name: empDetails.name,
  age: empDetails.age,
  expertise: empDetails.expertise,
};
```

Now if you change `empDetailsDeepCopy.name`, it will only affect `empDetailsDeepCopy` & not `empDetails`

[Back to contents](#contents)

<a id="q478"></a>

## Q478 · What is structuredClone and how is it used for deep copying objects?

In JavaScript, `structuredClone()` is a built-in method used to create a **deep copy** of a value. It safely clones nested objects, arrays, Maps, Sets, Dates, TypedArrays, and even circular references — without sharing references to the original value. This prevents accidental mutations and makes it useful for state management and data processing.

 For example, the below snippet demonstrates deep cloning of a nested object,

  ```javascript
     const originalObject = {
       name: "Deep Copy Test",
       nested: {
      value: 10,
      list: [1, 2, 3]
},
};

const deepCopy = structuredClone(originalObject);

// Modify cloned value
deepCopy.nested.value = 99;
deepCopy.nested.list.push(4);
console.log(originalObject.nested.value); // 10
console.log(deepCopy.nested.value);       // 99
console.log(originalObject.nested.list);  // [1, 2, 3]
console.log(deepCopy.nested.list);        // [1, 2, 3, 4]
```

[Back to contents](#contents)

<a id="q490"></a>

## Q490 · What is the difference between Object.create() and Object.assign()?

`Object.create()` and `Object.assign()` serve completely different purposes:

**Object.create()** creates a new object with a specified prototype:
```javascript
const proto = { greet() { console.log('Hello'); } };
const obj = Object.create(proto);
obj.greet(); // 'Hello'
console.log(Object.getPrototypeOf(obj) === proto); // true
```

**Object.assign()** copies properties from source objects to a target object:
```javascript
const target = { a: 1 };
const source = { b: 2, c: 3 };
Object.assign(target, source);
console.log(target); // { a: 1, b: 2, c: 3 }
```

**Key differences:**

| Object.create() | Object.assign() |
|----------------|-----------------|
| Creates new object | Modifies existing object |
| Sets prototype chain | Copies own properties |
| For inheritance | For composition/merging |
| Returns new object | Returns modified target |

```javascript
// Object.create with properties
const obj1 = Object.create(proto, {
  name: { value: 'John', writable: true }
});

// Object.assign with multiple sources
const merged = Object.assign({}, source1, source2, source3);
```

[Back to contents](#contents)

<a id="q495"></a>

## Q495 · What is the difference between Object.keys(), Object.values(), and Object.entries()?

These three methods extract different parts of an object's own enumerable properties:

```javascript
const person = {
  name: 'John',
  age: 30,
  city: 'New York'
};

// Object.keys() - returns array of property names
console.log(Object.keys(person));
// ['name', 'age', 'city']

// Object.values() - returns array of property values
console.log(Object.values(person));
// ['John', 30, 'New York']

// Object.entries() - returns array of [key, value] pairs
console.log(Object.entries(person));
// [['name', 'John'], ['age', 30], ['city', 'New York']]
```

**Common use cases:**

1. **Object.keys() for iteration:**
   ```javascript
   Object.keys(person).forEach(key => {
     console.log(`${key}: ${person[key]}`);
   });
   ```

2. **Object.values() for value processing:**
   ```javascript
   const sum = Object.values({ a: 1, b: 2, c: 3 })
     .reduce((acc, val) => acc + val, 0); // 6
   ```

3. **Object.entries() for Map conversion:**
   ```javascript
   const map = new Map(Object.entries(person));

   // Or converting back from Map to Object
   const obj = Object.fromEntries(map);
   ```

4. **Object.entries() for filtering:**
   ```javascript
   const filtered = Object.fromEntries(
     Object.entries(person).filter(([key, value]) =>
       typeof value === 'string'
     )
   );
   ```

**Note:** All three methods only return own, enumerable properties, not inherited ones.

[Back to contents](#contents)

<a id="q502"></a>

## Q502 · What is the purpose of Object.getOwnPropertyDescriptors()?

`Object.getOwnPropertyDescriptors()` returns all own property descriptors of an object, including their attributes (value, writable, enumerable, configurable, get, set).

```javascript
const obj = {
  name: 'John',
  get fullName() {
    return this.name;
  }
};

const descriptors = Object.getOwnPropertyDescriptors(obj);
console.log(descriptors);
/*
{
  name: {
    value: 'John',
    writable: true,
    enumerable: true,
    configurable: true
  },
  fullName: {
    get: [Function: get fullName],
    set: undefined,
    enumerable: true,
    configurable: true
  }
}
*/
```

**Use case 1: Shallow cloning with all property attributes:**
```javascript
// Regular spread operator loses getters/setters
const clone1 = { ...obj };

// Using Object.assign also loses getters/setters
const clone2 = Object.assign({}, obj);

// Proper cloning with descriptors
const properClone = Object.create(
  Object.getPrototypeOf(obj),
  Object.getOwnPropertyDescriptors(obj)
);
```

**Use case 2: Mixin pattern preserving all attributes:**
```javascript
function mixin(target, ...sources) {
  for (const source of sources) {
    Object.defineProperties(
      target,
      Object.getOwnPropertyDescriptors(source)
    );
  }
  return target;
}

const obj1 = {
  get prop() { return 'getter'; }
};

const obj2 = {};
mixin(obj2, obj1);
console.log(obj2.prop); // 'getter'
```

**Use case 3: Inspecting property configuration:**
```javascript
const obj = {};
Object.defineProperty(obj, 'readOnly', {
  value: 42,
  writable: false
});

const descriptor = Object.getOwnPropertyDescriptors(obj).readOnly;
console.log(descriptor.writable); // false
```

**Comparison with Object.getOwnPropertyDescriptor():**
```javascript
// Single property
const singleDesc = Object.getOwnPropertyDescriptor(obj, 'name');

// All properties
const allDescs = Object.getOwnPropertyDescriptors(obj);
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
