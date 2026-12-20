// ----------------------------------------------------------------------------------------------------
// 06b-es-module.mjs - ES Module Imports, `import.meta` & Using `createRequire`
// ----------------------------------------------------------------------------------------------------


// ====================================================================================================
// Part 1: Importing ES Modules (Default vs. Named Imports)
// ====================================================================================================
// Just like React:
// - Default Export -> Imported WITHOUT curly braces; you can rename it anything (e.g., `retam`).
// - Named Exports  -> Imported INSIDE curly braces; names MUST match the exported names exactly.
//
// 🚨 Crucial ESM Rule:
// Unlike CommonJS, ES Module imports REQUIRE the exact file extension (e.g., `./chat.mjs` or `./chat.js`)!

import retam from "./chat.mjs";                         // Default export (renamed freely to `retam`)
import { deleteChat, createChat } from "./chat.mjs";    // Named exports (exact names in `{}`)

// import chat from "./chat.js";                        // Works IF package.json has "type": "module"
// import chatObj from "./chat.cjs";                    // 💡 Works too! Imports module.exports as an
                                                        // object -> call `chatObj.chat()`, NOT `chatObj()`!

retam();                                                // Output: Hello
deleteChat();                                           // Output: Deleting Chat
createChat();                                           // Output: Creating Chat


// ====================================================================================================
// Part 2: Why `__dirname` & `__filename` Fail in ESM (And the Modern Fix)
// ====================================================================================================
// console.log(__dirname);                              // ❌ ReferenceError: __dirname is not defined
// console.log(__filename);                             // ❌ ReferenceError: __filename is not defined

// ES Modules replace them with the `import.meta` metadata object:
console.log(import.meta);                               // Contains url, dirname, filename, resolve()
console.log(import.meta.dirname);                       // ✅ Direct ESM replacement for __dirname (Node 20.11+)
console.log(import.meta.filename);                      // ✅ Direct ESM replacement for __filename (Node 20.11+)

// 💡 Correction Note:
// Do NOT wrap `import.meta.dirname` inside `createRequire()`! `createRequire` returns a `require`
// function, not a folder path. Read `import.meta.dirname` and `import.meta.filename` directly.


// ====================================================================================================
// Part 3: Loading CommonJS Files/Packages inside an ES Module (`createRequire`)
// ====================================================================================================
// Problem: What if your project uses ES Modules, but you need `require()` for a `.cjs` file,
// a legacy CommonJS package, or importing a `.json` file directly?
// Solution: Use `createRequire(import.meta.url)` from `'node:module'` to build a `require` function!

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);         // Recreates CommonJS `require()` inside ESM

// Must include `.cjs` extension explicitly when requiring a `.cjs` file
const Product = require("./chat.cjs");
Product.chat();                                         // Calls `chat()` exported from chat.cjs


// ----------------------------------------------------------------------------------------------------
// 💡 Setup Notes: `package.json` & `npm init`
// ----------------------------------------------------------------------------------------------------
// How does Node.js know whether `.js` files use CommonJS (`require`) or ES Modules (`import`)?
// It checks `"type"` inside `package.json`:
//   - "type": "commonjs" (Default if omitted) --> `.js` files run as CommonJS
//   - "type": "module"                        --> `.js` files run as ES Modules
//
// Generating `package.json`:
//   - `npm init`    --> Creates `package.json` by asking interactive questions in the terminal.
//   - `npm init -y` --> Skips all prompts and auto-answers "yes" to every question!
//   - Always run it ONCE in your project's root folder (NOT separately for every single file).
//
// Explicit File Extensions (Override `package.json` anywhere):
//   - `.cjs` --> ALWAYS treated as CommonJS (`require` / `module.exports`), regardless of package.json.
//   - `.mjs` --> ALWAYS treated as ES Module (`import` / `export`), regardless of package.json.
