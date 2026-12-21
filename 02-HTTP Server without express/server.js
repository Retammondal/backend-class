// ----------------------------------------------------------------------------------------------------
// 07-node-http-module.js - Building a Raw HTTP Server (`node:http`), Routing & Auto-Reload
// ----------------------------------------------------------------------------------------------------
// `node:http` is a built-in Node.js core module that lets us create a web server directly in JS
// (no external package like Express required). Requires `"type": "module"` in package.json for import.
import http from "node:http";


// ====================================================================================================
// Part 1: Mock Data (Simulating a Database)
// ====================================================================================================
const shoes = [
    { title: "bata", price: 342 },
    { title: "rupani", price: 4534 },
    { title: "flite", price: 345 },
    { title: "relaxo", price: 5445 },
];

const phones = [
    { title: "iphone 500 pro max", price: 73649 },
    { title: "samsung 64 ulta galaxy black hole", price: 23535 },
    { title: "Iqoo 7000", price: 54523 },
    { title: "Poco 100x infinity", price: 5253253 },
];


// ====================================================================================================
// Part 2: Creating the Server Instance & Handling Requests
// ====================================================================================================
// `http.createServer(callback)` returns a brand new Server **instance** stored in `server`.
// (Instance = an individual live object created from a class/blueprint, stored in a variable).
//
// The callback runs EVERY TIME a client (browser, Postman, React app) sends a request:
//   - `request`  (req) --> Incoming details from the client (method, headers, url, body)
//   - `response` (res) --> Outgoing object we use to set headers, status codes, and send data back

const server = http.createServer((request, response) => {

    // Inspecting the incoming request
    console.log("HTTP Method :", request.method);       // e.g., GET, POST, PUT, DELETE
    console.log("Headers     :", request.headers);      // Metadata (host, user-agent, auth, etc.)
    console.log("URL         :", request.url);          // Requested path (e.g., '/', '/shoes')
    console.log("Request has arrived");

    // ------------------------------------------------------------------------------------------------
    // Manual Routing (Checking `request.url` to decide what to send back)
    // ------------------------------------------------------------------------------------------------
    let url = request.url;

    if (url === "/") {
        // Default statusCode is 200 (OK)
        response.end("Welcome to Site");

    } else if (url === "/details") {
        // `setHeader('content-type', ...)` tells the browser HOW to interpret the response:
        //   - 'text/plain'       --> Raw text
        //   - 'text/html'        --> Browser renders HTML tags like <h1>, <mark>
        //   - 'application/json' --> Structured JSON data (standard for APIs)
        response.setHeader("content-type", "text/html");

        // Status Code must be a NUMBER (e.g., 200 OK, 201 Created, 404 Not Found, 500 Server Error)
        response.statusCode = 201;

        // Examples of other response types:
        // response.end("Hello this is Response");
        // response.end("<h1>This is <mark>Heading</mark></h1>");

        response.end("<h1>Hello <mark>Guys</mark>, How are You?</h1>");
        
    } else if (url === "/shoes") {
        // `response.end()` only accepts String or Buffer -> ALWAYS wrap JS objects/arrays in stringify!
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify(shoes));

    } else if (url === "/phones") {
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify(phones));

    } else {
        // Fallback Route (404): Always set statusCode to 404, otherwise browser assumes 200 OK!
        response.statusCode = 404;
        response.end("Not Found");
    }
});


// ====================================================================================================
// Part 3: Starting the Server (Ports, URL Anatomy & Async Startup)
// ====================================================================================================
// Why do we need a Port Number?
// A single laptop can run MULTIPLE servers at once (e.g., React on 5173, Node API on 3000, DB on 5432).
// Port numbers act like apartment numbers so the OS knows WHICH server should receive each request!

server.listen(3000, () => {
    console.log("Server Started on port", 3000);
});

// 💡 Notice Execution Order:
// `console.log("Hello")` prints BEFORE `"Server Started on port 3000"` because `server.listen()`
// binds the port asynchronously and fires its callback only after the server is ready!
console.log("Hello");

// ----------------------------------------------------------------------------------------------------
// URL Anatomy:  http://localhost:3000/shoes
// ----------------------------------------------------------------------------------------------------
// - `http`      --> Protocol (use `https` only when encrypted with SSL/TLS; local dev uses `http`)
// - `localhost` --> Hostname that resolves to your own computer's loopback IP address (`127.0.0.1`)
// - `3000`      --> Port number where THIS specific Node server is listening
// - `/shoes`    --> Route / Path (captured inside `request.url`)


// ====================================================================================================
// Part 4: Auto-Restarting on Code Changes (`--watch` & `npm run dev`)
// ====================================================================================================
// Problem: By default, Node loads your file into memory ONCE. If you edit the code, you have to press
//          Ctrl + C and manually restart the server to see your changes.
//
// Solution 1 (Terminal Command - Built into Node v18.11+, no `nodemon` needed!):
//   node --watch 07-node-http-module.js
//   --> Automatically restarts the server every time you save changes to the file!
//
// Solution 2 (Shortcut via `package.json` Scripts):
//   Add `"dev": "node --watch 07-node-http-module.js"` under `"scripts"`, then run:
//   npm run dev


// ====================================================================================================
// 💡 Quick Cheat Sheet: Common HTTP Status Codes & Content-Types
// ====================================================================================================
/*
| Code | Meaning               | When to Use                                                        |
| :--- | :---                  | :---                                                               |
| 200  | OK                    | Standard successful GET / PUT request (Node's default)             |
| 201  | Created               | Successfully created a new resource (e.g., after POST)             |
| 400  | Bad Request           | Client sent invalid or missing input data                          |
| 401  | Unauthorized          | User is not logged in / missing valid auth token                   |
| 404  | Not Found             | Requested route or resource does not exist                         |
| 500  | Internal Server Error | Unexpected bug or crash on the server side                         |
*/
