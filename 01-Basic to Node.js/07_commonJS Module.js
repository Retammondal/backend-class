// ----------------------------------------------------------------------------------------------------
// 06a-commonjs-notes.js - Why Modularize, CommonJS Syntax & Module Splitting
// ----------------------------------------------------------------------------------------------------


// ====================================================================================================
// Part 1: Why Split Code into Separate Module Files?
// ====================================================================================================
// Putting every feature in one giant file becomes unreadable fast:

function createProduct() {}
function deleteProduct() {}
function addToCart() {}
function buyProduct() {}
function sendEmail() {}
function connectDb() {}

// ✅ Real-World Structure (Group related functions by responsibility):
// - user.js    --> login, register, profile
// - product.js --> createProduct, updateProduct, deleteProduct
// - email.js   --> sendEmail
// - payment.js --> addToCart, buyProduct
// - db.js      --> connectDb
// Separating features into modules improves readability, reusability, and team collaboration.


// ====================================================================================================
// Part 2: CommonJS Module Syntax (Exporting & Loading)
// ====================================================================================================
// Step 1: Export from the source file (e.g., `product.js` or `chat.cjs`):
//   - Multiple exports : module.exports = { createProduct, deleteProduct };
//   - Shorthand export : exports.createProduct = () => {};
//   - Single export    : module.exports = createProduct;
// * Note : If write multiple module.exports => only the last assignment is exported
//
// Step 2: Load in another file using `require(path)`:
//   - Whole object     : const Product = require('./product');    --> Call via Product.createProduct()
//   - Destructured     : const { createProduct } = require('./product'); --> Call createProduct() directly
//
// 💡 Why `./` in `require('./product')` instead of `require('product')`?
//   - `./` tells Node to look inside the CURRENT directory for your local file.
//   - Without `./` (e.g., `require('express')` or `require('node:fs')`), Node looks inside
//     built-in core modules or the `node_modules` folder!
//   - Notice: In CommonJS, omitting `.js` (`./product`) works automatically.


// ====================================================================================================
// Part 3: Mixing CommonJS & ES Modules (Important Rules)
// ====================================================================================================
// 1. Inside ONE single file, you CANNOT mix CommonJS (`require`/`module.exports`) and ESM (`import`/`export`).
// 2. Inside ONE project, all `.js` files follow `"type"` in `package.json`, BUT you CAN still use
//    both systems side-by-side by using explicit `.cjs` and `.mjs` extensions (or `createRequire`).


// ====================================================================================================
// 💡 Cheat Sheet: CommonJS vs. ES Modules
// ====================================================================================================
/*
| Feature           | CommonJS (CJS)                      | ES Modules (ESM)                          |
| :---              | :---                                | :---                                      |
| Syntax            | require() / module.exports          | import / export                           |
| File Extension    | .cjs (or .js when default)          | .mjs (or .js with "type": "module")       |
| File Ext in Path  | Optional for .js (./chat)           | Mandatory (./chat.js or ./chat.mjs)       |
| Loading Behavior  | Synchronous (loads on the spot)     | Asynchronous (static top-level parsing)   |
| __dirname / File  | Built-in (__dirname, __filename)    | import.meta.dirname / import.meta.filename|
*/
