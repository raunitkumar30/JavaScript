# TypeScript, tooling and build optimization

[All topics](../README.md) · [Question index](../Questions.md)

## Contents

- [Q144 · What is a polyfill](#q144)
- [Q153 · What is tree shaking](#q153)
- [Q154 · What is the need of tree shaking](#q154)
- [Q253 · What is typescript](#q253)
- [Q254 · What are the differences between javascript and typescript](#q254)
- [Q255 · What are the advantages of typescript over javascript](#q255)
- [Q267 · What is the MEAN stack](#q267)
- [Q268 · What is obfuscation in javascript](#q268)
- [Q269 · Why do you need Obfuscation](#q269)
- [Q270 · What is Minification](#q270)
- [Q271 · What are the advantages of minification](#q271)
- [Q272 · What are the differences between obfuscation and Encryption](#q272)
- [Q273 · What are the common tools used for minification](#q273)
- [Q395 · How do you use javascript libraries in typescript file](#q395)
- [Q400 · What is the difference between shim and polyfill](#q400)
- [Q402 · What is babel](#q402)
- [Q518 · What are the best practices for optimizing JavaScript bundle size?](#q518)

<a id="q144"></a>

## Q144 · What is a polyfill

A polyfill is a piece of JS code used to provide modern functionality on older browsers that do not natively support it. For example, Silverlight plugin polyfill can be used to mimic the functionality of an HTML Canvas element on Microsoft Internet Explorer 7.

There are two main polyfill libraries available,

1. **Core.js**: It is a modular javascript library used for cutting-edge ECMAScript features.
2. **Polyfill.io:** It provides polyfills that are required for browser needs.

[Back to contents](#contents)

<a id="q153"></a>

## Q153 · What is tree shaking

Tree shaking is a form of dead code elimination. It means that unused modules will not be included in the bundle during the build process and for that it relies on the static structure of ES2015 module syntax,( i.e. import and export). Initially this has been popularized by the ES2015 module bundler `rollup`, these days practically all bundlers use this technique.

[Back to contents](#contents)

<a id="q154"></a>

## Q154 · What is the need of tree shaking

Tree Shaking can significantly reduce the code size in any application. i.e, The less code we send over the wire the more performant the application will be. For example, if we just want to create a “Hello World” Application using SPA frameworks then it will take around a few MBs, but by tree shaking it can bring down the size to just a few hundred KBs. Tree shaking is implemented in Rollup and Webpack bundlers.

[Back to contents](#contents)

<a id="q253"></a>

## Q253 · What is typescript

TypeScript is a typed superset of JavaScript created by Microsoft that adds optional types, classes
and many other features, and compiles to plain JavaScript. Angular is built entirely in TypeScript and it is used as the primary language there. You can install it globally as

```bash
npm install -g typescript
```

Let's see a simple example of TypeScript usage,

```typescript
function greeting(name: string): string {
  return "Hello, " + name;
}

let user = "Sudheer";

console.log(greeting(user));
```

The greeting method allows only string type as argument.

[Back to contents](#contents)

<a id="q254"></a>

## Q254 · What are the differences between javascript and typescript

Below are the list of differences between javascript and typescript,

| feature             | typescript                            | javascript                                      |
| ------------------- | ------------------------------------- | ----------------------------------------------- |
| Language paradigm   | Object oriented programming language  | Multi-paradigm language                         |
| Typing support      | Supports static typing                | Dynamic typing                                  |
| Modules             | Supported                             | Not supported                                   |
| Interface           | It has interfaces concept             | Doesn't support interfaces                      |
| Optional parameters | Functions support optional parameters | No support of optional parameters for functions |

[Back to contents](#contents)

<a id="q255"></a>

## Q255 · What are the advantages of typescript over javascript

Below are some of the advantages of typescript over javascript,

1. TypeScript is able to find compile time errors at the development time only and it makes sures less runtime errors. Whereas javascript is an interpreted language.
2. TypeScript is strongly-typed or supports static typing which allows for checking type correctness at compile time. This is not available in javascript.
3. TypeScript compiler can compile the .ts files into ES3,ES4 and ES5 unlike ES6 features of javascript which may not be supported in some browsers.

[Back to contents](#contents)

<a id="q267"></a>

## Q267 · What is the MEAN stack

The MEAN (MongoDB, Express, AngularJS, and Node.js) stack is the most popular open-source JavaScript software tech stack available for building dynamic web apps where you can write both the server-side and client-side halves of the web project entirely in JavaScript.

[Back to contents](#contents)

<a id="q268"></a>

## Q268 · What is obfuscation in javascript

Obfuscation is the deliberate act of creating obfuscated javascript code(i.e, source or machine code) that is difficult for humans to understand. It is something similar to encryption, but a machine can understand the code and execute it.
Let's see the below function before Obfuscation,

```javascript
function greeting() {
  console.log("Hello, welcome to JS world");
}
```

And after the code Obfuscation, it would be appeared as below,

```javascript
eval(
  (function (p, a, c, k, e, d) {
    e = function (c) {
      return c;
    };
    if (!"".replace(/^/, String)) {
      while (c--) {
        d[c] = k[c] || c;
      }
      k = [
        function (e) {
          return d[e];
        },
      ];
      e = function () {
        return "\\w+";
      };
      c = 1;
    }
    while (c--) {
      if (k[c]) {
        p = p.replace(new RegExp("\\b" + e(c) + "\\b", "g"), k[c]);
      }
    }
    return p;
  })(
    "2 1(){0.3('4, 7 6 5 8')}",
    9,
    9,
    "console|greeting|function|log|Hello|JS|to|welcome|world".split("|"),
    0,
    {}
  )
);
```

[Back to contents](#contents)

<a id="q269"></a>

## Q269 · Why do you need Obfuscation

Below are the few reasons for Obfuscation,

1. The Code size will be reduced. So data transfers between server and client will be fast.
2. It hides the business logic from outside world and protects the code from others
3. Reverse engineering is highly difficult
4. The download time will be reduced

[Back to contents](#contents)

<a id="q270"></a>

## Q270 · What is Minification

Minification is the process of removing all unnecessary characters(empty spaces are removed) and variables will be renamed without changing it's functionality. It is also a type of obfuscation .

[Back to contents](#contents)

<a id="q271"></a>

## Q271 · What are the advantages of minification

Normally it is recommended to use minification for heavy traffic and intensive requirements of resources. It reduces file sizes with below benefits,

1. Decreases loading times of a web page
2. Saves bandwidth usages

[Back to contents](#contents)

<a id="q272"></a>

## Q272 · What are the differences between obfuscation and Encryption

Below are the main differences between obfuscation and encryption,

| Feature            | Obfuscation                                     | Encryption                                                              |
| ------------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |
| Definition         | Changing the form of any data in any other form | Changing the form of information to an unreadable format by using a key |
| A key to decode    | It can be decoded without any key               | It is required                                                          |
| Target data format | It will be converted to a complex form          | Converted into an unreadable format                                     |

[Back to contents](#contents)

<a id="q273"></a>

## Q273 · What are the common tools used for minification

There are many online/offline tools to minify the javascript files,

1. Google's Closure Compiler
2. UglifyJS2
3. jsmin
4. javascript-minifier.com/
5. prettydiff.com

[Back to contents](#contents)

<a id="q395"></a>

## Q395 · How do you use javascript libraries in typescript file

It is known that not all JavaScript libraries or frameworks have TypeScript declaration files. But if you still want to use libraries or frameworks in your TypeScript files without getting compilation errors, the only solution is `declare` keyword along with a variable declaration. For example, let's imagine you have a library called `customLibrary` that doesn’t have a TypeScript declaration and have a namespace called `customLibrary` in the global namespace. You can use this library in typescript code as below,

```javascript
declare var customLibrary;
```

In the runtime, typescript will provide the type to the `customLibrary` variable as `any` type. The another alternative without using declare keyword is below

```javascript
var customLibrary: any;
```

[Back to contents](#contents)

<a id="q400"></a>

## Q400 · What is the difference between shim and polyfill

A shim is a library that brings a new API to an older environment, using only the means of that environment. It isn't necessarily restricted to a web application. For example, es5-shim.js is used to emulate ES5 features on older browsers (mainly pre IE9).
Whereas polyfill is a piece of code (or plugin) that provides the technology that you, the developer, expect the browser to provide natively.
In a simple sentence, a polyfill is a shim for a browser API.

[Back to contents](#contents)

<a id="q402"></a>

## Q402 · What is babel

Babel is a JavaScript transpiler to convert ECMAScript 2015+ code into a backwards compatible version of JavaScript in current and older browsers or environments. Some of the main features are listed below,

1. Transform syntax
2. Polyfill features that are missing in your target environment (using @babel/polyfill)
3. Source code transformations (or codemods)

[Back to contents](#contents)

<a id="q518"></a>

## Q518 · What are the best practices for optimizing JavaScript bundle size?

Optimizing bundle size improves load times, reduces bandwidth usage, and enhances user experience, especially on slow networks.

**1. Code splitting:**
```javascript
// Split by route
const Home = lazy(() => import('./routes/Home'));
const About = lazy(() => import('./routes/About'));

// Split by feature
button.addEventListener('click', async () => {
  const module = await import('./features/analytics.js');
  module.trackEvent('button_click');
});
```

**2. Tree shaking (remove unused code):**
```javascript
// Bad - imports entire library
import _ from 'lodash';
_.debounce(fn, 300);

// Good - imports only what's needed
import debounce from 'lodash/debounce';
debounce(fn, 300);

// Even better - use ES modules
import { debounce } from 'lodash-es';
```

**3. Minimize dependencies:**
```javascript
// Before - 50KB library for date formatting
import moment from 'moment';
moment().format('YYYY-MM-DD');

// After - native Intl API (0KB)
new Intl.DateTimeFormat('en-CA').format(new Date());

// Or small alternative - 2KB
import { format } from 'date-fns';
format(new Date(), 'yyyy-MM-dd');
```

**4. Use production builds:**
```javascript
// package.json
{
  "scripts": {
    "build": "NODE_ENV=production webpack --mode production"
  }
}

// React automatically removes development code
if (process.env.NODE_ENV !== 'production') {
  console.log('Development mode');
}
```

**5. Compress and minify:**
```javascript
// webpack.config.js
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin({
      terserOptions: {
        compress: {
          drop_console: true, // Remove console.logs
          drop_debugger: true
        }
      }
    })]
  }
};
```

**6. Analyze bundle:**
```bash
# Install bundle analyzer
npm install --save-dev webpack-bundle-analyzer

# Run analysis
npx webpack-bundle-analyzer stats.json
```

**7. Remove duplicate dependencies:**
```javascript
// webpack.config.js
module.exports = {
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all'
        }
      }
    }
  }
};
```

**8. Use CDN for large libraries:**
```html
<!-- Load from CDN instead of bundling -->
<script src="https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js"></script>
```

**9. Defer non-critical JavaScript:**
```html
<!-- Critical - inline or load immediately -->
<script src="critical.js"></script>

<!-- Non-critical - defer -->
<script src="analytics.js" defer></script>
<script src="social-widgets.js" async></script>
```

**10. Remove dead code:**
```javascript
// Use /* #__PURE__ */ comment for tree shaking
const result = /* #__PURE__ */ expensiveOperation();

// Configure webpack to remove unused exports
module.exports = {
  optimization: {
    usedExports: true,
    sideEffects: false
  }
};
```

**11. Optimize images and assets:**
```javascript
// Use image-webpack-loader
module.exports = {
  module: {
    rules: [{
      test: /\.(png|jpe?g|gif|svg)$/,
      use: [
        'file-loader',
        {
          loader: 'image-webpack-loader',
          options: {
            mozjpeg: { quality: 75 },
            pngquant: { quality: [0.65, 0.9] }
          }
        }
      ]
    }]
  }
};
```

**12. Enable gzip/brotli compression:**
```javascript
// Server-side compression (Express)
const compression = require('compression');
app.use(compression());

// Build-time compression
const CompressionPlugin = require('compression-webpack-plugin');
plugins: [
  new CompressionPlugin({
    algorithm: 'brotliCompress',
    test: /\.(js|css|html|svg)$/,
    threshold: 10240,
    minRatio: 0.8
  })
]
```

[Back to contents](#contents)

---

Source · [Sudheer Jonna and contributors](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998)
