// ----------------------------------------------------------------------------------------------------
// 01-node-globals-console-process.js - globalThis, Console Methods & Node.js Process Object
// ----------------------------------------------------------------------------------------------------


// ====================================================================================================
// Part 1: globalThis (The Universal Global Object)
// ====================================================================================================
// Historically, every JavaScript environment had a DIFFERENT name for the global object:
// - Browser      --> window
// - Node.js      --> global
// - Web Workers  --> self
//
// ES2020 introduced `globalThis` as ONE standard way to access the global object everywhere!
// Anything built into the global scope (like `console`, `setTimeout`, `fetch`) lives on `globalThis`.

console.log('HII');
globalThis.console.log("Hii");                          // Identical to console.log()!

// Attaching a custom property to globalThis:
globalThis.name = "Retam";

// 💡 Clarification (Node.js vs Browser Global Scope):
// 1. In Node.js, `globalThis === global` is true. Properties added here live ONLY in this Node.js
//    runtime (they are not shared with a browser, and `window` does not exist in Node).
// 2. In a Browser, `globalThis === window` IS true. However, `globalThis` is NOT identical to the
//    entire global lexical environment: top-level `let` and `const` variables do NOT attach to
//    `globalThis` (unlike `var` in non-module browser scripts).
//    (Bonus Browser Gotcha: `window.name` is a built-in browser property that coerces values to text.)

console.log(globalThis);                                // Prints the full global object & its keys


// ====================================================================================================
// Part 2: Advanced Console Methods (Beyond console.log)
// ====================================================================================================
// The `console` object provides specialized tools for cleaner debugging, logging, and profiling.

// 1. Severity Levels (stdout vs stderr)
console.error("Error Message");                         // Prints to stderr (red in browser/devtools)
console.warn("Warning");                                // Prints a warning (yellow in browser)

// 2. Label-Based Counters
// `console.count(label)` tracks how many times that exact label has been called.
// Great for checking how many times a function or loop ran without creating a manual counter variable!
console.count("Count");                                 // Output: Count: 1
console.count("MyCount");                               // Output: MyCount: 1
console.count("Count");                                 // Output: Count: 2
console.count("Count");                                 // Output: Count: 3
console.count("MyCount");                               // Output: MyCount: 2
// 💡 Tip: Use `console.countReset("Count")` to reset a specific label back to 0.

// 3. Tabular Display (Best for Arrays of Objects)
let data = [
    {
        name: "Shivam",
        age: 20,
        gender: 'male'
    },
    {
        name: "Abhishek",
        age: 18,
        gender: 'male'
    }
];

console.table(data);                                    // Renders data as a neat ASCII/UI table!

// 💡 Bonus Console Tools to Remember:
// - console.time("tag") / console.timeEnd("tag")  --> Measures execution time in milliseconds.
// - console.clear()                               --> Clears the terminal/browser console.


