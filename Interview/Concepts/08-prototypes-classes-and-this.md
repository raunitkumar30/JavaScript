# Prototypes, classes and this

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q002 · What is a prototype chain](#q002)
- [Q003 · What is the Difference Between `call`, `apply`, and `bind`](#q003)
- [Q027 · What are classes in ES6](#q027)
- [Q178 · What is the difference between proto and prototype](#q178)
- [Q204 · How do you create an object with a prototype](#q204)
- [Q257 · What is a constructor method](#q257)
- [Q258 · What happens if you write constructor more than once in a class](#q258)
- [Q259 · How do you call the constructor of a parent class](#q259)
- [Q260 · How do you get the prototype of an object](#q260)
- [Q261 · What happens If I pass string type for getPrototype method](#q261)
- [Q262 · How do you set the prototype of one object to another](#q262)
- [Q285 · How do you extend classes](#q285)
- [Q343 · Do all objects have prototypes](#q343)
- [Q352 · Does javascript uses mixins](#q352)
- [Q353 · Mixin Example using Object composition](#q353)
- [Q354 · Benefits of mixins](#q354)
- [Q410 · What is the difference between function and class declarations](#q410)
- [Q417 · How to detect if a function is called as constructor](#q417)
- [Q423 · How do you define instance and non-instance properties](#q423)
- [Q445 · How do you create your own bind method using either call or apply method?](#q445)
- [Q453 · What is the purpose of the this keyword in JavaScript?](#q453)
- [Q482 · What are private class fields in JavaScript?](#q482)

<a id="q002"></a>

## Q002 · What is a prototype chain

The prototype chain is a core concept in JavaScript’s inheritance model. It allows objects to inherit properties and methods from other objects. When you try to access a property or method on an object, JavaScript first looks for it on that object itself. If it’s not found, the engine looks up the object's internal `[[Prototype]]` reference (accessible via `Object.getPrototypeOf(obj)` or the deprecated `__proto__` property) and continues searching up the chain until it finds the property or reaches the end (usually `null`).

For objects created via constructor functions, the prototype chain starts with the instance, then refers to the constructor’s `.prototype` object, and continues from there. For example:

```javascript
function Person() {}
const person1 = new Person();

console.log(Object.getPrototypeOf(person1) === Person.prototype); // true
```

This mechanism allows for property and method sharing among objects, enabling code reuse and a form of inheritance.

**Summary:**

*   The prototype chain enables inheritance in JavaScript.
*   If a property isn’t found on an object, JavaScript looks up its prototype chain.
*   The prototype of an object instance can be accessed with `Object.getPrototypeOf(obj)` or `__proto__`.
*   The prototype of a constructor function is available via `Constructor.prototype`.
*   The chain ends when the prototype is `null`.

The prototype chain among objects appears as below,

![Screenshot](../images/prototype_chain.png)

[Back to contents](#contents)

<a id="q003"></a>

## Q003 · What is the Difference Between `call`, `apply`, and `bind`

In JavaScript, `call`, `apply`, and `bind` are methods that allow you to control the context (`this` value) in which a function is executed. While their purposes are similar, they differ in how they handle arguments and when the function is invoked.

---

#### `call`

- **Description:**
  The `call()` method invokes a function immediately, allowing you to specify the value of `this` and pass arguments individually (comma-separated).

- **Syntax:**
  ```js
  func.call(thisArg, arg1, arg2, ...)
  ```

- **Example:**
  ```js
  var employee1 = { firstName: "John", lastName: "Rodson" };
  var employee2 = { firstName: "Jimmy", lastName: "Baily" };

  function invite(greeting1, greeting2) {
    console.log(
      greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
    );
  }

  invite.call(employee1, "Hello", "How are you?"); // Hello John Rodson, How are you?
  invite.call(employee2, "Hello", "How are you?"); // Hello Jimmy Baily, How are you?
  ```

---

#### `apply`

- **Description:**
  The `apply()` method is similar to `call()`, but it takes the function arguments as an array (or array-like object) instead of individual arguments.

- **Syntax:**
  ```js
  func.apply(thisArg, [argsArray])
  ```

- **Example:**
  ```js
  var employee1 = { firstName: "John", lastName: "Rodson" };
  var employee2 = { firstName: "Jimmy", lastName: "Baily" };

  function invite(greeting1, greeting2) {
    console.log(
      greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
    );
  }

  invite.apply(employee1, ["Hello", "How are you?"]); // Hello John Rodson, How are you?
  invite.apply(employee2, ["Hello", "How are you?"]); // Hello Jimmy Baily, How are you?
  ```

---

#### `bind`

- **Description:**
  The `bind()` method creates a new function with a specific `this` value and, optionally, preset initial arguments. Unlike `call` and `apply`, `bind` does **not** immediately invoke the function; instead, it returns a new function that you can call later.

- **Syntax:**
  ```js
  var boundFunc = func.bind(thisArg[, arg1[, arg2[, ...]]])
  ```

- **Example:**
  ```js
  var employee1 = { firstName: "John", lastName: "Rodson" };
  var employee2 = { firstName: "Jimmy", lastName: "Baily" };

  function invite(greeting1, greeting2) {
    console.log(
      greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2
    );
  }

  var inviteEmployee1 = invite.bind(employee1);
  var inviteEmployee2 = invite.bind(employee2);

  inviteEmployee1("Hello", "How are you?"); // Hello John Rodson, How are you?
  inviteEmployee2("Hello", "How are you?"); // Hello Jimmy Baily, How are you?
  ```

---

#### Summary

| Method | Invokes Function Immediately? | How Arguments Are Passed         | Returns      |
|--------|-------------------------------|----------------------------------|--------------|
| `call` | Yes                           | Comma-separated list             | Function's result |
| `apply`| Yes                           | Array or array-like object       | Function's result |
| `bind` | No                            | (Optional) preset, then rest     | New function      |

---

## Key Points

- **`call`** and **`apply`** are almost interchangeable; both invoke the function immediately, but differ in how arguments are passed.
    - _Tip:_ "Call is for Comma-separated, Apply is for Array."
- **`bind`** does not execute the function immediately. Instead, it creates a new function with the specified `this` value and optional arguments, which can be called later.

- Use `call` or `apply` when you want to immediately invoke a function with a specific `this` context. Use `bind` when you want to create a new function with a specific `this` context to be invoked later.

---

[Back to contents](#contents)

<a id="q027"></a>

## Q027 · What are classes in ES6

In ES6, JavaScript classes are primarily syntactic sugar over JavaScript’s existing prototype-based inheritance.
For example, the prototype based inheritance written in function expression as below,

```javascript
function Bike(model, color) {
  this.model = model;
  this.color = color;
}

Bike.prototype.getDetails = function () {
  return this.model + " bike has" + this.color + " color";
};
```

Whereas ES6 classes can be defined as an alternative

```javascript
class Bike {
  constructor(color, model) {
    this.color = color;
    this.model = model;
  }

  getDetails() {
    return this.model + " bike has" + this.color + " color";
  }
}
```

[Back to contents](#contents)

<a id="q178"></a>

## Q178 · What is the difference between proto and prototype

The `__proto__` object is the actual object that is used in the lookup chain to resolve methods, etc. Whereas `prototype` is the object that is used to build `__proto__` when you create an object with the `new` operator (a special variant of a function call).

```javascript
new Employee().__proto__ === Employee.prototype;
new Employee().prototype === undefined;
```

There are few more differences,

| feature    | Prototype                                                    | proto                                                      |
| ---------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| Access     | All function constructors have prototype properties.         | All objects have \_\_proto\_\_ property                    |
| Purpose    | Used to reduce memory wastage with a single copy of function | Used in lookup chain to resolve methods, constructors etc. |
| ECMAScript | Introduced in ES6                                            | Introduced in ES5                                          |
| Usage      | Frequently used                                              | Rarely used                                                |

[Back to contents](#contents)

<a id="q204"></a>

## Q204 · How do you create an object with a prototype

The `Object.create()` method is used to create a new object with the specified prototype object and properties. i.e, It uses an existing object as the prototype of the newly created object. It returns a new object with the specified prototype object and properties.

```javascript
const user = {
  name: "John",
  printInfo: function () {
    console.log(`My name is ${this.name}.`);
  },
};

const admin = Object.create(user);

admin.name = "Nick"; // Remember that "name" is a property set on "admin" but not on "user" object

admin.printInfo(); // My name is Nick
```

[Back to contents](#contents)

<a id="q257"></a>

## Q257 · What is a constructor method

The constructor method is a special method for creating and initializing an object created within a class. If you do not specify a constructor method, a default constructor is used. The example usage of constructor would be as below,

```javascript
class Employee {
  constructor() {
    this.name = "John";
  }
}

var employeeObject = new Employee();

console.log(employeeObject.name); // John
```

[Back to contents](#contents)

<a id="q258"></a>

## Q258 · What happens if you write constructor more than once in a class

The "constructor" in a class is a special method and it should be defined only once in a class. i.e, If you write a constructor method more than once in a class it will throw a `SyntaxError` error.

```javascript
 class Employee {
   constructor() {
     this.name = "John";
   }
   constructor() {   //  Uncaught SyntaxError: A class may only have one constructor
     this.age = 30;
   }
 }

 var employeeObject = new Employee();

 console.log(employeeObject.name);
```

This constructor is called by using the special function call `new` (see example above).

[Back to contents](#contents)

<a id="q259"></a>

## Q259 · How do you call the constructor of a parent class

You can use the `super` keyword to call the constructor of a parent class. Remember that `super()` must be called before using `this` reference. Otherwise it will cause a reference error. Let's the usage of it,

```javascript
class Square extends Rectangle {
  constructor(length) {
    super(length, length);
    this.name = "Square";
  }

  get area() {
    return this.width * this.height;
  }

  set area(value) {
    this.area = value;
  }
}
```

[Back to contents](#contents)

<a id="q260"></a>

## Q260 · How do you get the prototype of an object

You can use the `Object.getPrototypeOf(obj)` method to return the prototype of the specified object. i.e. The value of the internal `prototype` property. If there are no inherited properties then `null` value is returned.

```javascript
const newPrototype = {};
const newObject = Object.create(newPrototype);

console.log(Object.getPrototypeOf(newObject) === newPrototype); // true
```

[Back to contents](#contents)

<a id="q261"></a>

## Q261 · What happens If I pass string type for getPrototype method

In ES5, it will throw a TypeError exception if the obj parameter isn't an object. Whereas in ES2015, the parameter will be coerced to an `Object`.

```javascript
// ES5
Object.getPrototypeOf("James"); // TypeError: "James" is not an object
// ES2015
Object.getPrototypeOf("James"); // String.prototype
```

[Back to contents](#contents)

<a id="q262"></a>

## Q262 · How do you set the prototype of one object to another

You can use the `Object.setPrototypeOf()` method that sets the prototype (i.e., the internal `Prototype` property) of a specified object to another object or null. For example, if you want to set prototype of a square object to rectangle object would be as follows,

```javascript
Object.setPrototypeOf(Square.prototype, Rectangle.prototype);
Object.setPrototypeOf({}, null);
```

[Back to contents](#contents)

<a id="q285"></a>

## Q285 · How do you extend classes

The `extends` keyword is used in class declarations/expressions to create a class which is a child of another class. It can be used to subclass custom classes as well as built-in objects. The syntax would be as below,

```javascript
class ChildClass extends ParentClass { ... }
```

Let's take an example of Square subclass from Polygon parent class,

```javascript
class Square extends Rectangle {
  constructor(length) {
    super(length, length);
    this.name = "Square";
  }

  get area() {
    return this.width * this.height;
  }

  set area(value) {
    this.area = value;
  }
}
```

[Back to contents](#contents)

<a id="q343"></a>

## Q343 · Do all objects have prototypes

No. All objects have prototypes except two exceptions:
*  **Object.prototype** itself — This is the base object in the prototype chain, and **its prototype is** `null`.
*   **Objects created with** `**Object.create(null)**` — These are deliberately created with **no prototype**, so they don’t inherit from `Object.prototype`.

All other standard objects do have a prototype.

[Back to contents](#contents)

<a id="q352"></a>

## Q352 · Does javascript uses mixins

JavaScript does not have built-in support for mixins as a formal language feature. However, developers commonly implement mixins using various patterns to enable code reuse and composition.

A mixin is a way to add reusable functionality from one or more objects into a class or another object, without using classical inheritance. It promotes object composition by combining behaviors or properties from different sources into a single destination.

[Back to contents](#contents)

<a id="q353"></a>

## Q353 · Mixin Example using Object composition

```javascript
// Define a mixin
const canEat = {
  eat() {
    console.log("Eating...");
  }
};

const canWalk = {
  walk() {
    console.log("Walking...");
  }
};

const canRead = {
  read() {
    console.log("Reading...");
  }
};

// Create a class
class Person {
  constructor(name) {
    this.name = name;
  }
}

// Apply mixins
Object.assign(Person.prototype, canEat, canWalk, canRead);

// Use it
const person = new Person("Sudheer");
person.eat();  // Output: Eating...
person.walk(); // Output: Walking...
person.read(); // Output: Reading...
```

[Back to contents](#contents)

<a id="q354"></a>

## Q354 · Benefits of mixins

- Avoids deep inheritance hierarchies
- Encourages composition over inheritance
- Promotes reusable and modular code

Modern JavaScript favors mixin alternatives like composition, delegation, higher-order functions, and class mixins to promote reusable and modular code. Libraries like Lodash offer utilities for object composition, while frameworks like Vue.js provide built-in mixin features to promote reusable and modular code.

[Back to contents](#contents)

<a id="q410"></a>

## Q410 · What is the difference between function and class declarations

The main difference between function declarations and class declarations is `hoisting`. The function declarations are hoisted but not class declarations.

**Classes:**

```javascript
const user = new User(); // ReferenceError

class User {}
```

**Constructor Function:**

```javascript
const user = new User(); // No error

function User() {}
```

[Back to contents](#contents)

<a id="q417"></a>

## Q417 · How to detect if a function is called as constructor

You can use `new.target` pseudo-property to detect whether a function was called as a constructor(using the new operator) or as a regular function call.

1. If a constructor or function invoked using the new operator, new.target returns a reference to the constructor or function.
2. For function calls, new.target is undefined.

```javascript
function Myfunc() {
  if (new.target) {
    console.log("called with new");
  } else {
    console.log("not called with new");
  }
}

new Myfunc(); // called with new
Myfunc(); // not called with new
Myfunc.call({}); // not called with new
```

[Back to contents](#contents)

<a id="q423"></a>

## Q423 · How do you define instance and non-instance properties

The Instance properties must be defined inside of class methods. For example, name and age properties defined inside constructor as below,

```javascript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
```

But Static(class) and prototype data properties must be defined outside of the ClassBody declaration. Let's assign the age value for Person class as below,

```javascript
Person.staticAge = 30;
Person.prototype.prototypeAge = 40;
```

[Back to contents](#contents)

<a id="q445"></a>

## Q445 · How do you create your own bind method using either call or apply method?

The custom bind function needs to be created on Function prototype inorder to use it as other builtin functions. This custom function should return a function similar to original bind method and the implementation of inner function needs to use apply method call.

The function which is going to bind using custom `myOwnBind` method act as the attached function(`boundTargetFunction`) and argument as the object for `apply` method call.

```js
Function.prototype.myOwnBind = function (whoIsCallingMe) {
  if (typeof this !== "function") {
    throw new Error(this + "cannot be bound as it's not callable");
  }
  const boundTargetFunction = this;
  return function () {
    boundTargetFunction.apply(whoIsCallingMe, arguments);
  };
};
```

[Back to contents](#contents)

<a id="q453"></a>

## Q453 · What is the purpose of the this keyword in JavaScript?

The `this` keyword in JavaScript refers to **the object that is executing the current function**. Its value is determined by **how a function is called**, not where it is defined.  `this` is essential for writing object-oriented and event-driven code, as it allows methods to interact with the data of the object they belong to.


  **Example 1: this in a Global Context**

  ```javascript
  console.log(this);
  ```

  - In a global context, this refers to the global object (e.g., window in a browser).

  **Example 2: this in a Function**

  ```javascript
  function displayThis() {
    console.log(this);
  }

  displayThis();
  ```

  - In a regular function, this refers to the global object(window in browser and global in nodejs) for non-strict mode.  In strict mode, it's value is undefined.

  **Example 3: this in a Method**

  ```javascript
  const person = {
    name: "John",
    greet: function () {
      console.log("Hello, " + this.name);
    },
  };

  person.greet();
  ```

  - In a method, this refers to the object that owns the method (person in the case).

  **Example 4: this in an Event Handler**

  ```javascript
   document.getElementById("myButton").addEventListener("click", function () {
            console.log(this);
   });
  ```

  - In an event handler, this refers to the element that triggered the event (the button in this case).

  **Example 5: `this` with Arrow Functions**

  ```javascript
        const obj = {
          age: 42,
          regular: function() { console.log(this.age); },
          arrow: () => { console.log(this.age); }
        };
        obj.regular(); // 42 (this refers to obj)
        obj.arrow();   // undefined (this refers to the outer scope, not obj)
  ```
  - Arrow functions do not have their own `this` binding; they inherit it from their surrounding (lexical) context.

  **Example 6: this in Constructor Functions / Classes**

  ```javascript
    function Person(name) {
      this.name = name;
    }

    const p1 = new Person('Sudheer');
    console.log(p1.name); // Sudheer
  ```
   - When used with new, this refers to the newly created object.

[Back to contents](#contents)

<a id="q482"></a>

## Q482 · What are private class fields in JavaScript?

Private class fields (introduced in ES2022) are class properties that are only accessible within the class itself. They are prefixed with a hash symbol (`#`) and provide true encapsulation in JavaScript classes.

**Key Features:**

1. **True Privacy**: Cannot be accessed from outside the class, even using bracket notation
2. **Instance Privacy**: Each instance has its own private fields
3. **Subclass Isolation**: Private fields are not inherited or accessible by subclasses
4. **Hard Private**: Unlike convention-based privacy (e.g., `_privateField`), these are enforced by the language

**Syntax and Examples:**

```javascript
class BankAccount {
  // Private fields (must be declared at class level)
  #balance = 0;
  #accountNumber;
  #pin;

  // Public field
  accountHolder;

  constructor(holder, accountNumber, initialDeposit, pin) {
    this.accountHolder = holder;
    this.#accountNumber = accountNumber;
    this.#balance = initialDeposit;
    this.#pin = pin;
  }

  // Private method
  #validatePin(inputPin) {
    return this.#pin === inputPin;
  }

  // Public methods can access private fields
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      return true;
    }
    return false;
  }

  withdraw(amount, pin) {
    if (!this.#validatePin(pin)) {
      throw new Error('Invalid PIN');
    }
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      return amount;
    }
    throw new Error('Insufficient funds');
  }

  getBalance(pin) {
    if (!this.#validatePin(pin)) {
      throw new Error('Invalid PIN');
    }
    return this.#balance;
  }

  // Static private fields
  static #bankName = 'SecureBank';

  static getBankName() {
    return this.#bankName;
  }
}

// Usage
const account = new BankAccount('Alice', '123456', 1000, '1234');

account.deposit(500);
console.log(account.getBalance('1234')); // 1500

// Attempting to access private fields throws an error
console.log(account.#balance); // SyntaxError: Private field '#balance' must be declared in an enclosing class
console.log(account['#balance']); // undefined (bracket notation doesn't work)

// Even reflection doesn't work
console.log(Object.keys(account)); // ['accountHolder']
console.log(Reflect.ownKeys(account)); // Does not include private fields in public APIs
```

**Benefits over Convention-Based Privacy:**

```javascript
// Old way (convention-based, not truly private)
class OldAccount {
  constructor(balance) {
    this._balance = balance; // Convention: underscore means "private"
  }

  getBalance() {
    return this._balance;
  }
}

const oldAcc = new OldAccount(1000);
console.log(oldAcc._balance); // 1000 (accessible! Not truly private)
oldAcc._balance = 999999; // Can be modified from outside

// New way (truly private)
class NewAccount {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const newAcc = new NewAccount(1000);
// console.log(newAcc.#balance); // SyntaxError
// newAcc.#balance = 999999; // SyntaxError
```

**Private Fields with Inheritance:**

```javascript
class Parent {
  #privateField = 'parent private';

  getPrivate() {
    return this.#privateField;
  }
}

class Child extends Parent {
  #privateField = 'child private'; // Different field, doesn't override

  getChildPrivate() {
    return this.#privateField;
  }
}

const child = new Child();
console.log(child.getPrivate()); // 'parent private'
console.log(child.getChildPrivate()); // 'child private'
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
