// ----------------------------------------------------------------------------------------------------
// src/controller/index.js - Barrel File (Single Entry Point Exporting All Controllers)
// ----------------------------------------------------------------------------------------------------
// 💡 What is a Barrel File?
// Instead of writing 5 separate imports in routes (`user.controller.js`, `product.controller.js`, ...),
// ONE `index.js` re-exports all controllers so any route can import them cleanly from one place:
//   import { UserController, ProductController } from "../../controller/index.js";


// ====================================================================================================
// 🔧 Bug Fix: Named Exports vs. Default Exports in Barrel Files
// ====================================================================================================
// `user.controller.js` uses NAMED exports (`export { getUser, getUsers, ... }`), NOT `export default`.
// Doing `import UserController from "./user.controller.js"` crashes with a SyntaxError because no
// default export exists!
//
// ✅ Correct Way for NAMED Exports (bundles all named exports under ONE namespace object):
export * as UserController from "./user.controller.js";
// Usage in routes: `UserController.getUsers`, `UserController.createUser`, etc.


// ====================================================================================================
// Reference: How to Re-Export When a Controller Uses `export default` Instead
// ====================================================================================================
// Option A (Two-step import + export):
//   import ProductController from "./product.controller.js";
//   export { ProductController };
//
// Option B (One-line shorthand re-export):
//   export { default as ProductController } from "./product.controller.js";
