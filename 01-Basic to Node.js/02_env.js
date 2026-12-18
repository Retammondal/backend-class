// ----------------------------------------------------------------------------------------------------
// 02-node-env-variables.js - Environment Variables, NODE_ENV & .env Files
// ----------------------------------------------------------------------------------------------------


// ====================================================================================================
// Part 1: The Problem (Never Hardcode Credentials!)
// ====================================================================================================
// ❌ BAD PRACTICE: Hardcoding secrets directly inside your source code
const DB_USERNAME = 'db';
const DB_PASSWORD = 'pass';

// Why is this dangerous?
// 1. Security Leak: When you push this file to GitHub, your passwords/API keys become publicly visible.
// 2. Multiple Environments: Real apps run in different environments — Development (your laptop),
//    Testing (QA/CI servers), and Production (live users) — each needing DIFFERENT credentials/DBs!


// ====================================================================================================
// Part 2: Handling Different Environments (`NODE_ENV`)
// ====================================================================================================
// `NODE_ENV` is the industry-standard variable used to tell Node.js which mode the app is running in.
// Fallback pattern: If `process.env.NODE_ENV` is not set, safely default to "development".

let DB_Username;
let DB_Password;

const NODE_ENV = process.env.NODE_ENV || "development";

if (NODE_ENV === 'development') {
    // Load local database credentials, enable verbose logs, etc.
    DB_Username = process.env.DB_Username;
    DB_Password = process.env.DB_Password;
    console.log("Running in DEVELOPMENT mode");
} else if (NODE_ENV === 'production') {
    // Load live production database credentials, hide stack traces, etc.
    DB_Username = process.env.PROD_DB;
    DB_Password = process.env.DB_Password;
    console.log("Running in PRODUCTION mode");
}


// ====================================================================================================
// Part 3: Reading & Passing `process.env` via Terminal
// ====================================================================================================
// `process.env` is an object containing all environment variables from your OS + your custom variables.
console.log(process.env);                               // Prints all OS & custom env variables

// Method A: Passing variables directly in the terminal (Inline)
// - Mac / Linux / Git Bash : DB_Username=db DB_Password=pass node env.js
// - Windows PowerShell     : $env:DB_Username="db"; $env:DB_Password="pass"; node env.js
// - Windows CMD            : set DB_Username=db && set DB_Password=pass && node env.js

DB_Username = process.env.DB_Username;
DB_Password = process.env.DB_Password;

console.log("Username:", DB_Username);                  // Output: db
console.log("Password:", DB_Password);                  // Output: pass


// ====================================================================================================
// Part 4: Loading `.env` Files Automatically (Modern Node.js)
// ====================================================================================================
// Typing variables in the terminal every time is painful. Instead, store them in a `.env` file!
//
// Method B: Built-in Node.js Flag (Node v20.6+ — no extra npm package required!)
// Terminal Command:
//   node --env-file=.env env.js
//
// This automatically reads every KEY=VALUE pair from `.env` and injects them into `process.env`
// before running `env.js`!
//
// 💡 Legacy / Older Projects Note:
// Before Node v20.6, developers installed the `dotenv` npm package and wrote `import 'dotenv/config'`
// at line 1. Both achieve the exact same result.

// 💡 Crucial Gotchas to Remember:
// 1. Everything is a String: `process.env.PORT` is `"3000"` (string), and `process.env.DEBUG="false"`
//    is a TRUTHY string! Convert numbers with `Number()` and check booleans via `=== "true"`.
// 2. Case-Sensitive: `DB_Username` and `DB_USERNAME` are treated as two different keys on Linux/Mac.
// 3. Naming Convention: UPPER_SNAKE_CASE (e.g., `DB_USERNAME`, `API_KEY`) is the universal standard.
