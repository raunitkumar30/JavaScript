# Strings and template literals

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q122 · How do you check whether a string contains a substring](#q122)
- [Q131 · How do you make first letter of the string in an uppercase](#q131)
- [Q135 · How do you check if a string starts with another string](#q135)
- [Q136 · How do you trim a string in javascript](#q136)
- [Q140 · How do you define multiline strings](#q140)
- [Q184 · How to convert a string to title case with javascript](#q184)
- [Q311 · What are template literals](#q311)
- [Q312 · How do you write multi-line strings in template literals](#q312)
- [Q313 · What are nesting templates](#q313)
- [Q314 · What are tagged templates](#q314)
- [Q315 · What are raw strings](#q315)
- [Q337 · How do you convert character to ASCII code](#q337)
- [Q348 · How do you create specific number of copies of a string](#q348)
- [Q350 · How do you trim a string at the beginning or ending](#q350)
- [Q358 · How to remove all line breaks from a string](#q358)
- [Q471 · What is the difference between substring and substr methods?](#q471)
- [Q494 · What are tagged template literals and their practical uses?](#q494)

<a id="q122"></a>

## Q122 · How do you check whether a string contains a substring

There are 3 possible ways to check whether a string contains a substring or not,

1. **Using includes:** ES6 provided `String.prototype.includes` method to test a string contains a substring

```javascript
var mainString = "hello",
  subString = "hell";
mainString.includes(subString);
```

2. **Using indexOf:** In an ES5 or older environment, you can use `String.prototype.indexOf` which returns the index of a substring. If the index value is not equal to -1 then it means the substring exists in the main string.

```javascript
var mainString = "hello",
  subString = "hell";
mainString.indexOf(subString) !== -1;
```

3. **Using RegEx:** The advanced solution is using Regular expression's test method(`RegExp.test`), which allows for testing for against regular expressions

```javascript
var mainString = "hello",
  regex = /hell/;
regex.test(mainString);
```

[Back to contents](#contents)

<a id="q131"></a>

## Q131 · How do you make first letter of the string in an uppercase

You can create a function which uses a chain of string methods such as charAt, toUpperCase and slice methods to generate a string with the first letter in uppercase.

```javascript
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
```

[Back to contents](#contents)

<a id="q135"></a>

## Q135 · How do you check if a string starts with another string

You can use ECMAScript 6's `String.prototype.startsWith()` method to check if a string starts with another string or not. But it is not yet supported in all browsers. Let's see an example to see this usage,

```javascript
"Good morning".startsWith("Good"); // true
"Good morning".startsWith("morning"); // false
```

[Back to contents](#contents)

<a id="q136"></a>

## Q136 · How do you trim a string in javascript

JavaScript provided a trim method on string types to trim any whitespaces present at the beginning or ending of the string.

```javascript
"  Hello World   ".trim(); //Hello World
```

If your browser(<IE9) doesn't support this method then you can use below polyfill.

```javascript
if (!String.prototype.trim) {
  (function () {
    // Make sure we trim BOM and NBSP
    var rtrim = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
    String.prototype.trim = function () {
      return this.replace(rtrim, "");
    };
  })();
}
```

[Back to contents](#contents)

<a id="q140"></a>

## Q140 · How do you define multiline strings

You can define multiline string literals using the '\n' character followed by line terminator('\').

```javascript
var str = "This is a \n very lengthy \n sentence!";
console.log(str);
```

But if you have a space after the '\n' character, there will be indentation inconsistencies.

[Back to contents](#contents)

<a id="q184"></a>

## Q184 · How to convert a string to title case with javascript

Title case means that the first letter of each word is capitalized. You can convert a string to title case using the below function,

```javascript
function toTitleCase(str) {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase();
  });
}
toTitleCase("good morning john"); // Good Morning John
```

[Back to contents](#contents)

<a id="q311"></a>

## Q311 · What are template literals

Template literals or template strings are string literals allowing embedded expressions. These are enclosed by the back-tick (`) character instead of double or single quotes.
In ES6, this feature enables using dynamic expressions as below,

```javascript
var greeting = `Welcome to JS World, Mr. ${firstName} ${lastName}.`;
```

In ES5, you need break string like below,

```javascript
var greeting = 'Welcome to JS World, Mr. ' + firstName + ' ' + lastName.`
```

**Note:** You can use multi-line strings and string interpolation features with template literals.

[Back to contents](#contents)

<a id="q312"></a>

## Q312 · How do you write multi-line strings in template literals

In ES5, you would have to use newline escape characters('\\n') and concatenation symbols(+) in order to get multi-line strings.

```javascript
console.log("This is string sentence 1\n" + "This is string sentence 2");
```

Whereas in ES6, You don't need to mention any newline sequence character,

```javascript
console.log(`This is string sentence
'This is string sentence 2`);
```

[Back to contents](#contents)

<a id="q313"></a>

## Q313 · What are nesting templates

The nesting template is a feature supported within template literals syntax to allow inner backticks inside a placeholder ${ } within the template. For example, the below nesting template is used to display the icons based on user permissions whereas outer template checks for platform type,

```javascript
const iconStyles = `icon ${
  isMobilePlatform()
    ? ""
    : `icon-${user.isAuthorized ? "submit" : "disabled"}`
}`;
```

You can write the above use case without nesting template features as well. However, the nesting template feature is more compact and readable.

```javascript
//Without nesting templates
const iconStyles = `icon ${
  isMobilePlatform()
    ? ""
    : user.isAuthorized
    ? "icon-submit"
    : "icon-disabled"
}`;
```

[Back to contents](#contents)

<a id="q314"></a>

## Q314 · What are tagged templates

Tagged templates are the advanced form of templates in which tags allow you to parse template literals with a function. The tag function accepts the first parameter as an array of strings and remaining parameters as expressions. This function can also return manipulated strings based on parameters. Let's see the usage of this tagged template behavior of an IT professional skill set in an organization,

```javascript
var user1 = "John";
var skill1 = "JavaScript";
var experience1 = 15;

var user2 = "Kane";
var skill2 = "JavaScript";
var experience2 = 5;

function myInfoTag(strings, userExp, experienceExp, skillExp) {
  var str0 = strings[0]; // "Mr/Ms. "
  var str1 = strings[1]; // " is a/an "
  var str2 = strings[2]; // "in"

  var expertiseStr;
  if (experienceExp > 10) {
    expertiseStr = "expert developer";
  } else if (skillExp > 5 && skillExp <= 10) {
    expertiseStr = "senior developer";
  } else {
    expertiseStr = "junior developer";
  }

  return `${str0}${userExp}${str1}${expertiseStr}${str2}${skillExp}`;
}

var output1 = myInfoTag`Mr/Ms. ${user1} is a/an ${experience1} in ${skill1}`;
var output2 = myInfoTag`Mr/Ms. ${user2} is a/an ${experience2} in ${skill2}`;

console.log(output1); // Mr/Ms. John is a/an expert developer in JavaScript
console.log(output2); // Mr/Ms. Kane is a/an junior developer in JavaScript
```

[Back to contents](#contents)

<a id="q315"></a>

## Q315 · What are raw strings

ES6 provides a raw strings feature using the `String.raw()` method which is used to get the raw string form of template strings. This feature allows you to access the raw strings as they were entered, without processing escape sequences. For example, the usage would be as below,

```javascript
var calculationString = String.raw`The sum of numbers is \n${
  1 + 2 + 3 + 4
}!`;
console.log(calculationString); // The sum of numbers is \n10!
```

If you don't use raw strings, the newline character sequence will be processed by displaying the output in multiple lines

```javascript
var calculationString = `The sum of numbers is \n${1 + 2 + 3 + 4}!`;
console.log(calculationString);
// The sum of numbers is
// 10!
```

Also, the raw property is available on the first argument to the tag function

```javascript
function tag(strings) {
  console.log(strings.raw[0]);
}
```

[Back to contents](#contents)

<a id="q337"></a>

## Q337 · How do you convert character to ASCII code

You can use the `String.prototype.charCodeAt()` method to convert string characters to ASCII numbers. For example, let's find ASCII code for the first letter of 'ABC' string,

```javascript
"ABC".charCodeAt(0); // returns 65
```

Whereas `String.fromCharCode()` method converts numbers to equal ASCII characters.

```javascript
String.fromCharCode(65, 66, 67); // returns 'ABC'
```

[Back to contents](#contents)

<a id="q348"></a>

## Q348 · How do you create specific number of copies of a string

The `repeat()` method is used to construct and return a new string which contains the specified number of copies of the string on which it was called, concatenated together. Remember that this method has been added to the ECMAScript 2015 specification.
Let's take an example of Hello string to repeat it 4 times,

```javascript
"Hello".repeat(4); // 'HelloHelloHelloHello'
```

[Back to contents](#contents)

<a id="q350"></a>

## Q350 · How do you trim a string at the beginning or ending

The `trim` method of string prototype is used to trim on both sides of a string. But if you want to trim especially at the beginning or ending of the string then you can use `trimStart/trimLeft` and `trimEnd/trimRight` methods. Let's see an example of these methods on a greeting message,

```javascript
var greeting = "   Hello, Goodmorning!   ";

console.log(greeting); // "   Hello, Goodmorning!   "
console.log(greeting.trimStart()); // "Hello, Goodmorning!   "
console.log(greeting.trimLeft()); // "Hello, Goodmorning!   "

console.log(greeting.trimEnd()); // "   Hello, Goodmorning!"
console.log(greeting.trimRight()); // "   Hello, Goodmorning!"
```

[Back to contents](#contents)

<a id="q358"></a>

## Q358 · How to remove all line breaks from a string

The easiest approach is using regular expressions to detect and replace newlines in the string. In this case, we use replace function along with string to replace with, which in our case is an empty string.

```javascript
function remove_linebreaks( var message ) {
    return message.replace( /[\r\n]+/gm, "" );
}
```

In the above expression, g and m are for global and multiline flags.

[Back to contents](#contents)

<a id="q471"></a>

## Q471 · What is the difference between substring and substr methods?

Both `substring` and `substr` are used to extract parts of a string, but there are subtle differences between the substring() and substr() methods in terms of **syntax** and **behavior**.

1. `substring(start, end)`
    - **Parameters:**
        - `start`: The index to start extracting (inclusive).
        - `end`: The index to stop extracting (exclusive).
    - **Behavior:**
        - If `start > end`, it **swaps the arguments**.
        - Negative values are treated as `0`.

    ```javascript
     let str = "Hello World";
     console.log(str.substring(0, 5));   // "Hello"
     console.log(str.substring(5, 0));   // "Hello" (swapped)
     console.log(str.substring(-3, 4));  // "Hell" (negative = 0)
    ```
2. `substr(start, length)` _(Deprecated)_

    - **Parameters:**
      - `start`: The index to start extracting.
      - `length`: The number of characters to extract.
    - **Behavior:**
      - If `start` is negative, it counts from the **end** of the string.
      - If `length` is omitted, it extracts to the end of the string.

    ```javascript
    let str = "Hello World"; console.log(str.substr(0, 5)); // "Hello"
    console.log(str.substr(-5, 3)); // "Wor" (starts from 'W')`
    ```
    **Note:** substr() is considered a legacy feature in ECMAScript, so it is best to avoid using it if possible.

[Back to contents](#contents)

<a id="q494"></a>

## Q494 · What are tagged template literals and their practical uses?

Tagged template literals allow you to parse template literals with a function, giving you full control over the interpolation process.

```javascript
function tag(strings, ...values) {
  console.log(strings); // Array of string literals
  console.log(values);  // Array of interpolated values
  return 'processed';
}

const name = 'John';
const age = 30;
const result = tag`Hello ${name}, you are ${age} years old`;
// strings: ['Hello ', ', you are ', ' years old']
// values: ['John', 30]
```

**Practical use cases:**

1. **HTML escaping for security:**
   ```javascript
   function html(strings, ...values) {
     return strings.reduce((result, str, i) => {
       const value = values[i - 1];
       const escaped = String(value)
         .replace(/&/g, '&amp;')
         .replace(/</g, '&lt;')
         .replace(/>/g, '&gt;');
       return result + escaped + str;
     });
   }

   const userInput = '<script>alert("XSS")</script>';
   const safe = html`<div>${userInput}</div>`;
   ```

2. **Internationalization (i18n):**
   ```javascript
   function i18n(strings, ...values) {
     // Look up translation for the template
     return translate(strings, values);
   }

   const greeting = i18n`Hello ${userName}!`;
   ```

3. **SQL query building:**
   ```javascript
   function sql(strings, ...values) {
     // Safely escape values to prevent SQL injection
     return {
       text: strings.reduce((query, str, i) =>
         query + str + (i < values.length ? `$${i + 1}` : ''),
       ''),
       values: values
     };
   }

   const query = sql`SELECT * FROM users WHERE id = ${userId}`;
   ```

4. **Styled-components (CSS-in-JS):**
   ```javascript
   const Button = styled.button`
     background: ${props => props.primary ? 'blue' : 'white'};
     color: ${props => props.primary ? 'white' : 'blue'};
   `;
   ```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
