// ----------------------------------------------------------------------------------------------------
// 08-express-basics.js - Express.js Setup, Import Types, Routing & Response Methods
// ----------------------------------------------------------------------------------------------------
// Setup (Terminal):
//   1. npm init -y                   --> Creates package.json (add `"type": "module"` for ESM)
//   2. npm i express                 --> Installs Express into `node_modules` & lists it in package.json
//   3. node --watch 08-express-basics.js  (or `npm run dev`)

// ====================================================================================================
// Part 1: The 3 Types of Imports in Node.js (How Node Resolves Paths)
// ====================================================================================================
// 1. Built-in Core Module    : import fs from "node:fs";           --> Uses `node:` prefix (no path)
// 2. Your Own Local File     : import util from "./own-file.js";   --> MUST give relative path (`./`)
// 3. External npm Package    : import express from "express";      --> Installed in `node_modules`;
//                                                                      NO path needed!

import express from "express";


// ====================================================================================================
// Part 2: Creating the Express Server Instance
// ====================================================================================================
// Calling `express()` creates and returns an Express application instance (commonly named `app` or
// `server`). Under the hood, Express still uses Node's built-in `node:http` module, but wraps it
// with cleaner routing, automatic headers, and middleware support!

const server = express();


// ====================================================================================================
// Part 3: Clean Routing (No More Manual `if-else` Chains!)
// ====================================================================================================
// In raw `node:http` (File 07), we had to write: `if (url === "/" && method === "GET") { ... }`.
// In Express, every HTTP verb has its own dedicated method:
//   server.get(path, handler)    --> Read data
//   server.post(path, handler)   --> Create data
//   server.put(path, handler)    --> Replace data
//   server.patch(path, handler)  --> Partially update data
//   server.delete(path, handler) --> Delete data

// --- Route 1: Home Route (`res.send` vs `res.end`) ---
server.get("/", (req, res) => {
    // res.end("Hello this is Express Server");         // Raw Node method: sends raw data, NO auto-headers
    res.send("Hello this is Express Server");           // Express method: auto-sets `Content-Type` header!
                                                        // (String -> text/html | Object/Array -> JSON)
});

// --- Route 2: JSON API Route (`res.json`) ---
server.get("/students", (req, res) => {
    // 💡 Why `res.json()` is awesome compared to raw `node:http`:
    //   1. Automatically sets `Content-Type: application/json`
    //   2. Automatically runs `JSON.stringify()` on your JS object/array
    //   3. Automatically ends the response cycle (no separate `res.end()` needed!)
    res.json({
        name: "Retam",
        age: 16
    });
});

// 💡 Automatic 404 Handling:
// Notice we didn't write an `else { res.statusCode = 404; }` block! If a client visits an unknown
// route (e.g., `/random`), Express automatically sends a `404 Not Found` response: "Cannot GET /random".


// ====================================================================================================
// Part 4: Starting the Server
// ====================================================================================================
// Visit in Browser / Postman:
//   - http://localhost:8000/
//   - http://localhost:8000/students

server.listen(8000, () => {
    console.log("Server is Running on http://localhost:8000");
});


// ====================================================================================================
// 💡 Quick Cheat Sheet: `res.end()` vs. `res.send()` vs. `res.json()`
// ====================================================================================================
/*
| Method         | Belongs To | Auto Content-Type? | Accepts Objects? | Best Used For                      |
| :---           | :---       | :---               | :---             | :---                               |
| res.end()      | Node HTTP  | No                 | No (Str/Buffer)  | Ending response with empty/raw data|
| res.send()     | Express    | Yes (auto-detects) | Yes              | Text, HTML, Buffers, general use   |
| res.json()     | Express    | Yes (always JSON)  | Yes (stringifies)| REST APIs returning JSON data      |
*/

// ====================================================================================================
// 💡 Raw `node:http` (File 07) vs. Express.js (File 08)
// ====================================================================================================
/*
| Task                | Raw `node:http`                           | Express.js                         |
| :---                | :---                                      | :---                               |
| Routing             | Manual `if (url === ... && method === ...)`| `server.get()`, `server.post()`    |
| Sending JSON        | `setHeader()` + `end(JSON.stringify(...))`| `res.json(obj)`                    |
| Setting Status Code | `res.statusCode = 201`                    | `res.status(201).json(obj)`        |
| Unknown Routes (404)| Must manually write `else` fallback       | Built-in default 404 handler       |
| Reading POST Body   | Manual `req.on('data')` & `req.on('end')` | `server.use(express.json())`       |
*/
