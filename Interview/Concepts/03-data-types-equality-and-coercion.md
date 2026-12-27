# Data types, equality and coercion

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q009 · What is the difference between == and === operators](#q009)
- [Q071 · What is the purpose of double exclamation](#q071)
- [Q073 · What is typeof operator](#q073)
- [Q074 · What is undefined property](#q074)
- [Q075 · What is null value](#q075)
- [Q076 · What is the difference between null and undefined](#q076)
- [Q081 · What is isNaN](#q081)
- [Q085 · What is NaN property](#q085)
- [Q086 · What is the purpose of isFinite function](#q086)
- [Q164 · What would be the result of 1+2+'3'](#q164)
- [Q225 · What are primitive data types](#q225)
- [Q339 · What is the output of below string expression](#q339)
- [Q351 · What is the output of below console statement with unary operator](#q351)
- [Q360 · What happens with negating an array](#q360)
- [Q361 · What happens if we add two arrays](#q361)
- [Q362 · What is the output of prepend additive operator on falsy values](#q362)
- [Q363 · How do you create self string using special characters](#q363)
- [Q377 · How do you verify that an argument is a Number or not](#q377)
- [Q384 · What are wrapper objects](#q384)
- [Q401 · How do you detect primitive or non primitive value type](#q401)
- [Q424 · What is the difference between isNaN and Number.isNaN?](#q424)
- [Q443 · What is pass by value and pass by reference?](#q443)
- [Q444 · What are the differences between primitives and non-primitives?](#q444)
- [Q489 · What are Symbols and what are their use cases?](#q489)

<a id="q009"></a>

## Q009 · What is the difference between == and === operators

JavaScript provides two types of equality operators:

- **Loose equality (`==`, `!=`)**: Performs type conversion if the types differ, comparing values after converting them to a common type.
- **Strict equality (`===`, `!==`)**: Compares both value and type, without any type conversion.

#### Strict Equality (`===`)
- Two strings are strictly equal if they have exactly the same sequence of characters and length.
- Two numbers are strictly equal if they have the same numeric value.
  - **Special cases:**
    - `NaN === NaN` is `false`
    - `+0 === -0` is `true`
- Two booleans are strictly equal if both are `true` or both are `false`.
- Two objects are strictly equal if they refer to the **same object** in memory.
- `null` and `undefined` are **not** strictly equal.

#### Loose Equality (`==`)
- Converts operands to the same type before making the comparison.
- `null == undefined` is `true`.
- `"1" == 1` is `true` because the string is converted to a number.
- `0 == false` is `true` because `false` is converted to `0`.

#### Examples:

```javascript
0 == false            // true      (loose equality, type coercion)
0 === false           // false     (strict equality, different types)
1 == "1"              // true      (string converted to number)
1 === "1"             // false     (different types)
null == undefined     // true      (special case)
null === undefined    // false     (different types)
'0' == false          // true      ('0' is converted to 0)
'0' === false         // false     (different types)
NaN == NaN            // false     (NaN is never equal to itself)
NaN === NaN           // false
[] == []              // false     (different array objects)
[] === []             // false
{} == {}              // false     (different object references)
{} === {}             // false
```

[Back to contents](#contents)

<a id="q071"></a>

## Q071 · What is the purpose of double exclamation

The double exclamation or negation(!!) ensures the resulting type is a boolean. If it was falsey (e.g. 0, null, undefined, etc.), it will be false, otherwise, it will be true.
For example, you can test IE version using this expression as below,

```javascript
let isIE8 = false;
isIE8 = !!navigator.userAgent.match(/MSIE 8.0/);
console.log(isIE8); // returns true or false
```

If you don't use this expression then it returns the original value.

```javascript
console.log(navigator.userAgent.match(/MSIE 8.0/)); // returns either an Array or null
```

**Note:** The expression !! is not an operator, but it is just twice of ! operator.

[Back to contents](#contents)

<a id="q073"></a>

## Q073 · What is typeof operator

You can use the JavaScript typeof operator to find the type of a JavaScript variable. It returns the type of a variable or an expression.

```javascript
typeof "John Abraham"; // Returns "string"
typeof (1 + 2); // Returns "number"
typeof [1, 2, 3]; // Returns "object" because all arrays are also objects
```

[Back to contents](#contents)

<a id="q074"></a>

## Q074 · What is undefined property

The undefined property indicates that a variable has not been assigned a value, or declared but not initialized at all. The type of undefined value is undefined too.

```javascript
var user; // Value is undefined, type is undefined
console.log(typeof user); //undefined
```

Any variable can be emptied by setting the value to undefined.

```javascript
user = undefined;
```

[Back to contents](#contents)

<a id="q075"></a>

## Q075 · What is null value

The value null represents the intentional absence of any object value. It is one of JavaScript's primitive values. The type of null value is object.
You can empty the variable by setting the value to null.

```javascript
var user = null;
console.log(typeof user); //object
```

[Back to contents](#contents)

<a id="q076"></a>

## Q076 · What is the difference between null and undefined

Below are the main differences between null and undefined,

| Null                                                                                            | Undefined                                                                                               |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| It is an assignment value which indicates that variable points to no object.                    | It is not an assignment value where a variable has been declared but has not yet been assigned a value. |
| Type of null is object                                                                          | Type of undefined is undefined                                                                          |
| The null value is a primitive value that represents the null, empty, or non-existent reference. | The undefined value is a primitive value used when a variable has not been assigned a value.            |
| Indicates the absence of a value for a variable                                                 | Indicates absence of variable itself                                                                    |
| Converted to zero (0) while performing primitive operations                                     | Converted to NaN while performing primitive operations                                                  |

[Back to contents](#contents)

<a id="q081"></a>

## Q081 · What is isNaN

The isNaN() function is used to determine whether a value is an illegal number (Not-a-Number) or not. i.e, This function returns true if the value equates to NaN. Otherwise it returns false.

```javascript
isNaN("Hello"); //true
isNaN("100"); //false
```

[Back to contents](#contents)

<a id="q085"></a>

## Q085 · What is NaN property

The NaN property is a global property that represents "Not-a-Number" value. i.e, It indicates that a value is not a legal number. It is very rare to use NaN in a program but it can be used as return value for few cases

```javascript
Math.sqrt(-1);
parseInt("Hello");
```

[Back to contents](#contents)

<a id="q086"></a>

## Q086 · What is the purpose of isFinite function

The isFinite() function is used to determine whether a number is a finite, legal number. It returns false if the value is +infinity, -infinity, or NaN (Not-a-Number), otherwise it returns true.

```javascript
isFinite(Infinity); // false
isFinite(NaN); // false
isFinite(-Infinity); // false

isFinite(100); // true
```

[Back to contents](#contents)

<a id="q164"></a>

## Q164 · What would be the result of 1+2+'3'

The output is going to be `33`. Since `1` and `2` are numeric values, the result of the first two digits is going to be a numeric value `3`. The next digit is a string type value because of that the addition of numeric value `3` and string type value `3` is just going to be a concatenation value `33`. Other operations like `3 * '3'` do yield correct results because the string is coerced into a number.

[Back to contents](#contents)

<a id="q225"></a>

## Q225 · What are primitive data types

A primitive data type is data that has a primitive value (which has no properties or methods). There are 7 types of primitive data types.

1. string
2. number
3. boolean
4. null
5. undefined
6. bigint
7. symbol

[Back to contents](#contents)

<a id="q339"></a>

## Q339 · What is the output of below string expression

```javascript
console.log("Welcome to JS world"[0]);
```

The output of the above expression is "W".
**Explanation:** The bracket notation with specific index on a string returns the character at a specific location. Hence, it returns the character "W" of the string. Since this is not supported in IE7 and below versions, you may need to use the .charAt() method to get the desired result.

[Back to contents](#contents)

<a id="q351"></a>

## Q351 · What is the output of below console statement with unary operator

Let's take console statement with unary operator as given below,

```javascript
console.log(+"Hello"); // NaN
```

The output of the above console log statement returns NaN. Because the element is prefixed by the unary operator and the JavaScript interpreter will try to convert that element into a number type. Since the conversion fails, the value of the statement results in NaN value.

[Back to contents](#contents)

<a id="q360"></a>

## Q360 · What happens with negating an array

Negating an array with `!` character will coerce the array into a boolean. Since Arrays are considered to be truthy So negating it will return `false`.

```javascript
console.log(![]); // false
```

[Back to contents](#contents)

<a id="q361"></a>

## Q361 · What happens if we add two arrays

If you add two arrays together, it will convert them both to strings and concatenate them. For example, the result of adding arrays would be as below,

```javascript
console.log(["a"] + ["b"]); // "ab"
console.log([] + []); // ""
console.log(![] + []); // "false", because ![] returns false.
```

[Back to contents](#contents)

<a id="q362"></a>

## Q362 · What is the output of prepend additive operator on falsy values

If you prepend the additive(+) operator on falsy values(null, undefined, NaN, false, ""), the falsy value converts to a number value zero. Let's display them on browser console as below,

```javascript
console.log(+null); // 0
console.log(+undefined); // NaN
console.log(+false); // 0
console.log(+NaN); // NaN
console.log(+""); // 0
```

[Back to contents](#contents)

<a id="q363"></a>

## Q363 · How do you create self string using special characters

The self string can be formed with the combination of `[]()!+` characters. You need to remember the below conventions to achieve this pattern.

1. Since Arrays are truthful values, negating the arrays will produce false: ![] === false
2. As per JavaScript coercion rules, the addition of arrays together will toString them: [] + [] === ""
3. Prepend an array with + operator will convert an array to false, the negation will make it true and finally converting the result will produce value '1': +(!(+[])) === 1

By applying the above rules, we can derive below conditions

```javascript
(![] + [] === "false" + !+[]) === 1;
```

Now the character pattern would be created as below,

```javascript
      s               e               l               f
 ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^

 (![] + [])[3] + (![] + [])[4] + (![] + [])[2] + (![] + [])[0]
 ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^
(![] + [])[+!+[]+!+[]+!+[]] +
(![] + [])[+!+[]+!+[]+!+[]+!+[]] +
(![] + [])[+!+[]+!+[]] +
(![] + [])[+[]]
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
(![]+[])[+!+[]+!+[]+!+[]]+(![]+[])[+!+[]+!+[]+!+[]+!+[]]+(![]+[])[+!+[]+!+[]]+(![]+[])[+[]]
```

[Back to contents](#contents)

<a id="q377"></a>

## Q377 · How do you verify that an argument is a Number or not

The combination of IsNaN and isFinite methods are used to confirm whether an argument is a number or not.

```javascript
function isNumber(n) {
  return !isNaN(parseFloat(n)) && isFinite(n);
}
```

[Back to contents](#contents)

<a id="q384"></a>

## Q384 · What are wrapper objects

Primitive Values like string,number and boolean don't have properties and methods but they are temporarily converted or coerced to an object(Wrapper object) when you try to perform actions on them. For example, if you apply toUpperCase() method on a primitive string value, it does not throw an error but returns uppercase of the string.

```javascript
let name = "john";

console.log(name.toUpperCase()); // Behind the scenes treated as console.log(new String(name).toUpperCase());
```

i.e, Every primitive except null and undefined have Wrapper Objects and the list of wrapper objects are String,Number,Boolean,Symbol and BigInt.

[Back to contents](#contents)

<a id="q401"></a>

## Q401 · How do you detect primitive or non primitive value type

In JavaScript, primitive types include boolean, string, number, BigInt, null, Symbol and undefined. Whereas non-primitive types include the Objects. But you can easily identify them with the below function,

```javascript
var myPrimitive = 30;
var myNonPrimitive = {};
function isPrimitive(val) {
  return Object(val) !== val;
}

isPrimitive(myPrimitive);
isPrimitive(myNonPrimitive);
```

If the value is a primitive data type, the Object constructor creates a new wrapper object for the value. But If the value is a non-primitive data type (an object), the Object constructor will give the same object.

[Back to contents](#contents)

<a id="q424"></a>

## Q424 · What is the difference between isNaN and Number.isNaN?

1. **isNaN**: The global function `isNaN` converts the argument to a Number and returns true if the resulting value is NaN.
2. **Number.isNaN**: This method does not convert the argument. But it returns true when the type is a Number and value is NaN.

Let's see the difference with an example,

```javascript
isNaN(‘hello’);   // true
Number.isNaN('hello'); // false
```

[Back to contents](#contents)

<a id="q443"></a>

## Q443 · What is pass by value and pass by reference?

Pass-by-value creates a new space in memory and makes a copy of a value. Primitives such as string, number, boolean etc will actually create a new copy. Hence, updating one value doesn't impact the other value. i.e, The values are independent of each other.

```javascript
let a = 5;
let b = a;

b++;
console.log(a, b); //5, 6
```

In the above code snippet, the value of `a` is assigned to `b` and the variable `b` has been incremented. Since there is a new space created for variable `b`, any update on this variable doesn't impact the variable `a`.

Pass by reference doesn't create a new space in memory but the new variable adopts a memory address of an initial variable. Non-primitives such as objects, arrays and functions gets the reference of the initiable variable. i.e, updating one value will impact the other variable.

```javascript
let user1 = {
  name: "John",
  age: 27,
};
let user2 = user1;
user2.age = 30;

console.log(user1.age, user2.age); // 30, 30
```

In the above code snippet, updating the `age` property of one object will impact the other property due to the same reference.

[Back to contents](#contents)

<a id="q444"></a>

## Q444 · What are the differences between primitives and non-primitives?

JavaScript language has both primitives and non-primitives but there are few differences between them as below,

| Primitives                 | Non-primitives       |
| -------------------------- | -------------------- |
| These types are predefined | Created by developer |
| These are immutable        | Mutable              |
| Compare by value           | Compare by reference |
| Stored in Stack            | Stored in heap       |
| Contain certain value      | Can contain NULL too |

[Back to contents](#contents)

<a id="q489"></a>

## Q489 · What are Symbols and what are their use cases?

Symbol is a primitive data type introduced in ES6 that creates unique and immutable values. Each Symbol value is guaranteed to be unique, even if they have the same description.

```javascript
const sym1 = Symbol('description');
const sym2 = Symbol('description');
console.log(sym1 === sym2); // false
```

**Common use cases:**

1. **Creating unique property keys:**
   ```javascript
   const id = Symbol('id');
   const obj = {
     [id]: 12345,
     name: 'John'
   };
   console.log(obj[id]); // 12345
   ```

2. **Preventing property name collisions:**
   ```javascript
   const myLib = {
     [Symbol('internal')]: 'private data',
     publicMethod() {}
   };
   ```

3. **Implementing well-known symbols (Symbol.iterator, Symbol.toStringTag, etc.):**
   ```javascript
   class Collection {
     *[Symbol.iterator]() {
       yield 1;
       yield 2;
     }
   }
   ```

**Note:** Symbol properties are not enumerable in `for...in` loops or `Object.keys()`, making them useful for metadata and internal object properties.

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
