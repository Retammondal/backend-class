// ----------------------------------------------------------------------------------------------------
// 08-express-basics.js - Express.js Setup, Routing, Responses & The 4 Ways to Send Request Data
// ----------------------------------------------------------------------------------------------------
// Setup (Terminal):
//   1. npm init -y                        --> Creates package.json (add `"type": "module"` for ESM)
//   2. npm i express                      --> Installs Express into `node_modules` & package.json
//   3. node --watch 08-express-basics.js  --> Auto-restarts server on save (or `npm run dev`)


// ====================================================================================================
// Part 1: Imports in Node.js (3 Module Types + Modern ESM JSON Import)
// ====================================================================================================
// 1. Built-in Core Module : import fs from "node:fs";            --> Uses `node:` prefix (no path)
// 2. Your Own Local File  : import util from "./own-file.js";    --> MUST provide relative path (`./`)
// 3. External npm Package : import express from "express";       --> Installed in `node_modules`;
//                                                                    NO path needed!
// 4. Local JSON in ESM    : Requires Import Attributes `with { type: 'json' }` (Node v20.10+ / v22+)

import express from "express";
import products from "./products.json" with { type: "json" };


// ====================================================================================================
// Part 2: Creating the Express App & Built-in Body-Parsing Middleware
// ====================================================================================================
// Calling `express()` returns an Express application instance (commonly named `app` or `server`).
// Under the hood, Express still uses Node's `node:http`, wrapping it with cleaner routing, automatic
// headers, and middleware support!

const app = express();

// Built-in Middlewares (MUST be registered BEFORE your routes!):
// Unlike raw `node:http` (where we manually collected Buffer chunks via `req.on('data')`), Express
// parses the incoming body into `req.body` automatically — IF we tell it which formats to accept.
// 💡 How does Express know which middleware to run?
//    It inspects the incoming REQUEST header `Content-Type` sent by the client:
//    - `Content-Type: text/plain`       --> Parsed by `express.text()`
//    - `Content-Type: application/json` --> Parsed by `express.json()`
app.use(express.text());
app.use(express.json());


// ====================================================================================================
// Part 3: Clean Routing, Status Codes & Response Methods (`res.end` vs `res.send` vs `res.json`)
// ====================================================================================================
// General Syntax: app.METHOD("Route", (req, res) => { ... })
// No more manual `if (url === "/" && method === "GET")` chains! Express gives dedicated methods:
//   app.get() | app.post() | app.put() | app.patch() | app.delete()
//
// Common REST Naming Convention:
//   "/students"     --> Retrieve ALL students
//   "/students/:id" --> Retrieve a SINGLE student by dynamic `id`

app.get("/", (req, res) => {
    // Default status code is 200 (OK). To set it explicitly:
    //   - Express method (chainable) : res.status(201).send("Hello?")
    //   - Raw Node property          : res.statusCode = 201;  (NOT `res.statusCode(201)`!)
    //
    // 🚨 Double-Response Gotcha:
    // `res.send()` ALREADY ends the response cycle (and auto-sets `Content-Type`).
    // Calling `res.end()` right after `res.send()` throws `ERR_HTTP_HEADERS_SENT`!
    // Use ONLY ONE response terminator per request path.
    res.status(201).send("Hello this is Express Server");
    // res.end("Hello How Are you?");                   // ❌ Never call after res.send()!
});

// 💡 Automatic 404 Handling:
// If a client requests a route that doesn't exist (e.g., `/random`), Express automatically responds
// with `404 Not Found` ("Cannot GET /random") — no manual `else` fallback required!


// ====================================================================================================
// Part 4: The 4 Ways Clients Send Data to the Backend
// ====================================================================================================

// Mock Database
const students = [
    { id: 1, name: "Retam" },
    { id: 2, name: "Anuska" },
    { id: 3, name: "Rishob" },
    { id: 4, name: "Rishita" }
];

// Retrieve all students (`res.json()` auto-sets `application/json` header & runs `JSON.stringify()`)
app.get("/students", (req, res) => {
    res.json(students);
});


// ----------------------------------------------------------------------------------------------------
// Way 1: Request Parameters (`req.params`) — Required Dynamic Values in the URL Path
// ----------------------------------------------------------------------------------------------------
// ❌ Static Route Approach (Not scalable — can't write a separate route for every single ID!):
app.get("/students/1", (req, res) => {
    let student = students.find((std) => std.id === 1);
    res.send(student);                                  // { id: 1, name: "Retam" }
});
// 💡 Route Order Tip: If you have both a static route (`/students/1`) and a dynamic route
//    (`/students/:id`), Express matches top-to-bottom — always put static routes ABOVE dynamic ones!

// ✅ Dynamic Route Approach (`:id` acts as a placeholder variable):
// - `req.url`    --> Full URL path string (e.g., "/students/2")
// - `req.params` --> Object mapping placeholders to values: { id: "2" }
// - Multiple params work too: `/students/:id/:roll` -> `const { id, roll } = req.params;`
// - 🚨 Always Strings: `req.params` values ALWAYS arrive as Strings, so wrap with `Number()`!

app.get("/students/:id", (req, res) => {
    const { id } = req.params;
    let student = students.find((std) => std.id === Number(id));

    // Guard Clause: If ID doesn't exist, return 404 (otherwise Express would send empty 200 OK!)
    if (student) {
        return res.json(student);                       // `return` stops execution immediately
    }

    // Method Chaining: Instead of writing `res.status(404)` and `res.json(...)` on two lines,
    // chain them cleanly in one statement:
    res.status(404).json({ message: "Not Found" });
});


// ----------------------------------------------------------------------------------------------------
// Way 2: Request Query (`req.query`) — Optional Key-Value Pairs for Filtering, Searching & Sorting
// ----------------------------------------------------------------------------------------------------
// Why not use params like `/:name/:category/:rating`? Because params are REQUIRED and positional!
// Query strings are OPTIONAL and order-independent:
//   Example URL: /products?name=usb&category=electronics
//   - `?` marks the start of the query string
//   - `&` separates multiple `key=value` pairs
//   - Do NOT put quotes in the URL (use `name=usb`, NOT `name="usb"`)
//   - `req.query` automatically becomes: { name: "usb", category: "electronics" }

app.get("/products", (req, res) => {
    const { name } = req.query;
    let result = [...products];                         // Shallow copy so original array stays safe

    if (name) {
        result = result.filter((data) =>
            data.name.toLowerCase().includes(name.toLowerCase())
        );

        if (result.length) {
            return res.json(result);                    // ✅ `return` prevents falling into 404!
        }
        return res.status(404).json({ message: "Product Not Found" });
    }

    res.json(products);                                 // No query passed -> return all products
});


// ----------------------------------------------------------------------------------------------------
// Way 3: Request Body (`req.body`)  &  Way 4: Request Headers (`req.headers`)
// ----------------------------------------------------------------------------------------------------
// - Request Body    : Used by POST / PUT / PATCH to send sensitive or bulky payloads (JSON, text).
//                     Requires `app.use(express.json())` or `app.use(express.text())` above!
// - Request Headers : Used to send metadata alongside the request (e.g., `Authorization`, `token`,
//                     `Content-Type`). Note: Node/Express converts all header keys to LOWERCASE!

app.post("/products", (req, res) => {
    console.log("Body    :", req.body);                 // Parsed JSON/text from client
    console.log("Headers :", req.headers);              // All incoming request headers
    console.log("Token   :", req.headers["token"]);     // Custom header (always lowercase key!)

    const { name, category, price } = req.body;
    let newID = products.length + 1;

    let newProduct = {
        id: newID,
        name,
        category,
        price,
        rating: 0
    };

    products.push(newProduct);                          // In-memory only (resets on server restart)

    res.status(201).json({                              // 201 = Created
        data: products,
        message: "Product created Successfully"
    });
});


// ====================================================================================================
// Part 5: Starting the Server
// ====================================================================================================
// Tip: Keeping `app.listen()` at the bottom ensures all middlewares & routes are registered first.
// Test URLs:
//   GET  http://localhost:5050/
//   GET  http://localhost:5050/students/2
//   GET  http://localhost:5050/products?name=usb
//   POST http://localhost:5050/products  (Header: Content-Type: application/json, token: xyz)

app.listen(5050, () => {
    console.log("Server Started on http://localhost:5050 ...");
});


// ====================================================================================================
// 💡 Cheat Sheet 1: The 4 Ways to Send Data to an Express Backend
// ====================================================================================================
/*
| Method         | Express Access | Required? | Example URL / Source           | Best Used For             |
| :---           | :---           | :---      | :---                           | :---                      |
| Route Params   | req.params     | Yes       | /students/42                   | Identifying 1 resource ID |
| Query String   | req.query      | Optional  | /products?name=usb&sort=asc    | Search, filter, paginate  |
| Request Body   | req.body       | Optional* | JSON/Text payload (POST/PUT)   | Creating/updating records |
| Request Header | req.headers    | Optional  | Authorization / token / type   | Auth tokens & metadata    |
*/
// (* Requires `app.use(express.json())` or `app.use(express.text())` middleware to populate `req.body`)


// ====================================================================================================
// 💡 Cheat Sheet 2: `res.end()` vs. `res.send()` vs. `res.json()`
// ====================================================================================================
/*
| Method         | Belongs To | Auto Content-Type? | Accepts Objects? | Best Used For                      |
| :---           | :---       | :---               | :---             | :---                               |
| res.end()      | Node HTTP  | No                 | No (Str/Buffer)  | Ending response with empty/raw data|
| res.send()     | Express    | Yes (auto-detects) | Yes              | Text, HTML, Buffers, general use   |
| res.json()     | Express    | Yes (always JSON)  | Yes (stringifies)| REST APIs returning JSON data      |
*/


// ====================================================================================================
// 💡 Cheat Sheet 3: Raw `node:http` (File 07) vs. Express.js (File 08)
// ====================================================================================================
/*
| Task                | Raw `node:http`                            | Express.js                         |
| :---                | :---                                       | :---                               |
| Routing             | Manual `if (url === ... && method === ...)`| `app.get()`, `app.post()`          |
| Sending JSON        | `setHeader()` + `end(JSON.stringify(...))` | `res.json(obj)`                    |
| Setting Status Code | `res.statusCode = 201`                     | `res.status(201).json(obj)`        |
| Unknown Routes (404)| Must manually write `else` fallback        | Built-in default 404 handler       |
| Reading POST Body   | Manual `req.on('data')` & `req.on('end')`  | `app.use(express.json())`          |
*/
