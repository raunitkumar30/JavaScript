# Numbers, dates and internationalization

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q133 · How do you display the current date in javascript](#q133)
- [Q134 · How do you compare two date objects](#q134)
- [Q151 · How do you generate random integers](#q151)
- [Q152 · Can you write a random integers function to print integers within a range](#q152)
- [Q173 · How do you convert date to another timezone in javascript](#q173)
- [Q234 · What is the Intl object](#q234)
- [Q235 · How do you perform language specific date and time formatting](#q235)
- [Q242 · What are the properties of the Intl object](#q242)
- [Q290 · How do you print numbers with commas as thousand separators](#q290)
- [Q295 · How do you get the timezone offset of a date object](#q295)
- [Q324 · What is collation](#q324)
- [Q369 · How do you round numbers to certain decimals](#q369)
- [Q379 · What is the shortcut to get timestamp](#q379)
- [Q481 · What is BigInt and how is it different from Number?](#q481)
- [Q487 · What is the Temporal API and why is it proposed as a replacement for Date?](#q487)
- [Q493 · How does JavaScript handle floating point precision issues?](#q493)
- [Q496 · What is the Intl.NumberFormat API and how is it used?](#q496)

<a id="q133"></a>

## Q133 · How do you display the current date in javascript

You can use `new Date()` to generate a new Date object containing the current date and time. For example, let's display the current date in mm/dd/yyyy

```javascript
var today = new Date();
var dd = String(today.getDate()).padStart(2, "0");
var mm = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
var yyyy = today.getFullYear();

today = mm + "/" + dd + "/" + yyyy;
document.write(today);
```

[Back to contents](#contents)

<a id="q134"></a>

## Q134 · How do you compare two date objects

You need to use date.getTime() method in order to compare unix timestamp values

```javascript
var d1 = new Date();
var d2 = new Date(d1);
console.log(d1.getTime() === d2.getTime()); //True
console.log(d1 === d2); // False
```

[Back to contents](#contents)

<a id="q151"></a>

## Q151 · How do you generate random integers

You can use `Math.random()` with `Math.floor()` to return random integers. For example, if you want generate random integers between 1 to 10, the multiplication factor should be 10,

```javascript
Math.floor(Math.random() * 10) + 1; // returns a random integer from 1 to 10
Math.floor(Math.random() * 100) + 1; // returns a random integer from 1 to 100
```

**Note:** `Math.random()` returns a random number between 0 (inclusive), and 1 (exclusive)

[Back to contents](#contents)

<a id="q152"></a>

## Q152 · Can you write a random integers function to print integers within a range

Yes, you can create a proper random function to return a random number between min and max (both included)

```javascript
function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
randomInteger(1, 100); // returns a random integer from 1 to 100
randomInteger(1, 1000); // returns a random integer from 1 to 1000
```

[Back to contents](#contents)

<a id="q173"></a>

## Q173 · How do you convert date to another timezone in javascript

You can use the toLocaleString() method to convert dates in one timezone to another. For example, let's convert current date to British English timezone as below,

```javascript
console.log(new Date().toLocaleString("en-GB", { timeZone: "UTC" })); //29/06/2019, 09:56:00
```

[Back to contents](#contents)

<a id="q234"></a>

## Q234 · What is the Intl object

The `Intl` object is the namespace for the ECMAScript Internationalization API, which provides language sensitive string comparison, number formatting, and date and time formatting. It provides access to several constructors and language sensitive functions.

[Back to contents](#contents)

<a id="q235"></a>

## Q235 · How do you perform language specific date and time formatting

You can use the `Intl.DateTimeFormat` object which is a constructor for objects that enable language-sensitive date and time formatting. Let's see this behavior with an example,

```javascript
var date = new Date(Date.UTC(2019, 07, 07, 3, 0, 0));
console.log(new Intl.DateTimeFormat("en-GB").format(date)); // 07/08/2019
console.log(new Intl.DateTimeFormat("en-AU").format(date)); // 07/08/2019
```

[Back to contents](#contents)

<a id="q242"></a>

## Q242 · What are the properties of the Intl object

Below are the list of properties available on the `Intl` object,

1. **Collator:** These are the objects that enable language-sensitive string comparison.
2. **DateTimeFormat:** These are the objects that enable language-sensitive date and time formatting.
3. **ListFormat:** These are the objects that enable language-sensitive list formatting.
4. **NumberFormat:** Objects that enable language-sensitive number formatting.
5. **PluralRules:** Objects that enable plural-sensitive formatting and language-specific rules for plurals.
6. **RelativeTimeFormat:** Objects that enable language-sensitive relative time formatting.

[Back to contents](#contents)

<a id="q290"></a>

## Q290 · How do you print numbers with commas as thousand separators

You can use the `Number.prototype.toLocaleString()` method which returns a string with a language-sensitive representation such as thousand separator, currency etc. of this number.

```javascript
function convertToThousandFormat(x) {
  return x.toLocaleString(); // 12,345.679
}

console.log(convertToThousandFormat(12345.6789));
```

[Back to contents](#contents)

<a id="q295"></a>

## Q295 · How do you get the timezone offset of a date object

You can use the `getTimezoneOffset` method of the date object. This method returns the time zone difference, in minutes, from current locale (host system settings) to UTC

```javascript
var offset = new Date().getTimezoneOffset();
console.log(offset); // -480
```

[Back to contents](#contents)

<a id="q324"></a>

## Q324 · What is collation

Collation is used for sorting a set of strings and searching within a set of strings. It is parameterized by locale and aware of Unicode. Let's take comparison and sorting features,

1. **Comparison:**

```javascript
var list = ["ä", "a", "z"]; // In German,  "ä" sorts with "a" Whereas in Swedish, "ä" sorts after "z"
var l10nDE = new Intl.Collator("de");
var l10nSV = new Intl.Collator("sv");
console.log(l10nDE.compare("ä", "z") === -1); // true
console.log(l10nSV.compare("ä", "z") === +1); // true
```

2. **Sorting:**

```javascript
var list = ["ä", "a", "z"]; // In German,  "ä" sorts with "a" Whereas in Swedish, "ä" sorts after "z"
var l10nDE = new Intl.Collator("de");
var l10nSV = new Intl.Collator("sv");
console.log(list.sort(l10nDE.compare)); // [ "a", "ä", "z" ]
console.log(list.sort(l10nSV.compare)); // [ "a", "z", "ä" ]
```

[Back to contents](#contents)

<a id="q369"></a>

## Q369 · How do you round numbers to certain decimals

You can round numbers to a certain number of decimals using `toFixed` method from native javascript.

```javascript
let pie = 3.141592653;
pie = pie.toFixed(3); // 3.142
```

[Back to contents](#contents)

<a id="q379"></a>

## Q379 · What is the shortcut to get timestamp

You can use `new Date().getTime()` to get the current timestamp. There is an alternative shortcut to get the value.

```javascript
console.log(+new Date());
console.log(Date.now());
```

[Back to contents](#contents)

<a id="q481"></a>

## Q481 · What is BigInt and how is it different from Number?

`BigInt` is a built-in JavaScript object (introduced in ES2020) that provides a way to represent whole numbers larger than 2^53 - 1 (the largest number JavaScript can reliably represent with the `Number` primitive).

**Key Differences:**

| Feature | Number | BigInt |
|---------|--------|--------|
| **Maximum Safe Integer** | 2^53 - 1 (9,007,199,254,740,991) | No theoretical limit |
| **Syntax** | `42` | `42n` or `BigInt(42)` |
| **Type** | `"number"` | `"bigint"` |
| **Decimals** | Supports decimals | Integer only |
| **Math Operations** | Works with Math object | Cannot use Math object |
| **JSON** | Native JSON support | No native JSON support |
| **Mixing Operations** | N/A | Cannot mix with Number without explicit conversion |

**Creating BigInt:**

```javascript
// Using 'n' suffix
const bigInt1 = 9007199254740991n;
const bigInt2 = 123456789012345678901234567890n;

// Using BigInt() function
const bigInt3 = BigInt("9007199254740991");
const bigInt4 = BigInt(9007199254740991);

console.log(typeof bigInt1); // "bigint"
```

**Common Use Cases:**

```javascript
// 1. Large integer arithmetic
const largeNumber = 9007199254740992n;
const result = largeNumber + 1n; // 9007199254740993n

// Problem with Number:
console.log(9007199254740992 + 1); // 9007199254740992 (incorrect!)
console.log(9007199254740992n + 1n); // 9007199254740993n (correct!)

// 2. High-precision calculations
const factorial = (n) => {
  if (n === 0n) return 1n;
  return n * factorial(n - 1n);
};
console.log(factorial(50n)); // Accurate result for 50!

// 3. Cryptography and unique identifiers
const uniqueId = 1234567890123456789012345n;

// Important: Cannot mix BigInt and Number
const num = 10;
const big = 20n;
// console.log(num + big); // TypeError: Cannot mix BigInt and other types
console.log(BigInt(num) + big); // 30n (correct)
console.log(num + Number(big)); // 30 (correct, but loses precision for large values)

// Comparison works across types
console.log(10n == 10);  // true
console.log(10n === 10); // false (different types)
console.log(10n < 15);   // true
```

**Limitations:**

```javascript
// No decimal support
const decimal = 3.5n; // SyntaxError

// Cannot use with Math object
Math.sqrt(16n); // TypeError

// JSON serialization requires custom handling
const data = { id: 123n };
JSON.stringify(data); // TypeError: Do not know how to serialize a BigInt

// Solution for JSON:
JSON.stringify(data, (key, value) =>
  typeof value === 'bigint' ? value.toString() : value
);
```

[Back to contents](#contents)

<a id="q487"></a>

## Q487 · What is the Temporal API and why is it proposed as a replacement for Date?

The Temporal API is a modern proposal (Stage 3) to replace JavaScript's problematic `Date` object. It provides a better, more intuitive way to work with dates and times in JavaScript.

**Problems with Date:**

```javascript
// 1. Months are 0-indexed (January = 0, December = 11)
const date1 = new Date(2024, 0, 15); // January 15, 2024 (confusing!)
const date2 = new Date(2024, 12, 15); // Actually January 15, 2025 (overflow!)

// 2. Mutable (can lead to bugs)
const original = new Date('2024-01-15');
const modified = original;
modified.setMonth(5);
console.log(original); // Also changed! (unexpected)

// 3. Time zone confusion
const date3 = new Date('2024-01-15'); // Interprets as UTC
const date4 = new Date('2024-01-15T00:00:00'); // Interprets as local time!

// 4. Poor API design
date1.getYear(); // Returns 124 (not 2024!) - deprecated
date1.getFullYear(); // Returns 2024 (correct, but confusing naming)

// 5. No support for different calendar systems
// Can't work with Islamic, Hebrew, Chinese calendars, etc.

// 6. Limited date arithmetic
// Adding months is problematic
const jan31 = new Date(2024, 0, 31);
jan31.setMonth(jan31.getMonth() + 1); // Feb 31 -> Mar 2 (unexpected!)
```

**Temporal API Types:**

The Temporal API provides several specialized types:

1. **`Temporal.PlainDate`** - Date without time (e.g., birthdays, holidays)
2. **`Temporal.PlainTime`** - Time without date (e.g., daily alarm)
3. **`Temporal.PlainDateTime`** - Date and time without time zone
4. **`Temporal.ZonedDateTime`** - Date, time, and time zone
5. **`Temporal.Instant`** - Exact moment in time (like timestamps)
6. **`Temporal.Duration`** - Length of time
7. **`Temporal.PlainYearMonth`** - Year and month (e.g., credit card expiry)
8. **`Temporal.PlainMonthDay`** - Month and day (e.g., recurring anniversary)

**Basic Examples:**

```javascript
// 1. Creating dates (intuitive month numbering!)
const date = Temporal.PlainDate.from('2024-01-15');
const date2 = Temporal.PlainDate.from({ year: 2024, month: 1, day: 15 });

console.log(date.toString()); // "2024-01-15"
console.log(date.month); // 1 (January is 1, not 0!)

// 2. Immutable (returns new instance)
const original = Temporal.PlainDate.from('2024-01-15');
const modified = original.add({ months: 1 });

console.log(original.toString()); // "2024-01-15" (unchanged)
console.log(modified.toString()); // "2024-02-15" (new instance)

// 3. Time zones (explicit and clear)
const zonedDateTime = Temporal.ZonedDateTime.from({
  timeZone: 'America/New_York',
  year: 2024,
  month: 1,
  day: 15,
  hour: 10,
  minute: 30
});

console.log(zonedDateTime.toString());
// "2024-01-15T10:30:00-05:00[America/New_York]"

// Convert to different time zone
const tokyo = zonedDateTime.withTimeZone('Asia/Tokyo');
console.log(tokyo.toString());
// "2024-01-16T00:30:00+09:00[Asia/Tokyo]"

// 4. Date arithmetic (smart handling)
const jan31 = Temporal.PlainDate.from('2024-01-31');
const nextMonth = jan31.add({ months: 1 });
console.log(nextMonth.toString()); // "2024-02-29" (handles leap year!)

// Different overflow strategies
const constrain = jan31.add({ months: 1 }, { overflow: 'constrain' });
console.log(constrain.toString()); // "2024-02-29"

const reject = jan31.add({ months: 1 }, { overflow: 'reject' });
// Throws RangeError: date doesn't exist

// 5. Duration calculations
const start = Temporal.PlainDate.from('2024-01-15');
const end = Temporal.PlainDate.from('2024-03-20');
const duration = start.until(end);

console.log(duration.toString()); // "P2M5D" (2 months, 5 days)
console.log(duration.total({ unit: 'days' })); // 65
```

**Real-World Use Cases:**

```javascript
// 1. Birthday calculator
function getAge(birthDate) {
  const today = Temporal.Now.plainDateISO();
  const birth = Temporal.PlainDate.from(birthDate);
  const age = birth.until(today, { largestUnit: 'years' });
  return age.years;
}

console.log(getAge('1990-05-15')); // Current age

// 2. Business days calculation
function addBusinessDays(date, days) {
  let current = Temporal.PlainDate.from(date);
  let remaining = days;

  while (remaining > 0) {
    current = current.add({ days: 1 });
    const dayOfWeek = current.dayOfWeek;
    if (dayOfWeek !== 6 && dayOfWeek !== 7) { // Not weekend
      remaining--;
    }
  }

  return current;
}

console.log(addBusinessDays('2024-01-15', 5).toString());

// 3. Meeting scheduler (with time zones)
function scheduleMeeting(localTime, attendeeTimeZones) {
  const meeting = Temporal.ZonedDateTime.from(localTime);

  return attendeeTimeZones.map(tz => ({
    timeZone: tz,
    time: meeting.withTimeZone(tz).toString()
  }));
}

const times = scheduleMeeting(
  '2024-01-15T14:00:00[America/New_York]',
  ['America/Los_Angeles', 'Europe/London', 'Asia/Tokyo']
);

console.log(times);
// [
//   { timeZone: 'America/Los_Angeles', time: '2024-01-15T11:00:00-08:00[America/Los_Angeles]' },
//   { timeZone: 'Europe/London', time: '2024-01-15T19:00:00+00:00[Europe/London]' },
//   { timeZone: 'Asia/Tokyo', time: '2024-01-16T04:00:00+09:00[Asia/Tokyo]' }
// ]

// 4. Recurring events
function getNextOccurrence(monthDay, fromDate) {
  const target = Temporal.PlainMonthDay.from(monthDay);
  const current = Temporal.PlainDate.from(fromDate);

  let next = target.toPlainDate({ year: current.year });
  if (Temporal.PlainDate.compare(next, current) <= 0) {
    next = target.toPlainDate({ year: current.year + 1 });
  }

  return next;
}

console.log(getNextOccurrence('12-25', '2024-01-15').toString());
// "2024-12-25" (next Christmas)

// 5. Duration formatting
function formatDuration(start, end) {
  const duration = Temporal.Instant.from(start)
    .until(Temporal.Instant.from(end));

  const hours = Math.floor(duration.total({ unit: 'hours' }));
  const minutes = Math.floor(duration.total({ unit: 'minutes' }) % 60);

  return `${hours}h ${minutes}m`;
}

console.log(formatDuration(
  '2024-01-15T10:00:00Z',
  '2024-01-15T13:45:00Z'
)); // "3h 45m"

// 6. Calendar systems
const gregorian = Temporal.PlainDate.from('2024-01-15');
const islamic = gregorian.withCalendar('islamic');
const hebrew = gregorian.withCalendar('hebrew');

console.log(gregorian.toString()); // "2024-01-15"
console.log(islamic.toString()); // "1445-07-04[u-ca=islamic]"
console.log(hebrew.toString()); // "5784-10-04[u-ca=hebrew]"
```

**Comparison with Date:**

```javascript
// Date (old way)
const date = new Date();
date.setMonth(date.getMonth() + 1); // Mutates original

// Temporal (new way)
const temporal = Temporal.Now.plainDateISO();
const next = temporal.add({ months: 1 }); // Immutable

// Time zone conversions
// Date: Complex and error-prone
const dateNY = new Date('2024-01-15T10:00:00');
const dateUTC = new Date(dateNY.toISOString());
// Messy and unreliable

// Temporal: Clear and explicit
const temporalNY = Temporal.ZonedDateTime.from({
  timeZone: 'America/New_York',
  year: 2024, month: 1, day: 15,
  hour: 10, minute: 0
});
const temporalUTC = temporalNY.withTimeZone('UTC');
```

**Current Status and Usage:**

```javascript
// As of 2026, Temporal is Stage 3 (not yet in browsers by default)
// Use with a polyfill:
// npm install @js-temporal/polyfill

import { Temporal } from '@js-temporal/polyfill';

// Or use in browsers with feature detection:
if (typeof Temporal === 'undefined') {
  // Fall back to Date or load polyfill
  console.warn('Temporal not supported, using Date');
} else {
  // Use Temporal
  const date = Temporal.Now.plainDateISO();
}
```

**Benefits of Temporal:**

1. ✅ **Immutable**: Safer, predictable behavior
2. ✅ **Intuitive API**: Months start at 1, not 0
3. ✅ **Time Zone Aware**: First-class time zone support
4. ✅ **Type Safe**: Different types for different use cases
5. ✅ **Calendar Support**: Works with non-Gregorian calendars
6. ✅ **Better Arithmetic**: Smart date calculations
7. ✅ **ISO 8601**: Native support for standard date format
8. ✅ **No Legacy Baggage**: Clean slate, modern design

[Back to contents](#contents)

<a id="q493"></a>

## Q493 · How does JavaScript handle floating point precision issues?

JavaScript uses IEEE 754 double-precision (64-bit) floating-point format, which can cause precision issues with decimal numbers.

```javascript
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
```

**Solutions:**

1. **Using epsilon comparison:**
   ```javascript
   function areEqual(a, b) {
     return Math.abs(a - b) < Number.EPSILON;
   }
   console.log(areEqual(0.1 + 0.2, 0.3)); // true
   ```

2. **Rounding to fixed decimals:**
   ```javascript
   const result = Math.round((0.1 + 0.2) * 100) / 100; // 0.3
   ```

3. **Using toFixed() or toPrecision():**
   ```javascript
   const sum = (0.1 + 0.2).toFixed(2); // "0.30"
   const num = parseFloat(sum); // 0.3
   ```

4. **Working with integers (cents instead of dollars):**
   ```javascript
   const price1 = 10; // $0.10 as 10 cents
   const price2 = 20; // $0.20 as 20 cents
   const total = price1 + price2; // 30 cents
   const dollars = total / 100; // $0.30
   ```

5. **Using libraries for precise calculations:**
   ```javascript
   // decimal.js, big.js, or bignumber.js
   const Decimal = require('decimal.js');
   const result = new Decimal(0.1).plus(0.2); // 0.3
   ```

[Back to contents](#contents)

<a id="q496"></a>

## Q496 · What is the Intl.NumberFormat API and how is it used?

The `Intl.NumberFormat` API provides language-sensitive number formatting, allowing you to format numbers according to locale-specific conventions.

```javascript
// Basic usage
const formatter = new Intl.NumberFormat('en-US');
console.log(formatter.format(1234567.89)); // "1,234,567.89"

// Different locales
console.log(new Intl.NumberFormat('de-DE').format(1234567.89));
// "1.234.567,89"

console.log(new Intl.NumberFormat('hi-IN').format(1234567.89));
// "12,34,567.89"
```

**Currency formatting:**
```javascript
const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});
console.log(usdFormatter.format(1234.56)); // "$1,234.56"

const euroFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR'
});
console.log(euroFormatter.format(1234.56)); // "1.234,56 €"
```

**Percentage formatting:**
```javascript
const percentFormatter = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 2
});
console.log(percentFormatter.format(0.1234)); // "12.34%"
```

**Unit formatting:**
```javascript
const distanceFormatter = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'kilometer',
  unitDisplay: 'long'
});
console.log(distanceFormatter.format(50)); // "50 kilometers"
```

**Advanced options:**
```javascript
const formatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: true
});
console.log(formatter.format(1234.5)); // "1,234.50"
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
