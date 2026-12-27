# Modules, patterns and code organization

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q029 · What are modules](#q029)
- [Q030 · Why do you need modules](#q030)
- [Q241 · What is a decorator](#q241)
- [Q250 · How do you get the metadata of a module](#q250)
- [Q292 · Does JavaScript support namespaces](#q292)
- [Q293 · How do you declare a namespace](#q293)
- [Q320 · What are dynamic imports](#q320)
- [Q321 · What are the use cases for dynamic imports](#q321)
- [Q323 · What are the advantages of module loaders](#q323)
- [Q450 · What is module pattern?](#q450)
- [Q475 · What is module scope in JavaScript?](#q475)
- [Q484 · What is top-level await in JavaScript modules?](#q484)
- [Q497 · How do you implement method chaining in JavaScript?](#q497)
- [Q512 · How do you implement a singleton pattern in JavaScript?](#q512)
- [Q517 · How do you implement a lazy loading pattern for modules?](#q517)

<a id="q029"></a>

## Q029 · What are modules

Modules refer to small units of independent, reusable code and also act as the foundation of many JavaScript design patterns. Most of the JavaScript modules export an object literal, a function, or a constructor

[Back to contents](#contents)

<a id="q030"></a>

## Q030 · Why do you need modules

Below are the list of benefits using modules in javascript ecosystem

1. Maintainability
2. Reusability
3. Namespacing

[Back to contents](#contents)

<a id="q241"></a>

## Q241 · What is a decorator

A decorator is an expression that evaluates to a function and that takes the target, name, and decorator descriptor as arguments. Also, it optionally returns a decorator descriptor to install on the target object. Let's define admin decorator for user class at design time,

```javascript
function admin(isAdmin) {
   return function(target) {
       target.isAdmin = isAdmin;
   }
}

@admin(true)
class User() {
}
console.log(User.isAdmin); //true

 @admin(false)
 class User() {
 }
 console.log(User.isAdmin); //false
```

[Back to contents](#contents)

<a id="q250"></a>

## Q250 · How do you get the metadata of a module

You can use the `import.meta` object which is a meta-property exposing context-specific meta data to a JavaScript module. It contains information about the current module, such as the module's URL. In browsers, you might get different meta data than NodeJS.

```javascript
<script type="module" src="welcome-module.js"></script>;
console.log(import.meta); // { url: "file:///home/user/welcome-module.js" }
```

[Back to contents](#contents)

<a id="q292"></a>

## Q292 · Does JavaScript support namespaces

JavaScript doesn’t support namespaces by default. So if you create any element (function, method, object, variable) then it becomes global and pollutes the global namespace. Let's take an example of defining two functions without any namespace,

```javascript
function func1() {
  console.log("This is a first definition");
}
function func1() {
  console.log("This is a second definition");
}
func1(); // This is a second definition
```

It always calls the second function definition. In this case, namespaces will solve the name collision problem.

[Back to contents](#contents)

<a id="q293"></a>

## Q293 · How do you declare a namespace

Even though JavaScript lacks namespaces, we can use Objects, an IIFE (Immediately Invoked Function Expression) or `let`/`const` to create namespaces.

1. **Using Object Literal Notation:** Let's wrap variables and functions inside an Object literal which acts as a namespace. After that you can access them using object notation

   ```javascript
   var namespaceOne = {
       function func1() {
           console.log("This is a first definition");
       }
   }
   var namespaceTwo = {
         function func1() {
             console.log("This is a second definition");
         }
     }
   namespaceOne.func1(); // This is a first definition
   namespaceTwo.func1(); // This is a second definition
   ```

2. **Using IIFE (Immediately invoked function expression):** The outer pair of parentheses of IIFE creates a local scope for all the code inside of it and makes the anonymous function a function expression. Due to that, you can create the same function in two different function expressions to act as a namespace.

   ```javascript
   (function () {
     function fun1() {
       console.log("This is a first definition");
     }
     fun1();
   })();

   (function () {
     function fun1() {
       console.log("This is a second definition");
     }
     fun1();
   })();
   ```

3. **Using a block and a let/const declaration:** In ECMAScript 6, you can simply use a block and a let declaration to restrict the scope of a variable to a block.

   ```javascript
   {
     let myFunction = function fun1() {
       console.log("This is a first definition");
     };
     myFunction();
   }
   //myFunction(): ReferenceError: myFunction is not defined.

   {
     let myFunction = function fun1() {
       console.log("This is a second definition");
     };
     myFunction();
   }
   //myFunction(): ReferenceError: myFunction is not defined.
   ```

[Back to contents](#contents)

<a id="q320"></a>

## Q320 · What are dynamic imports

The dynamic imports using `import()` function syntax allows us to load modules on demand by using promises or the async/await syntax. Currently this feature is in [stage4 proposal](https://github.com/tc39/proposal-dynamic-import). The main advantage of dynamic imports is reduction of our bundle's sizes, the size/payload response of our requests and overall improvements in the user experience.
The syntax of dynamic imports would be as below,

```javascript
import("./Module").then((Module) => Module.method());
```

[Back to contents](#contents)

<a id="q321"></a>

## Q321 · What are the use cases for dynamic imports

Below are some of the use cases of using dynamic imports over static imports,

1. Import a module on-demand or conditionally. For example, if you want to load a polyfill on legacy browser

   ```javascript
   if (isLegacyBrowser()) {
       import(···)
       .then(···);
   }
   ```

2. Compute the module specifier at runtime. For example, you can use it for internationalization.

   ```javascript
   import(`messages_${getLocale()}.js`).then(···);
   ```

3. Import a module from within a regular script instead a module.

[Back to contents](#contents)

<a id="q323"></a>

## Q323 · What are the advantages of module loaders

The module loaders provides the below features,

1. Dynamic loading
2. State isolation
3. Global namespace isolation
4. Compilation hooks
5. Nested virtualization

[Back to contents](#contents)

<a id="q450"></a>

## Q450 · What is module pattern?

Module pattern is a designed pattern used to wrap a set of variables and functions together in a single scope returned as an object. JavaScript doesn't have access specifiers similar to other languages(Java, Python, etc) to provide private scope. It uses IIFE (Immediately invoked function expression) to allow for private scopes. i.e., a closure that protect variables and methods.

The module pattern looks like below,

```javascript
(function () {
  // Private variables or functions goes here.

  return {
    // Return public variables or functions here.
  };
})();
```

Let's see an example of a module pattern for an employee with private and public access,

```javascript
const createEmployee = (function () {
  // Private
  const name = "John";
  const department = "Sales";
  const getEmployeeName = () => name;
  const getDepartmentName = () => department;

  // Public
  return {
    name,
    department,
    getName: () => getEmployeeName(),
    getDepartment: () => getDepartmentName(),
  };
})();

console.log(createEmployee.name);
console.log(createEmployee.department);
console.log(createEmployee.getName());
console.log(createEmployee.getDepartment());
```

**Note:** It mimic the concepts of classes with private variables and methods.

[Back to contents](#contents)

<a id="q475"></a>

## Q475 · What is module scope in JavaScript?

Module scope is a feature introduced with ES6 (ES2015) modules that creates a scope specific to a module file, isolating variables and functions declared within it from the global scope and other modules. Variables and functions declared in a module are private by default and can only be accessed by other modules if they are explicitly exported.

Key characteristics of module scope:

1.  Variables declared in a module are scoped to that module only.
2.  Each module has its own top-level scope
3.  Variables and functions need to be explicitly exported to be used in other modules
4.  The global scope cannot access module variables unless they are explicitly exported and imported
5.  Modules are always executed in strict mode

```javascript
// moduleA.js

// This variable is PRIVATE to moduleA. It's like a tool inside a closed box.
const privateVariable = "I am private";

// This variable is PUBLIC because it's exported. Others can use it when they import moduleA.
export const publicVariable = "I am public";

// PUBLIC function because it's exported. But it can still access privateVariable inside moduleA.
export function publicFunction() {
console.log(privateVariable); // ✅ This works because we're inside the same module.
return "Hello from publicFunction!";
}

// moduleB.js

// Importing PUBLIC items from moduleA.
import { publicVariable, publicFunction } from "./moduleA.js";

console.log(publicVariable); // ✅ "I am public" - Works because it's exported.
console.log(publicFunction()); // ✅ "Hello from publicFunction!" - Works as well.

// ❌ This will cause an ERROR because privateVariable was NOT exported from moduleA.
// console.log(privateVariable);   // ❌ ReferenceError: privateVariable is not defined
```

Common use cases and benefits:

- Encapsulation of module-specific code
- Prevention of global scope pollution
- Better code organization and maintenance
- Explicit dependency management
- Protection of private implementation details

[Back to contents](#contents)

<a id="q484"></a>

## Q484 · What is top-level await in JavaScript modules?

Top-level await is a feature (introduced in ES2022) that allows you to use the `await` keyword at the top level of ES modules, outside of async functions. This enables modules to act as asynchronous functions themselves.

**Key Characteristics:**

1. **Module-Only**: Only works in ES modules (not in scripts or CommonJS)
2. **Blocks Execution**: The module graph execution pauses until the promise resolves
3. **No Async Wrapper**: No need to wrap await in an async function
4. **Import Dependency**: Modules that import a module using top-level await will wait for it

**Before Top-Level Await:**

```javascript
// ❌ Old way: Wrapper function required
// config.js
let config;

async function loadConfig() {
  const response = await fetch('/api/config');
  config = await response.json();
}

loadConfig(); // Returns a promise, but we can't await here

export { config }; // config might be undefined when imported!

// ❌ Or using IIFE (Immediately Invoked Function Expression)
(async () => {
  const response = await fetch('/api/config');
  const config = await response.json();
  // Now what? How to export?
})();
```

**With Top-Level Await:**

```javascript
// ✅ New way: Direct top-level await
// config.js
const response = await fetch('/api/config');
const config = await response.json();

export { config }; // config is guaranteed to be loaded
```

**Real-World Use Cases:**

```javascript
// 1. Loading configuration before app starts
// config.js
const response = await fetch('/api/config');
export const config = await response.json();

// 2. Conditional module loading
// feature.js
const isDevelopment = process.env.NODE_ENV === 'development';
const debugModule = isDevelopment
  ? await import('./debug-tools.js')
  : null;

export const debug = debugModule?.debug || (() => {});

// 3. Database connection
// db.js
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.DB_URL);
await client.connect();
export const db = client.db('myapp');
console.log('Database connected!');

// 4. Establishing dependencies
// auth.js
const permissions = await fetch('/api/permissions').then(r => r.json());
export const hasPermission = (user, action) => {
  return permissions[user]?.includes(action) || false;
};

// 5. Feature detection
// capabilities.js
let wasmSupported = false;
try {
  await WebAssembly.instantiate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]));
  wasmSupported = true;
} catch {}

export { wasmSupported };
```

**Module Import Blocking:**

```javascript
// slow-module.js
console.log('Starting slow module');
await new Promise(resolve => setTimeout(resolve, 3000));
console.log('Slow module ready');
export const data = 'Loaded!';

// main.js
console.log('Before import');
import { data } from './slow-module.js'; // Waits for top-level await
console.log('After import:', data);

// Console output:
// "Before import"
// "Starting slow module"
// ... 3 second pause ...
// "Slow module ready"
// "After import: Loaded!"
```

**Execution Order with Multiple Modules:**

```javascript
// a.js
console.log('A: start');
await new Promise(r => setTimeout(r, 100));
console.log('A: end');
export const a = 'A';

// b.js
console.log('B: start');
import { a } from './a.js';
console.log('B: got', a);
export const b = 'B';

// main.js
console.log('Main: start');
import { b } from './b.js';
import { a } from './a.js';
console.log('Main:', a, b);

// Output:
// "A: start"
// (100ms pause)
// "A: end"
// "B: start"
// "B: got A"
// "Main: start"
// "Main: A B"
```

**Error Handling:**

```javascript
// data-loader.js
let data;
try {
  const response = await fetch('/api/data');
  if (!response.ok) throw new Error('Failed to fetch');
  data = await response.json();
} catch (error) {
  console.error('Failed to load data:', error);
  data = { default: true }; // Fallback data
}

export { data };
```

**Important Considerations:**

1. **Performance**: Top-level await blocks the entire module graph, so use sparingly
2. **Error Impact**: If a top-level await rejects and isn't caught, it can prevent module loading
3. **Not for Scripts**: Only works in ES modules (files with `type="module"` or `.mjs` extension)
4. **Circular Dependencies**: Be careful with circular imports when using top-level await

```javascript
// ❌ Don't do this - blocks everything
await new Promise(r => setTimeout(r, 10000)); // 10 second delay!

// ✅ Better approach for initialization
const dataPromise = fetch('/api/data').then(r => r.json());
export const getData = () => dataPromise; // Let consumers decide when to await
```

[Back to contents](#contents)

<a id="q497"></a>

## Q497 · How do you implement method chaining in JavaScript?

Method chaining is a pattern where multiple methods are called on the same object sequentially by returning `this` from each method.

```javascript
class Calculator {
  constructor(value = 0) {
    this.value = value;
  }

  add(num) {
    this.value += num;
    return this; // Enable chaining
  }

  subtract(num) {
    this.value -= num;
    return this;
  }

  multiply(num) {
    this.value *= num;
    return this;
  }

  divide(num) {
    this.value /= num;
    return this;
  }

  getResult() {
    return this.value;
  }
}

const result = new Calculator(10)
  .add(5)
  .multiply(2)
  .subtract(3)
  .getResult();

console.log(result); // 27
```

**Advanced pattern with error handling:**
```javascript
class QueryBuilder {
  constructor() {
    this.query = '';
    this.params = [];
  }

  select(...fields) {
    this.query = `SELECT ${fields.join(', ')}`;
    return this;
  }

  from(table) {
    this.query += ` FROM ${table}`;
    return this;
  }

  where(condition, ...params) {
    this.query += ` WHERE ${condition}`;
    this.params.push(...params);
    return this;
  }

  build() {
    return { query: this.query, params: this.params };
  }
}

const query = new QueryBuilder()
  .select('id', 'name', 'email')
  .from('users')
  .where('age > ?', 18)
  .build();
```

**Immutable chaining pattern:**
```javascript
class ImmutableArray {
  constructor(arr = []) {
    this.arr = arr;
  }

  map(fn) {
    return new ImmutableArray(this.arr.map(fn));
  }

  filter(fn) {
    return new ImmutableArray(this.arr.filter(fn));
  }

  value() {
    return this.arr;
  }
}

const result = new ImmutableArray([1, 2, 3, 4])
  .map(x => x * 2)
  .filter(x => x > 4)
  .value(); // [6, 8]
```

[Back to contents](#contents)

<a id="q512"></a>

## Q512 · How do you implement a singleton pattern in JavaScript?

The singleton pattern ensures a class has only one instance and provides a global access point to it.

**Classic singleton with closure:**
```javascript
const Singleton = (function() {
  let instance;

  function createInstance() {
    const object = {
      name: 'Singleton',
      data: []
    };
    return object;
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    }
  };
})();

const instance1 = Singleton.getInstance();
const instance2 = Singleton.getInstance();
console.log(instance1 === instance2); // true
```

**ES6 class singleton:**
```javascript
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    this.data = [];
    Singleton.instance = this;
  }

  addData(value) {
    this.data.push(value);
  }

  getData() {
    return this.data;
  }
}

const s1 = new Singleton();
const s2 = new Singleton();
console.log(s1 === s2); // true
```

**Module singleton (simplest):**
```javascript
// config.js
class Config {
  constructor() {
    this.settings = {};
  }

  set(key, value) {
    this.settings[key] = value;
  }

  get(key) {
    return this.settings[key];
  }
}

export default new Config(); // Export single instance

// usage.js
import config from './config.js';
config.set('apiUrl', 'https://api.example.com');
```

**Singleton with WeakMap (private instance):**
```javascript
const Singleton = (function() {
  const instances = new WeakMap();

  class Singleton {
    constructor(key) {
      if (instances.has(key)) {
        return instances.get(key);
      }
      this.data = [];
      instances.set(key, this);
    }
  }

  return Singleton;
})();
```

**Database connection singleton:**
```javascript
class DatabaseConnection {
  constructor() {
    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }

    this.connection = null;
    DatabaseConnection.instance = this;
  }

  connect(connectionString) {
    if (!this.connection) {
      this.connection = {
        connectionString,
        connected: true,
        queries: []
      };
    }
    return this.connection;
  }

  disconnect() {
    if (this.connection) {
      this.connection.connected = false;
      this.connection = null;
    }
  }

  query(sql) {
    if (this.connection?.connected) {
      this.connection.queries.push(sql);
      return `Executing: ${sql}`;
    }
    throw new Error('Not connected');
  }
}

const db1 = new DatabaseConnection();
db1.connect('mongodb://localhost:27017');

const db2 = new DatabaseConnection();
console.log(db1 === db2); // true
console.log(db2.query('SELECT * FROM users')); // Works
```

[Back to contents](#contents)

<a id="q517"></a>

## Q517 · How do you implement a lazy loading pattern for modules?

Lazy loading defers module loading until they're actually needed, reducing initial bundle size and improving load time.

**Dynamic import (ES modules):**
```javascript
// Traditional import - loaded immediately
import { heavyFunction } from './heavy-module.js';

// Dynamic import - loaded on demand
async function loadModule() {
  const module = await import('./heavy-module.js');
  module.heavyFunction();
}

// Or with destructuring
const { heavyFunction } = await import('./heavy-module.js');
```

**Route-based lazy loading (React):**
```javascript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./Dashboard'));
const Profile = lazy(() => import('./Profile'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
```

**Feature-based lazy loading:**
```javascript
class FeatureLoader {
  constructor() {
    this.features = new Map();
  }

  async loadFeature(name) {
    if (this.features.has(name)) {
      return this.features.get(name);
    }

    const module = await import(`./features/${name}.js`);
    this.features.set(name, module);
    return module;
  }
}

const loader = new FeatureLoader();

// Load feature only when needed
button.addEventListener('click', async () => {
  const feature = await loader.loadFeature('advanced-charts');
  feature.render(data);
});
```

**Intersection Observer lazy loading:**
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(async (entry) => {
    if (entry.isIntersecting) {
      const moduleName = entry.target.dataset.module;
      const module = await import(`./modules/${moduleName}.js`);
      module.init(entry.target);
      observer.unobserve(entry.target);
    }
  });
});

// Observe elements
document.querySelectorAll('[data-module]').forEach(el => {
  observer.observe(el);
});
```

**Conditional lazy loading:**
```javascript
async function loadEditor() {
  if (window.innerWidth > 768) {
    // Load full editor for desktop
    const { FullEditor } = await import('./FullEditor.js');
    return new FullEditor();
  } else {
    // Load mobile editor
    const { MobileEditor } = await import('./MobileEditor.js');
    return new MobileEditor();
  }
}
```

**Prefetching for better UX:**
```javascript
// Prefetch on hover
link.addEventListener('mouseenter', () => {
  import(/* webpackPrefetch: true */ './heavy-module.js');
});

// Preload critical modules after initial load
window.addEventListener('load', () => {
  setTimeout(() => {
    import(/* webpackPreload: true */ './important-module.js');
  }, 1000);
});
```

**Module caching:**
```javascript
class ModuleCache {
  constructor() {
    this.cache = new Map();
    this.pending = new Map();
  }

  async load(path) {
    // Return cached module
    if (this.cache.has(path)) {
      return this.cache.get(path);
    }

    // Return pending promise
    if (this.pending.has(path)) {
      return this.pending.get(path);
    }

    // Load module
    const promise = import(path).then(module => {
      this.cache.set(path, module);
      this.pending.delete(path);
      return module;
    });

    this.pending.set(path, promise);
    return promise;
  }
}

const moduleCache = new ModuleCache();
const module = await moduleCache.load('./module.js');
```

**Webpack code splitting:**
```javascript
// Magic comments for webpack
const module = await import(
  /* webpackChunkName: "my-chunk" */
  /* webpackMode: "lazy" */
  './module.js'
);
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
