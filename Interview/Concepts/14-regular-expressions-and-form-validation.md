# Regular expressions and form validation

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q090 · How do you submit a form using JavaScript](#q090)
- [Q123 · How do you validate an email in javascript](#q123)
- [Q156 · What is a Regular Expression](#q156)
- [Q157 · What are the string methods that accept Regular expression](#q157)
- [Q158 · What are modifiers in regular expression](#q158)
- [Q159 · What are regular expression patterns](#q159)
- [Q160 · What is a RegExp object](#q160)
- [Q161 · How do you search a string for a pattern](#q161)
- [Q162 · What is the purpose of exec method](#q162)
- [Q274 · How do you perform form validation using javascript](#q274)
- [Q275 · How do you perform form validation without javascript](#q275)
- [Q276 · What are the DOM methods available for constraint validation](#q276)
- [Q277 · What are the available constraint validation DOM properties](#q277)
- [Q278 · What are the validity properties](#q278)
- [Q279 · Give an example usage of the rangeOverflow property](#q279)
- [Q335 · How do you get the status of a checkbox](#q335)
- [Q349 · How do you return all matching strings against a regular expression](#q349)

<a id="q090"></a>

## Q090 · How do you submit a form using JavaScript

You can submit a form using `document.forms[0].submit()`. All the form input's information is submitted using onsubmit event handler

```javascript
function submit() {
  document.forms[0].submit();
}
```

[Back to contents](#contents)

<a id="q123"></a>

## Q123 · How do you validate an email in javascript

You can validate an email in javascript using regular expressions. It is recommended to do validations on the server side instead of the client side. Because the javascript can be disabled on the client side.

```javascript
function validateEmail(email) {
  var re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}
```



The above regular expression accepts unicode characters.

[Back to contents](#contents)

<a id="q156"></a>

## Q156 · What is a Regular Expression

A regular expression is a sequence of characters that forms a search pattern. You can use this search pattern for searching data in a text. These can be used to perform all types of text search and text replace operations. Let's see the syntax format now,

```javascript
/pattern/modifiers;
```

For example, the regular expression or search pattern with case-insensitive username would be,

```javascript
/John/i;
```

[Back to contents](#contents)

<a id="q157"></a>

## Q157 · What are the string methods that accept Regular expression

There are six string methods: `search()`, `replace()`, `replaceAll()`, `match()`, `matchAll()`, and `split()`.

The `search()` method uses an expression to search for a match, and returns the position of the match.

```javascript
var msg = "Hello John";
var n = msg.search(/John/i); // 6
```

The `replace()` and `replaceAll()` methods are used to return a modified string where the pattern is replaced.

```javascript
var msg = "ball bat";
var n1 = msg.replace(/b/i, "c"); // call bat
var n2 = msg.replaceAll(/b/i, "c"); // call cat
```

The `match()` and `matchAll()` methods are used to return the matches when matching a string against a regular expression.

```javascript
var msg = "Hello John";
var n1 = msg.match(/[A-Z]/g); // ["H", "J"]
var n2 = msg.matchAll(/[A-Z]/g); // this returns an iterator
```

The `split()` method is used to split a string into an array of substrings, and returns the new array.

```javascript
var msg = "Hello John";
var n = msg.split(/\s/); // ["Hello", "John"]
```

[Back to contents](#contents)

<a id="q158"></a>

## Q158 · What are modifiers in regular expression

Modifiers can be used to perform case-insensitive and global searches. Let's list some of the modifiers,

| Modifier | Description                                             |
| -------- | ------------------------------------------------------- |
| i        | Perform case-insensitive matching                       |
| g        | Perform a global match rather than stops at first match |
| m        | Perform multiline matching                              |

Let's take an example of global modifier,

```javascript
var text = "Learn JS one by one";
var pattern = /one/g;
var result = text.match(pattern); // one,one
```

[Back to contents](#contents)

<a id="q159"></a>

## Q159 · What are regular expression patterns

Regular Expressions provide a group of patterns in order to match characters. Basically they are categorized into 3 types,

1. **Brackets:** These are used to find a range of characters.
   For example, below are some use cases,
   1. [abc]: Used to find any of the characters between the brackets(a,b,c)
   2. [0-9]: Used to find any of the digits between the brackets
   3. (a|b): Used to find any of the alternatives separated with |
2. **Metacharacters:** These are characters with a special meaning.
   For example, below are some use cases,
   1. \\d: Used to find a digit
   2. \\s: Used to find a whitespace character
   3. \\b: Used to find a match at the beginning or ending of a word
3. **Quantifiers:** These are useful to define quantities.
   For example, below are some use cases,
   1. n+: Used to find matches for any string that contains at least one n
   2. n\*: Used to find matches for any string that contains zero or more occurrences of n
   3. n?: Used to find matches for any string that contains zero or one occurrences of n

[Back to contents](#contents)

<a id="q160"></a>

## Q160 · What is a RegExp object

RegExp object is a regular expression object with predefined properties and methods. Let's see the simple usage of RegExp object,

```javascript
var regexp = new RegExp("\\w+");
console.log(regexp);
// expected output: /\w+/
```

[Back to contents](#contents)

<a id="q161"></a>

## Q161 · How do you search a string for a pattern

You can use the `test()` method of regular expression in order to search a string for a pattern, and return true or false depending on the result.

```javascript
var pattern = /you/;
console.log(pattern.test("How are you?")); //true
```

[Back to contents](#contents)

<a id="q162"></a>

## Q162 · What is the purpose of exec method

The purpose of exec method is similar to test method but it executes a search for a match in a specified string and returns a result array, or null instead of returning true/false.

```javascript
var pattern = /you/;
console.log(pattern.exec("How are you?")); //["you", index: 8, input: "How are you?", groups: undefined]
```

[Back to contents](#contents)

<a id="q274"></a>

## Q274 · How do you perform form validation using javascript

JavaScript can be used to perform HTML form validation. For example, if the form field is empty, the function needs to notify, and return false, to prevent the form being submitted.
Let's perform user login in an html form,

```html
<form name="myForm" onsubmit="return validateForm()" method="post">
  User name:
  <input type="text" name="uname" />
  <input type="submit" value="Submit" />
</form>
```

And the validation on user login is below,

```javascript
function validateForm() {
  var x = document.forms["myForm"]["uname"].value;
  if (x == "") {
    alert("The username shouldn't be empty");
    return false;
  }
}
```

[Back to contents](#contents)

<a id="q275"></a>

## Q275 · How do you perform form validation without javascript

You can perform HTML form validation automatically without using javascript. The validation enabled by applying the `required` attribute to prevent form submission when the input is empty.

```html
<form method="post">
  <input type="text" name="uname" required />
  <input type="submit" value="Submit" />
</form>
```

**Note:** Automatic form validation does not work in Internet Explorer 9 or earlier.

[Back to contents](#contents)

<a id="q276"></a>

## Q276 · What are the DOM methods available for constraint validation

The below DOM methods are available for constraint validation on an invalid input,

1. `checkValidity()`: It returns true if an input element contains valid data.
2. `setCustomValidity()`: It is used to set the `validationMessage` property of an input element.
   Let's take an user login form with DOM validations

```javascript
function myFunction() {
  var userName = document.getElementById("uname");
  if (!userName.checkValidity()) {
    document.getElementById("message").innerHTML =
      userName.validationMessage;
  } else {
    document.getElementById("message").innerHTML =
      "Entered a valid username";
  }
}
```

[Back to contents](#contents)

<a id="q277"></a>

## Q277 · What are the available constraint validation DOM properties

Below are the list of some of the constraint validation DOM properties available,

1. `validity`: It provides a list of boolean properties related to the validity of an input element.
2. `validationMessage`: It displays the message when the validity is false.
3. `willValidate`: It indicates if an input element will be validated or not.

[Back to contents](#contents)

<a id="q278"></a>

## Q278 · What are the validity properties

The validity property of an input element provides a set of properties related to the validity of data.

1. `customError`: It returns true, if a custom validity message is set.
2. `patternMismatch`: It returns true, if an element's value does not match its pattern attribute.
3. `rangeOverflow`: It returns true, if an element's value is greater than its max attribute.
4. `rangeUnderflow`: It returns true, if an element's value is less than its min attribute.
5. `stepMismatch`: It returns true, if an element's value is invalid according to step attribute.
6. `tooLong`: It returns true, if an element's value exceeds its maxLength attribute.
7. `typeMismatch`: It returns true, if an element's value is invalid according to type attribute.
8. `valueMissing`: It returns true, if an element with a required attribute has no value.
9. `valid`: It returns true, if an element's value is valid.

[Back to contents](#contents)

<a id="q279"></a>

## Q279 · Give an example usage of the rangeOverflow property

If an element's value is greater than its max attribute then the `rangeOverflow` property is true. For example, the below form submission throws an error if the value is more than 100,

```html
<input id="age" type="number" max="100" />
<button onclick="myOverflowFunction()">OK</button>
```

```javascript
function myOverflowFunction() {
  if (document.getElementById("age").validity.rangeOverflow) {
    alert("The mentioned age is not allowed");
  }
}
```

[Back to contents](#contents)

<a id="q335"></a>

## Q335 · How do you get the status of a checkbox

You can apply the `checked` property on the selected checkbox in the DOM. If the value is `true` it means the checkbox is checked, otherwise it is unchecked. For example, the below HTML checkbox element can be access using javascript as below:

```html
<input type="checkbox" id="checkboxname" value="Agree" />
Agree the conditions
<br />
```

```javascript
console.log(document.getElementById(‘checkboxname’).checked); // true or false
```

[Back to contents](#contents)

<a id="q349"></a>

## Q349 · How do you return all matching strings against a regular expression

The `matchAll()` method can be used to return an iterator of all results matching a string against a regular expression. For example, the below example returns an array of matching string results against a regular expression,

```javascript
let regexp = /Hello(\d?)/g;
let greeting = "Hello1Hello2Hello3";

let greetingList = [...greeting.matchAll(regexp)];

console.log(greetingList[0][0]); //Hello1
console.log(greetingList[1][0]); //Hello2
console.log(greetingList[2][0]); //Hello3
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
