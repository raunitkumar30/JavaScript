// 5. Try accessing a let variable before declaring it — what error do you see?

console.log(a);
let a=5;


// following output appears
// PS C:\Users\rauni\Desktop\WebDev\Javascript\Chapter_1> node question5.js
// C:\Users\rauni\Desktop\WebDev\Javascript\Chapter_1\question5.js:3
// console.log(a);
//             ^

// ReferenceError: Cannot access 'a' before initialization
//     at Object.<anonymous> (C:\Users\rauni\Desktop\WebDev\Javascript\Chapter_1\question5.js:3:13)
//     at Module._compile (node:internal/modules/cjs/loader:1872:14)
//     at Object..js (node:internal/modules/cjs/loader:2003:10)
//     at Module.load (node:internal/modules/cjs/loader:1594:32)
//     at Module._load (node:internal/modules/cjs/loader:1396:12)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
//     at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//     at node:internal/main/run_main_module:33:47

// Node.js v24.19.0
// PS C:\Users\rauni\Desktop\WebDev\Javascript\Chapter_1> 