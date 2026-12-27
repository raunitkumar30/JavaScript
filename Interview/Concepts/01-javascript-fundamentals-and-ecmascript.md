# JavaScript fundamentals and ECMAScript

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q093 · What is the difference between native, host and user objects](#q093)
- [Q099 · Is JavaScript a compiled or interpreted language](#q099)
- [Q100 · Is JavaScript a case-sensitive language](#q100)
- [Q101 · Is there any relation between Java and JavaScript](#q101)
- [Q103 · Who created javascript](#q103)
- [Q112 · What is ECMAScript](#q112)
- [Q167 · Can I use reserved words as identifiers](#q167)
- [Q280 · Are enums available in javascript](#q280)
- [Q281 · What is an enum](#q281)
- [Q291 · What is the difference between java and javascript](#q291)
- [Q300 · Why do we call javascript as dynamic language](#q300)
- [Q306 · List down some of the features of ES6](#q306)
- [Q307 · What is ES6](#q307)
- [Q332 · What paradigm is Javascript](#q332)
- [Q333 · What is the difference between internal and external javascript](#q333)
- [Q334 · Is JavaScript faster than server side script](#q334)

<a id="q093"></a>

## Q093 · What is the difference between native, host and user objects

`Native objects` are objects that are part of the JavaScript language defined by the ECMAScript specification. For example, String, Math, RegExp, Object, Function etc core objects defined in the ECMAScript spec.
`Host objects` are objects provided by the browser or runtime environment (Node).

For example, window, XmlHttpRequest, DOM nodes etc are considered as host objects.
`User objects` are objects defined in the javascript code. For example, User objects created for profile information.

[Back to contents](#contents)

<a id="q099"></a>

## Q099 · Is JavaScript a compiled or interpreted language

JavaScript is an interpreted language, not a compiled language. An interpreter in the browser reads over the JavaScript code, interprets each line, and runs it. Nowadays modern browsers use a technology known as Just-In-Time (JIT) compilation, which compiles JavaScript to executable bytecode just as it is about to run.

[Back to contents](#contents)

<a id="q100"></a>

## Q100 · Is JavaScript a case-sensitive language

Yes, JavaScript is a case sensitive language. The language keywords, variables, function & object names, and any other identifiers must always be typed with a consistent capitalization of letters.

[Back to contents](#contents)

<a id="q101"></a>

## Q101 · Is there any relation between Java and JavaScript

No, they are entirely two different programming languages and have nothing to do with each other. But both of them are Object Oriented Programming languages and like many other languages, they follow similar syntax for basic features(if, else, for, switch, break, continue etc).

[Back to contents](#contents)

<a id="q103"></a>

## Q103 · Who created javascript

JavaScript was created by Brendan Eich in 1995 during his time at Netscape Communications. Initially it was developed under the name `Mocha`, but later the language was officially called `LiveScript` when it first shipped in beta releases of Netscape.

[Back to contents](#contents)

<a id="q112"></a>

## Q112 · What is ECMAScript

ECMAScript is the scripting language that forms the basis of JavaScript. ECMAScript standardized by the ECMA International standards organization in the ECMA-262 and ECMA-402 specifications. The first edition of ECMAScript was released in 1997.

[Back to contents](#contents)

<a id="q167"></a>

## Q167 · Can I use reserved words as identifiers

No, you cannot use the reserved words as variables, labels, object or function names. Let's see one simple example,

```javascript
var else = "hello"; // Uncaught SyntaxError: Unexpected token else
```

[Back to contents](#contents)

<a id="q280"></a>

## Q280 · Are enums available in javascript

No, javascript does not natively support enums. But there are different kinds of solutions to simulate them even though they may not provide exact equivalents. For example, you can use freeze or seal on object,

```javascript
var DaysEnum = Object.freeze({"monday":1, "tuesday":2, "wednesday":3, ...})
```

[Back to contents](#contents)

<a id="q281"></a>

## Q281 · What is an enum

An enum is a type restricting variables to one value from a predefined set of constants. JavaScript has no enums but typescript provides built-in enum support.

```javascript
enum Color {
 RED, GREEN, BLUE
}
```

[Back to contents](#contents)

<a id="q291"></a>

## Q291 · What is the difference between java and javascript

Both are totally unrelated programming languages and no relation between them. Java is statically typed, compiled, runs on its own VM. Whereas JavaScript is dynamically typed, interpreted, and runs in a browser and nodejs environments. Let's see the major differences in a tabular format,
| Feature | Java | JavaScript |
|---- | ---- | -----
| Typed | It's a strongly typed language | It's a dynamic typed language |
| Paradigm | Object oriented programming | Prototype based programming |
| Scoping | Block scoped | Function-scoped, block scoped since ES6 |
| Concurrency | Thread based | event based |

[Back to contents](#contents)

<a id="q300"></a>

## Q300 · Why do we call javascript as dynamic language

JavaScript is a loosely typed or a dynamic language because variables in JavaScript are not directly associated with any particular value type, and any variable can be assigned/reassigned with values of all types.

```javascript
let age = 50; // age is a number now
age = "old"; // age is a string now
age = true; // age is a boolean
```

[Back to contents](#contents)

<a id="q306"></a>

## Q306 · List down some of the features of ES6

Below are the list of some new features of ES6,

1. Support for constants or immutable variables
2. Block-scope support for variables, constants and functions
3. Arrow functions
4. Default parameters
5. Rest and Spread Parameters
6. Template Literals
7. Multi-line Strings
8. Destructuring Assignment
9. Enhanced Object Literals
10. Promises
11. Classes
12. Modules

[Back to contents](#contents)

<a id="q307"></a>

## Q307 · What is ES6

ES6 is the sixth edition of the javascript language and it was released in June 2015. It was initially known as ECMAScript 6 (ES6) and later renamed to ECMAScript 2015. Almost all the modern browsers support ES6 but for the old browsers there are many transpilers, like Babel.js etc.

[Back to contents](#contents)

<a id="q332"></a>

## Q332 · What paradigm is Javascript

JavaScript is a multi-paradigm language, supporting imperative/procedural programming, Object-Oriented Programming and functional programming. JavaScript supports Object-Oriented Programming with prototypical inheritance.

[Back to contents](#contents)

<a id="q333"></a>

## Q333 · What is the difference between internal and external javascript

**Internal JavaScript:** It is the source code within the script tag.
**External JavaScript:** The source code is stored in an external file(stored with .js extension) and referred with in the tag.

[Back to contents](#contents)

<a id="q334"></a>

## Q334 · Is JavaScript faster than server side script

Yes, JavaScript is faster than server side scripts. Because JavaScript is a client-side script it does not require any web server’s help for its computation or calculation. So JavaScript is always faster than any server-side script like ASP, PHP, etc.

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
