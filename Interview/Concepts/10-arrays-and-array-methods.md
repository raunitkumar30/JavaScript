# Arrays and array methods

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q005 · What is the purpose of the array slice method](#q005)
- [Q006 · What is the purpose of the array splice method](#q006)
- [Q007 · What is the difference between slice and splice](#q007)
- [Q244 · How do you sort elements in an array](#q244)
- [Q245 · What is the purpose of compareFunction while sorting arrays](#q245)
- [Q246 · How do you reverse an array](#q246)
- [Q247 · How do you find the min and max values in an array](#q247)
- [Q248 · How do you find the min and max values without Math functions](#q248)
- [Q287 · How do you check whether or not an array includes a particular value](#q287)
- [Q288 · How do you compare scalar arrays](#q288)
- [Q345 · What is the purpose of some method in arrays](#q345)
- [Q346 · How do you combine two or more arrays](#q346)
- [Q364 · How do you remove falsy values from an array](#q364)
- [Q365 · How do you get unique values of an array](#q365)
- [Q367 · How do you map the array values without using map method](#q367)
- [Q368 · How do you empty an array](#q368)
- [Q370 · What is the easiest way to convert an array to an object](#q370)
- [Q371 · How do you create an array with some data](#q371)
- [Q380 · How do you flattening multi dimensional arrays](#q380)
- [Q408 · What is the easiest way to resize an array](#q408)
- [Q431 · What is the difference between dense and sparse arrays?](#q431)
- [Q432 · What are the different ways to create sparse arrays?](#q432)
- [Q434 · How do you reverse an array without modifying original array?](#q434)
- [Q442 · How to verify if a variable is an array?](#q442)
- [Q460 · How do you create polyfills for map, filter and reduce methods?](#q460)
- [Q461 · What is the difference between map and forEach functions?](#q461)
- [Q474 · What are the array mutation methods?](#q474)
- [Q483 · What is the Array.prototype.at() method and why is it useful?](#q483)
- [Q488 · What is the difference between for loop and forEach](#q488)

<a id="q005"></a>

## Q005 · What is the purpose of the array slice method

The `slice()` method in JavaScript is used to extract a section of an array, returning a new array containing the selected elements. It does not modify the original array. The method takes two arguments:

- **start**: The index at which extraction begins (inclusive).
- **end** (optional): The index before which to end extraction (exclusive). If omitted, extraction continues to the end of the array.

You can also use negative indices, which count from the end of the array.

#### Examples:

```js
let arrayIntegers = [1, 2, 3, 4, 5];

let arrayIntegers1 = arrayIntegers.slice(0, 2);    // [1, 2]
let arrayIntegers2 = arrayIntegers.slice(2, 3);    // [3]
let arrayIntegers3 = arrayIntegers.slice(4);       // [5]
let arrayIntegers4 = arrayIntegers.slice(-3, -1);  // [3, 4]
```

**Note:**
The `slice()` method does **not** mutate (change) the original array; instead, it returns a new array containing the extracted elements.

[Back to contents](#contents)

<a id="q006"></a>

## Q006 · What is the purpose of the array splice method

The `splice()` method in JavaScript is used to add, remove, or replace elements within an array. Unlike `slice()`, which creates a shallow copy and does not alter the original array, `splice()` **modifies the original array in place** and returns an array containing the removed elements.

#### Syntax

```javascript
array.splice(start, deleteCount, item1, item2, ...)
```
- **start:** The index at which to start changing the array.
- **deleteCount:** (Optional) The number of elements to remove from the array. If omitted, all elements from the start index to the end of the array will be removed.
- **item1, item2, ...:** (Optional) Elements to add to the array, starting at the start position.

#### Examples

```javascript
let arrayIntegersOriginal1 = [1, 2, 3, 4, 5];
let arrayIntegersOriginal2 = [1, 2, 3, 4, 5];
let arrayIntegersOriginal3 = [1, 2, 3, 4, 5];

// Remove the first two elements
let arrayIntegers1 = arrayIntegersOriginal1.splice(0, 2);
// arrayIntegers1: [1, 2]
// arrayIntegersOriginal1 (after): [3, 4, 5]

// Remove all elements from index 3 onwards
let arrayIntegers2 = arrayIntegersOriginal2.splice(3);
// arrayIntegers2: [4, 5]
// arrayIntegersOriginal2 (after): [1, 2, 3]

// Remove 1 element at index 3, then insert "a", "b", "c" at that position
let arrayIntegers3 = arrayIntegersOriginal3.splice(3, 1, "a", "b", "c");
// arrayIntegers3: [4]
// arrayIntegersOriginal3 (after): [1, 2, 3, "a", "b", "c", 5]
```

**Note:**
- The `splice()` method **modifies the original array**.
- It returns an array containing the elements that were removed (if any).
- You can use it both to remove and insert elements in a single operation.

[Back to contents](#contents)

<a id="q007"></a>

## Q007 · What is the difference between slice and splice

Here are the key differences between `slice()` and `splice()` methods in JavaScript arrays:

| `slice()`                                         | `splice()`                                          |
| ------------------------------------------------- | --------------------------------------------------- |
| Does **not** modify the original array (immutable) | Modifies the original array (mutable)               |
| Returns a **shallow copy** (subset) of selected elements | Returns an array of the **removed** elements           |
| Used to **extract** elements from an array         | Used to **add**, **remove**, or **replace** elements in an array |
| Syntax: `array.slice(start, end)`                  | Syntax: `array.splice(start, deleteCount, ...items)`             |

**Summary:**
- Use `slice()` when you want to copy or extract elements without altering the original array.
- Use `splice()` when you need to add, remove, or replace elements and want to change the original array.

[Back to contents](#contents)

<a id="q244"></a>

## Q244 · How do you sort elements in an array

The `sort()` method is used to sort the elements of an array in place and returns the sorted array. The default sort order is ascending, based on the string Unicode order. The example usage would be as below,

```javascript
var months = ["Aug", "Sep", "Jan", "June"];
months.sort();
console.log(months); //  ["Aug", "Jan", "June", "Sep"]
```

**Beware:** `sort()` is changing the original array.

[Back to contents](#contents)

<a id="q245"></a>

## Q245 · What is the purpose of compareFunction while sorting arrays

The compareFunction is used to define the sort order. If omitted, the array elements are converted to strings, then sorted according to each character's Unicode code point value.

Let's take an example to see the usage of compareFunction,

```javascript
let numbers = [1, 2, 5, 3, 4];
numbers.sort((a, b) => b - a);
console.log(numbers); // [5, 4, 3, 2, 1]
```

[Back to contents](#contents)

<a id="q246"></a>

## Q246 · How do you reverse an array

You can use the `reverse()` method to reverse the elements in an array. This method is useful to sort an array in descending order. Let's see the usage of `reverse()` method in an example,

```javascript
let numbers = [1, 2, 5, 3, 4];
numbers.sort((a, b) => b - a);
numbers.reverse();
console.log(numbers); // [1, 2, 3, 4 ,5]
```

[Back to contents](#contents)

<a id="q247"></a>

## Q247 · How do you find the min and max values in an array

You can use `Math.min` and `Math.max` methods on array variables to find the minimum and maximum elements within an array. Let's create two functions to find the min and max value with in an array,

```javascript
var marks = [50, 20, 70, 60, 45, 30];
function findMin(arr) {
  return Math.min.apply(null, arr);
}
function findMax(arr) {
  return Math.max.apply(null, arr);
}

console.log(findMin(marks));
console.log(findMax(marks));
```

[Back to contents](#contents)

<a id="q248"></a>

## Q248 · How do you find the min and max values without Math functions

You can write functions which loop through an array comparing each value with the lowest value or highest value to find the min and max values. Let's create those functions to find min and max values,

```javascript
var marks = [50, 20, 70, 60, 45, 30];
function findMin(arr) {
  var length = arr.length;
  var min = Infinity;
  while (length--) {
    if (arr[length] < min) {
      min = arr[length];
    }
  }
  return min;
}

function findMax(arr) {
  var length = arr.length;
  var max = -Infinity;
  while (length--) {
    if (arr[length] > max) {
      max = arr[length];
    }
  }
  return max;
}

console.log(findMin(marks));
console.log(findMax(marks));
```

[Back to contents](#contents)

<a id="q287"></a>

## Q287 · How do you check whether or not an array includes a particular value

The `Array#includes()` method is used to determine whether an array includes a particular value among its entries by returning either true or false. Let's see an example to find an element(numeric and string) within an array.

```javascript
var numericArray = [1, 2, 3, 4];
console.log(numericArray.includes(3)); // true

var stringArray = ["green", "yellow", "blue"];
console.log(stringArray.includes("blue")); //true
```

[Back to contents](#contents)

<a id="q288"></a>

## Q288 · How do you compare scalar arrays

You can use length and every method of arrays to compare two scalars (compared directly using `===`) arrays. The combination of these expressions can give the expected result,

```javascript
const arrayFirst = [1, 2, 3, 4, 5];
const arraySecond = [1, 2, 3, 4, 5];
console.log(
  arrayFirst.length === arraySecond.length &&
    arrayFirst.every((value, index) => value === arraySecond[index])
); // true
```

If you would like to compare arrays irrespective of order then you should sort them before,

```javascript
const arrayFirst = [2, 3, 1, 4, 5];
const arraySecond = [1, 2, 3, 4, 5];
console.log(
  arrayFirst.length === arraySecond.length &&
    arrayFirst
      .sort()
      .every((value, index) => value === arraySecond[index])
); //true
```

[Back to contents](#contents)

<a id="q345"></a>

## Q345 · What is the purpose of some method in arrays

The some() method is used to test whether at least one element in the array passes the test implemented by the provided function. The method returns a boolean value. Let's take an example to test for any odd elements,

```javascript
var array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

var odd = (element) => element % 2 !== 0;

console.log(array.some(odd)); // true (the odd element exists)
```

[Back to contents](#contents)

<a id="q346"></a>

## Q346 · How do you combine two or more arrays

The concat() method is used to join two or more arrays by returning a new array containing all the elements. The syntax would be as below,

```javascript
array1.concat(array2, array3, ..., arrayX)
```

Let's take an example of array's concatenation with veggies and fruits arrays,

```javascript
var veggies = ["Tomato", "Carrot", "Cabbage"];
var fruits = ["Apple", "Orange", "Pears"];
var veggiesAndFruits = veggies.concat(fruits);
console.log(veggiesAndFruits); // Tomato, Carrot, Cabbage, Apple, Orange, Pears
```

[Back to contents](#contents)

<a id="q364"></a>

## Q364 · How do you remove falsy values from an array

You can apply the filter method on the array by passing Boolean as a parameter. This way it removes all falsy values(0, undefined, null, false and "") from the array.

```javascript
const myArray = [false, null, 1, 5, undefined];
myArray.filter(Boolean); // [1, 5] // is same as myArray.filter(x => x);
```

[Back to contents](#contents)

<a id="q365"></a>

## Q365 · How do you get unique values of an array

You can get unique values of an array with the combination of `Set` and rest expression/spread(...) syntax.

```javascript
console.log([...new Set([1, 2, 4, 4, 3])]); // [1, 2, 4, 3]
```

[Back to contents](#contents)

<a id="q367"></a>

## Q367 · How do you map the array values without using map method

You can map the array values without using the `map` method by just using the `from` method of Array. Let's map city names from Countries array,

```javascript
const countries = [
  { name: "India", capital: "Delhi" },
  { name: "US", capital: "Washington" },
  { name: "Russia", capital: "Moscow" },
  { name: "Singapore", capital: "Singapore" },
  { name: "China", capital: "Beijing" },
  { name: "France", capital: "Paris" },
];

const cityNames = Array.from(countries, ({ capital }) => capital);
console.log(cityNames); // ['Delhi, 'Washington', 'Moscow', 'Singapore', 'Beijing', 'Paris']
```

[Back to contents](#contents)

<a id="q368"></a>

## Q368 · How do you empty an array

You can empty an array quickly by setting the array length to zero.

```javascript
let cities = ["Singapore", "Delhi", "London"];
cities.length = 0; // cities becomes []
```

[Back to contents](#contents)

<a id="q370"></a>

## Q370 · What is the easiest way to convert an array to an object

You can convert an array to an object with the same data using spread(...) operator.

```javascript
var fruits = ["banana", "apple", "orange", "watermelon"];
var fruitsObject = { ...fruits };
console.log(fruitsObject); // {0: "banana", 1: "apple", 2: "orange", 3: "watermelon"}
```

[Back to contents](#contents)

<a id="q371"></a>

## Q371 · How do you create an array with some data

You can create an array with some data or an array with the same values using `fill` method.

```javascript
var newArray = new Array(5).fill("0");
console.log(newArray); // ["0", "0", "0", "0", "0"]
```

[Back to contents](#contents)

<a id="q380"></a>

## Q380 · How do you flattening multi dimensional arrays

Flattening bi-dimensional arrays is trivial with Spread operator.

```javascript
const biDimensionalArr = [11, [22, 33], [44, 55], [66, 77], 88, 99];
const flattenArr = [].concat(...biDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
```

But you can make it work with multi-dimensional arrays by recursive calls,

```javascript
function flattenMultiArray(arr) {
  const flattened = [].concat(...arr);
  return flattened.some((item) => Array.isArray(item))
    ? flattenMultiArray(flattened)
    : flattened;
}
const multiDimensionalArr = [
  11,
  [22, 33],
  [44, [55, 66, [77, [88]], 99]],
];
const flatArr = flattenMultiArray(multiDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
```

Also you can use the `flat` method of Array.

```javascript
const arr = [1, [2, 3], 4, 5, [6, 7]];
const fllattenArr = arr.flat(); // [1, 2, 3, 4, 5, 6, 7]

// And for multiDimensional arrays
const multiDimensionalArr = [
  11,
  [22, 33],
  [44, [55, 66, [77, [88]], 99]],
];
const oneStepFlat = multiDimensionalArr.flat(1); // [11, 22, 33, 44, [55, 66, [77, [88]], 99]]
const towStep = multiDimensionalArr.flat(2); // [11, 22, 33, 44, 55, 66, [77, [88]], 99]
const fullyFlatArray = multiDimensionalArr.flat(Infinity); // [11, 22, 33, 44, 55, 66, 77, 88, 99]
```

[Back to contents](#contents)

<a id="q408"></a>

## Q408 · What is the easiest way to resize an array

The length property of an array is useful to resize or empty an array quickly. Let's apply length property on number array to resize the number of elements from 5 to 2,

```javascript
var array = [1, 2, 3, 4, 5];
console.log(array.length); // 5

array.length = 2;
console.log(array.length); // 2
console.log(array); // [1,2]
```

and the array can be emptied too

```javascript
var array = [1, 2, 3, 4, 5];
array.length = 0;
console.log(array.length); // 0
console.log(array); // []
```

[Back to contents](#contents)

<a id="q431"></a>

## Q431 · What is the difference between dense and sparse arrays?

An array contains items at each index starting from first(0) to last(array.length - 1) is called as Dense array. Whereas if at least one item is missing at any index, the array is called as sparse.

Let's see the below two kind of arrays,

```js
const avengers = ["Ironman", "Hulk", "CaptainAmerica"];
console.log(avengers[0]); // 'Ironman'
console.log(avengers[1]); // 'Hulk'
console.log(avengers[2]); // 'CaptainAmerica'
console.log(avengers.length); // 3

const justiceLeague = ["Superman", "Aquaman", , "Batman"];
console.log(justiceLeague[0]); // 'Superman'
console.log(justiceLeague[1]); // 'Aquaman'
console.log(justiceLeague[2]); // undefined
console.log(justiceLeague[3]); // 'Batman'
console.log(justiceLeague.length); // 4
```

[Back to contents](#contents)

<a id="q432"></a>

## Q432 · What are the different ways to create sparse arrays?

There are 4 different ways to create sparse arrays in JavaScript

1. **Array literal:** Omit a value when using the array literal
   ```js
   const justiceLeague = ["Superman", "Aquaman", , "Batman"];
   console.log(justiceLeague); // ['Superman', 'Aquaman', empty ,'Batman']
   ```
2. **Array() constructor:** Invoking Array(length) or new Array(length)
   ```js
   const array = Array(3);
   console.log(array); // [empty, empty ,empty]
   ```
3. **Delete operator:** Using delete array[index] operator on the array
   ```js
   const justiceLeague = ["Superman", "Aquaman", "Batman"];
   delete justiceLeague[1];
   console.log(justiceLeague); // ['Superman', empty, ,'Batman']
   ```
4. **Increase length property:** Increasing length property of an array
   ```js
   const justiceLeague = ["Superman", "Aquaman", "Batman"];
   justiceLeague.length = 5;
   console.log(justiceLeague); // ['Superman', 'Aquaman', 'Batman', empty, empty]
   ```

[Back to contents](#contents)

<a id="q434"></a>

## Q434 · How do you reverse an array without modifying original array?

The `reverse()` method reverses the order of the elements in an array but it mutates the original array. Let's take a simple example to demonistrate this case,

```javascript
const originalArray = [1, 2, 3, 4, 5];
const newArray = originalArray.reverse();

console.log(newArray); // [ 5, 4, 3, 2, 1]
console.log(originalArray); // [ 5, 4, 3, 2, 1]
```

There are few solutions that won't mutate the original array. Let's take a look.

1. **Using slice and reverse methods:**
   In this case, just invoke the `slice()` method on the array to create a shallow copy followed by `reverse()` method call on the copy.

   ```javascript
   const originalArray = [1, 2, 3, 4, 5];
   const newArray = originalArray.slice().reverse(); //Slice an array gives a new copy

   console.log(originalArray); // [1, 2, 3, 4, 5]
   console.log(newArray); // [ 5, 4, 3, 2, 1]
   ```

2. **Using spread and reverse methods:**
   In this case, let's use the spread syntax (...) to create a copy of the array followed by `reverse()` method call on the copy.

   ```javascript
   const originalArray = [1, 2, 3, 4, 5];
   const newArray = [...originalArray].reverse();

   console.log(originalArray); // [1, 2, 3, 4, 5]
   console.log(newArray); // [ 5, 4, 3, 2, 1]
   ```

3. **Using reduce and spread methods:**
   Here execute a reducer function on an array elements and append the accumulated array on right side using spread syntax

   ```javascript
   const originalArray = [1, 2, 3, 4, 5];
   const newArray = originalArray.reduce((accumulator, value) => {
     return [value, ...accumulator];
   }, []);

   console.log(originalArray); // [1, 2, 3, 4, 5]
   console.log(newArray); // [ 5, 4, 3, 2, 1]
   ```

4. **Using reduceRight and spread methods:**
   Here execute a right reducer function(i.e. opposite direction of reduce method) on an array elements and append the accumulated array on left side using spread syntax

   ```javascript
   const originalArray = [1, 2, 3, 4, 5];
   const newArray = originalArray.reduceRight((accumulator, value) => {
     return [...accumulator, value];
   }, []);

   console.log(originalArray); // [1, 2, 3, 4, 5]
   console.log(newArray); // [ 5, 4, 3, 2, 1]
   ```

5. **Using reduceRight and push methods:**
   Here execute a right reducer function(i.e. opposite direction of reduce method) on an array elements and push the iterated value to the accumulator

   ```javascript
   const originalArray = [1, 2, 3, 4, 5];
   const newArray = originalArray.reduceRight((accumulator, value) => {
     accumulator.push(value);
     return accumulator;
   }, []);

   console.log(originalArray); // [1, 2, 3, 4, 5]
   console.log(newArray); // [ 5, 4, 3, 2, 1]
   ```

[Back to contents](#contents)

<a id="q442"></a>

## Q442 · How to verify if a variable is an array?

It is possible to check if a variable is an array instance using 3 different ways,

1. Array.isArray() method:

   The `Array.isArray(value)` utility function is used to determine whether value is an array or not. This function returns a true boolean value if the variable is an array and a false value if it is not.

   ```javascript
   const numbers = [1, 2, 3];
   const user = { name: "John" };
   Array.isArray(numbers); // true
   Array.isArray(user); //false
   ```

2. instanceof operator:

   The instanceof operator is used to check the type of an array at run time. It returns true if the type of a variable is an Array other false for other type.

   ```javascript
   const numbers = [1, 2, 3];
   const user = { name: "John" };
   console.log(numbers instanceof Array); // true
   console.log(user instanceof Array); // false
   ```

3. Checking constructor type:

   The constructor property of the variable is used to determine whether the variable Array type or not.

   ```javascript
   const numbers = [1, 2, 3];
   const user = { name: "John" };
   console.log(numbers.constructor === Array); // true
   console.log(user.constructor === Array); // false
   ```

[Back to contents](#contents)

<a id="q460"></a>

## Q460 · How do you create polyfills for map, filter and reduce methods?

The polyfills for array methods such as map, filter and reduce methods can be created using array prototype.

1.  **map:**

    The built-in `Array.map` method syntax will be helpful to write polyfill. The map method takes the callback function as an argument and that callback function can have below three arguments passed into it.

    i. Current value
    ii. Index of current value(optional)
    iii. array(optional)

    The syntax would like below,

    ```js
    let newArray = arr.map(callback(currentValue[, index, arr) {
       // return new array after executing the code
    })
    ```

    Let's build our map polyfill based on the above syntax,

    ```js
    Array.prototype.myMap = function (cb) {
      let newArr = [];
      for (let i = 0; i < this.length; i++) {
        newArr.push(cb(this[i], i, this));
      }
      return newArr;
    };

    const nums = [1, 2, 3, 4, 5];
    const multiplyByTwo = nums.myMap((x) => x * 2);
    console.log(multiplyByTwo); // [2, 4, 6, 8, 10]
    ```

    In the above code, custom method name 'myMap' has been used to avoid conflicts with built-in method.

2.  **filter:**
    Similar to map method, `Array.filter` method takes callback function as an argument and the callback function can have three agurguments passed into it.

        i. Current value
        ii. Index of current value(optional)
        iii. array(optional)

    The syntax looks like below,

    ```js
    let newArray = arr.filter(callback(currentValue[, index, arr) {
      // return new array whose elements satisfy the callback conditions
    })
    ```

    Let's build our filter polyfill based on the above syntax,

    ```js
    Array.prototype.myFilter = function (cb) {
      let newArr = [];
      for (let i = 0; i < this.length; i++) {
        if (cb(this[i], i, this)) {
          newArr.push(this[i]);
        }
      }
      return newArr;
    };

    const nums = [1, 2, 3, 4, 5, 6];
    const evenNums = nums.myFilter((x) => x % 2);
    console.log(evenNums); // [2, 4, 6]
    ```

3.  **reduce:**

          The built-in `Array.reduce` method syntax will be helpful to write our own polyfill. The reduce method takes the callback function as first argument and the initial value as second argument.

          The callback function can have four arguments passed into it.
          i. Accumulator
          ii. Current value
          iii. Index of current value(optional)
          iv. array(optional)

        The syntax would like below,

        ```js
        arr.reduce(callback((acc, curr, i, arr) => {}), initValue);
        ```
        Let's build our reduce polyfill based on the above syntax,

        ```js
        Array.prototype.myReduce = function(cb, initialValue) {
            let accumulator = initialValue;
            for(let i=0; i< this.length; i++) {
                accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i];
            }
            return accumulator;
        }
          const nums = [1, 2, 3, 4, 5, 6];
          const sum = nums.myReduce((acc, curr, i, arr) => {
            return acc += curr
          }, 0);
          console.log(sum); // 21
        ```

[Back to contents](#contents)

<a id="q461"></a>

## Q461 · What is the difference between map and forEach functions?

Both map and forEach functions are used to iterate over an arrays but there are some differences in their functionality.

1. **Returning values:** The `map` method returns a new array with transformed elements whereas `forEach` method returns `undefined` even though both of them are doing the same job.

```javascript
  const arr = [1, 2, 3, 4, 5];
  arr.map(x => x * x); // [1, 4, 9, 16, 25]
  arr.forEach(x => x * x); //

  The `forEach()` method in JavaScript always returns undefined. This is because forEach() is used to iterate over arrays and perform side effects on each element, rather than returning a `new array or transforming the original array`
```

2. **Chaining methods:** The `map` method is chainable. i.e, It can be attached with `reduce`, `filter`, `sort` and other methods as well. Whereas `forEach` cannot be attached with any other methods because it returns `undefined` value.

```javascript
const arr = [1, 2, 3, 4, 5];
arr.map((x) => x * x).reduce((total, cur) => total + cur); // 55
arr.forEach((x) => x * x).reduce((total, cur) => total + cur); //Uncaught TypeError: Cannot read properties of undefine(reading 'reduce')
```

3. **Mutation:** The `map` method doesn't mutate the original array by returning new array. Whereas `forEach` method also doesn't mutate the original array but it's callback is allowed to mutate the original array.

**Note:** Both these methods existed since ES5 onwards.

[Back to contents](#contents)

<a id="q474"></a>

## Q474 · What are the array mutation methods?

JavaScript array methods can be categorized into two groups:
1. Mutating methods: These are the methods that directly modify the original array.
1. Non-mutating methods: These methods return a new array without altering the original one.

There are 9 methods in total that mutate the arrays,

1.  **push:** Adds one or more elements to the end of the array and returns the new length.
2.  **pop:** Removes the last element from the array and returns that element.
3.  **unshift:** Adds one or more elements to the beginning of the array and returns the new length..
4.  **shift:** Removes the first element from the array and returns that element.
5.  **splice:** Adds or removes elements from the array at a specific index position.
6.  **sort:** Sorts the elements of the array in-place based on a given sorting criteria.
7.  **reverse:** Reverses the order of elements in the given array.
8.  **fill:** Fills all elements of the array with a specific value.
9.  **copyWithIn:** Copies a sequence of elements within the array to a specified target index in the same array.

[Back to contents](#contents)

<a id="q483"></a>

## Q483 · What is the Array.prototype.at() method and why is it useful?

The `at()` method (introduced in ES2022) allows you to access array elements using both positive and negative indices. It provides a simpler and more intuitive way to access elements from the end of an array.

**Syntax:**

```javascript
array.at(index)
```

**Key Features:**

1. **Negative Indexing**: Negative indices count from the end of the array
2. **Cleaner Syntax**: More readable than traditional methods for accessing end elements
3. **Works on Strings**: Also available on String.prototype
4. **Returns undefined**: Returns `undefined` for out-of-bounds indices (like bracket notation)

**Examples:**

```javascript
const fruits = ['apple', 'banana', 'orange', 'mango', 'grape'];

// Positive indices (same as bracket notation)
console.log(fruits.at(0));  // 'apple'
console.log(fruits.at(2));  // 'orange'
console.log(fruits[2]);     // 'orange' (equivalent)

// Negative indices (the game changer!)
console.log(fruits.at(-1)); // 'grape' (last element)
console.log(fruits.at(-2)); // 'mango' (second to last)
console.log(fruits.at(-5)); // 'apple' (first element)

// Out of bounds
console.log(fruits.at(10));  // undefined
console.log(fruits.at(-10)); // undefined

// Comparison with traditional approaches:
const arr = [10, 20, 30, 40, 50];

// Getting last element
console.log(arr.at(-1));           // 50 ✅ Clean and simple
console.log(arr[arr.length - 1]);  // 50 ❌ Verbose
console.log(arr.slice(-1)[0]);     // 50 ❌ Creates new array

// Getting second to last
console.log(arr.at(-2));           // 40 ✅ Clean
console.log(arr[arr.length - 2]);  // 40 ❌ Verbose

// Dynamic index from the end
const n = 3;
console.log(arr.at(-n));           // 30 ✅ Clean
console.log(arr[arr.length - n]);  // 30 ❌ Verbose
```

**Works with Strings:**

```javascript
const text = 'Hello, World!';

console.log(text.at(0));   // 'H'
console.log(text.at(-1));  // '!'
console.log(text.at(-6));  // 'W'
```

**Real-World Use Cases:**

```javascript
// 1. Processing the last few elements
const scores = [85, 92, 78, 95, 88];
const lastScore = scores.at(-1);
const secondLastScore = scores.at(-2);
console.log(`Last two scores: ${secondLastScore}, ${lastScore}`);

// 2. Circular/wraparound logic
function getElement(array, index) {
  // Positive: use directly
  // Negative: count from end
  return array.at(index);
}

// 3. Working with dynamic data
const messages = ['msg1', 'msg2', 'msg3', 'msg4'];
const latest = messages.at(-1); // Always gets the latest

// 4. Palindrome checking
function isPalindrome(str) {
  const len = str.length;
  for (let i = 0; i < len / 2; i++) {
    if (str.at(i) !== str.at(-i - 1)) {
      return false;
    }
  }
  return true;
}
console.log(isPalindrome('racecar')); // true

// 5. Safe access with method chaining
const data = [1, 2, 3];
console.log(data.filter(x => x > 1).at(-1)); // 3 (last of filtered results)
```

**Benefits over Traditional Methods:**

```javascript
const items = ['a', 'b', 'c', 'd', 'e'];

// Traditional (verbose and error-prone)
const last = items[items.length - 1];
const thirdFromEnd = items[items.length - 3];

// Modern (clean and intuitive)
const last2 = items.at(-1);
const thirdFromEnd2 = items.at(-3);

// Especially useful in expressions
const result = someFunction() || items.at(-1); // Clean
const result2 = someFunction() || items[items.length - 1]; // Cluttered
```

[Back to contents](#contents)

<a id="q488"></a>

## Q488 · What is the difference between for loop and forEach

Both are used to iterate over arrays, but they differ in performance, flexibility, and purpose.

The `for` loop is a core JavaScript statement that gives you full control over iteration:
 ```javascript
 const arr = [1, 2, 3];
 for (let i = 0; i < arr.length; i++) {
   console.log(arr[i]);
 }
 ```

The `forEach` is an array method introduced in ES5 that accepts a callback and calls it for each element:

 ```javascript
 const arr = [1, 2, 3];
 arr.forEach((num) => console.log(num));
 ```

**Why is `for` loop faster?**

`forEach` has two sources of overhead on every iteration: first, it
invokes your callback using `.call()` (a function call has a cost).
Second, it checks for empty slots in the array (`i in this`) on every
single iteration even when the array has no empty slots at all. The
`for` loop does neither of these things, and JavaScript engines like
V8 are highly optimized for its simple counter pattern.

**Why was `forEach` created?**

For readability. The classic `for (let i = 0; i < arr.length; i++)`
is noisy you have to declare a counter, write a condition, and
increment manually, just to access each element. `forEach` hides all
of that mechanics and lets you focus on the element itself. Arrow
functions later made it even cleaner. However, they also made its
optional `thisArg` parameter (used to set `this` inside the callback)
mostly obsolete, since arrow functions inherit `this` automatically.

**When to use which:**
 ```javascript
 // Use forEach — simple iterations where readability matters
 arr.forEach((num) => console.log(num));

 // Use for loop — when you need break, continue, or max performance
 for (let i = 0; i < arr.length; i++) {
   if (arr[i] === target) break; // impossible with forEach
 }
 ```

**Note:** The `for` loop is strictly more powerful anything `forEach` does, `for` loop can do too, but not the other way around.

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
