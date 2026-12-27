# Destructuring, spread and rest

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q190 · What is a spread operator](#q190)
- [Q316 · What is destructuring assignment](#q316)
- [Q317 · What are default values in destructuring assignment](#q317)
- [Q318 · How do you swap variables in destructuring assignment](#q318)
- [Q326 · What is the output of below spread operator array](#q326)
- [Q366 · What is destructuring aliases](#q366)
- [Q419 · What are the differences between spread operator and rest parameter](#q419)

<a id="q190"></a>

## Q190 · What is a spread operator

Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. Let's take an example to see this behavior,

```javascript
function calculateSum(x, y, z) {
  return x + y + z;
}

const numbers = [1, 2, 3];

console.log(calculateSum(...numbers)); // 6
```

[Back to contents](#contents)

<a id="q316"></a>

## Q316 · What is destructuring assignment

The destructuring assignment is a JavaScript expression that makes it possible to unpack values from arrays or properties from objects into distinct variables.
Let's get the month values from an array using destructuring assignment

```javascript
var [one, two, three] = ["JAN", "FEB", "MARCH"];

console.log(one); // "JAN"
console.log(two); // "FEB"
console.log(three); // "MARCH"
```

and you can get user properties of an object using destructuring assignment,

```javascript
var { name, age } = { name: "John", age: 32 };

console.log(name); // John
console.log(age); // 32
```

[Back to contents](#contents)

<a id="q317"></a>

## Q317 · What are default values in destructuring assignment

A variable can be assigned a default value when the value unpacked from the array or object is undefined during destructuring assignment. It helps to avoid setting default values separately for each assignment. Let's take an example for both arrays and object use cases,

**Arrays destructuring:**

```javascript
var x, y, z;

[x = 2, y = 4, z = 6] = [10];
console.log(x); // 10
console.log(y); // 4
console.log(z); // 6
```

**Objects destructuring:**

```javascript
var { x = 2, y = 4, z = 6 } = { x: 10 };

console.log(x); // 10
console.log(y); // 4
console.log(z); // 6
```

[Back to contents](#contents)

<a id="q318"></a>

## Q318 · How do you swap variables in destructuring assignment

If you don't use destructuring assignment, swapping two values requires a temporary variable. Whereas using a destructuring feature, two variable values can be swapped in one destructuring expression. Let's swap two number variables in array destructuring assignment,

```javascript
var x = 10,
  y = 20;

[x, y] = [y, x];
console.log(x); // 20
console.log(y); // 10
```

[Back to contents](#contents)

<a id="q326"></a>

## Q326 · What is the output of below spread operator array

```javascript
[..."John Resig"];
```

The output of the array is ['J', 'o', 'h', 'n', ' ', 'R', 'e', 's', 'i', 'g']

**Explanation:** The string is an iterable type and the spread operator within an array maps every character of an iterable to one element. Hence, each character of a string becomes an element within an Array.

[Back to contents](#contents)

<a id="q366"></a>

## Q366 · What is destructuring aliases

Sometimes you would like to have a destructured variable with a different name than the property name. In that case, you'll use a `: newName` to specify a name for the variable. This process is called destructuring aliases.

```javascript
const obj = { x: 1 };
// Grabs obj.x as { otherName }
const { x: otherName } = obj;
```

[Back to contents](#contents)

<a id="q419"></a>

## Q419 · What are the differences between spread operator and rest parameter

Rest parameter collects all remaining elements into an array. Whereas Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. i.e, Rest parameter is opposite to the spread operator.

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
