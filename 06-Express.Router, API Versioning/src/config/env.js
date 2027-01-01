// ----------------------------------------------------------------------------------------------------
// src/config/env.js - Centralized Environment Config, Fail-Fast Validation & Type Safety
// ----------------------------------------------------------------------------------------------------
// Setup (Terminal): npm i dotenv
// Folder Convention: Store configuration modules (`env.js`, `db.js`) inside `src/config/`.

import dotenv from "dotenv";

// 💡 ESM Hoisting Note:
// Even if `console.log()` is written above `import`, JavaScript hoists all static `import` statements
// to the top first — then runs top-level code in order (`console.log` -> `dotenv.config()`).
console.log("HII...........");

// Reads `.env` from the project root and loads every KEY=VALUE pair into `process.env`.
// (Note: Node v20.6+ also supports `node --env-file=.env src/index.js` without the `dotenv` package,
//  but `dotenv` remains standard across most production codebases.)
dotenv.config();


// ====================================================================================================
// Part 1: Fail-Fast Validation (Checking Required Environment Variables)
// ====================================================================================================
// Problem: If `DB_URL` or `JWT_SECRET` is missing from `.env`, the server might still boot up fine
//          and only crash LATER when a user hits a database route!
// Solution ("Fail-Fast"): Check all mandatory keys at startup and immediately throw an Error if any
//          are missing — stopping the server before it ever accepts traffic.

const requiredVariables = [
    "DB_URL"
    // Add more mandatory secrets as your app grows (e.g., "JWT_SECRET", "STRIPE_KEY")
];

for (const variable of requiredVariables) {
    // `.trim()` also catches accidental blank/whitespace-only entries like `DB_URL="   "`
    if (!process.env[variable]?.trim()) {
        throw new Error(`Missing required env: ${variable}`);
    }
}


// ====================================================================================================
// Part 2: Exporting a Single, Clean `env` Object (Type Conversion & Fallbacks)
// ====================================================================================================
// 💡 Why wrap `process.env` in our own `env` object instead of using `process.env` everywhere?
//   1. Single Setup  : No need to `import dotenv` + call `dotenv.config()` in every single file!
//   2. Type Safety   : Everything in `process.env` is a STRING. We convert numbers/booleans ONCE here.
//   3. Safe Defaults : Missing optional values (like `PORT`) gracefully fall back to a default value.
//   4. Autocomplete  : `env.DB_URL` gives IDE suggestions; `process.env.DB_ULR` fails silently on typos!

const env = {
    // `process.env.PORT` arrives as a string (e.g., "4000") or `undefined`.
    // `Number(...) || 5000` converts it to a number AND falls back to 5000 if missing OR invalid (NaN).
    PORT: Number(process.env.PORT) || 5000,
    DB_URL: process.env.DB_URL
};

// 💡 Optional Safety Lock: `Object.freeze(env)` prevents other files from mutating `env.PORT = 9999`.
export default Object.freeze(env);


// ====================================================================================================
// 💡 Quick Cheat Sheet: Common `process.env` Type Conversions
// ====================================================================================================
/*
| Data Type | Raw `.env` Entry   | Safe Conversion in `env.js`                            |
| :---      | :---               | :---                                                   |
| String    | DB_URL=mongodb://  | process.env.DB_URL                                     |
| Number    | PORT=4000          | Number(process.env.PORT) || 5000                       |
| Boolean   | IS_PROD=true       | process.env.IS_PROD === "true"  (NOT Boolean("false")) |
| Array     | ORIGINS=a.com,b.io | process.env.ORIGINS?.split(",") || []                  |
*/
