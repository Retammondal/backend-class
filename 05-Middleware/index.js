// ----------------------------------------------------------------------------------------------------
// 10-express-middleware.js - Express Middleware (Global, Static Files, Route-Level & Chaining)
// ----------------------------------------------------------------------------------------------------
import express from "express";
import path from "node:path";                         // Use `node:` prefix for built-in core modules

const app = express();
const PORT = 5007;


// ====================================================================================================
// Concept: What is Middleware in Express.js?
// ====================================================================================================
// Middleware is a function that executes BETWEEN receiving an incoming request and sending a response.
//
// Lifecycle Flow:
//   Client Request --> Global Middleware(s) --> Route Middleware(s) --> Route Handler --> Response
//
// Every standard middleware receives 3 parameters: `(req, res, next)`
//   - `req`  (Object)   --> Incoming request object
//   - `res`  (Object)   --> Outgoing response object
//   - `next` (Function) --> Passes control to the NEXT middleware/handler in the stack
//
// A middleware function can do 4 things:
//   1. Access and modify the `req` and `res` objects (e.g., attach headers or `req.user`).
//   2. Execute additional logic (logging, authentication, validation, rate limiting).
//   3. Pass control forward to the next function using `next()`.
//   4. End the request-response cycle early by sending a response (e.g., `res.status(403).json(...)`).
//
// 🚨 Golden Rule: A middleware MUST either call `next()` OR send a response — otherwise the request
//    will hang forever until the client times out!


// ====================================================================================================
// Part 1: Global (Application-Level) Middleware — `app.use()`
// ====================================================================================================
// Registering middleware with `app.use(fn)` runs it on EVERY incoming request (regardless of HTTP
// method or route), as long as it is registered ABOVE your routes!
// 💡 JS Note: Calling `app.use(globalMiddleware)` before defining it works ONLY because `function`
//    declarations are hoisted. If you write `const globalMiddleware = () => {}`, define it first!

app.use(globalMiddleware);

function globalMiddleware(req, res, next) {
    // Attaches a custom response header to EVERY response sent by this server
    res.setHeader("owner", "Retam Mondal");
    next();                                             // Pass control to the next middleware/route
}


// ====================================================================================================
// Part 2: Built-in Static File Middleware — `express.static()`
// ====================================================================================================
// `express.static(folderPath)` serves static assets (HTML, CSS, client JS, images, PDFs) directly.
//
// 💡 Why put static files inside a dedicated `public/` folder?
//    Never expose your project root (`.`), otherwise visitors could download private backend files
//    like `index.js`, `package.json`, or `.env` straight from the browser!
//
// 💡 Why `path.join(import.meta.dirname, "public")`?
//    Using `import.meta.dirname` (ESM equivalent of `__dirname`) guarantees Express finds `public/`
//    even if you launch the server from a different terminal directory.

// 1. Mounted at root: `public/logo.png` is accessible at `http://localhost:5007/logo.png`
//    ⚠️ Order Gotcha: If `public/index.html` exists, this middleware serves it for `GET /` and
//       `app.get("/")` below will NEVER be reached!
app.use(express.static(path.join(import.meta.dirname, "public")));

// 2. Mounted with a Virtual Path Prefix (`/owner`):
//    `public/logo.png` is ALSO accessible at `http://localhost:5007/owner/logo.png`.
//    (`/owner` does NOT exist as a real folder on disk — it acts as a virtual URL prefix/namespace!)
app.use("/owner", express.static(path.join(import.meta.dirname, "public")));


// ====================================================================================================
// Part 3: Basic Route
// ====================================================================================================
app.get("/", (req, res) => {
    // Receives the `owner: Retam Mondal` header automatically from `globalMiddleware`
    res.send("Ok");
});


// ====================================================================================================
// Part 4: Route-Level Middleware & Middleware Chaining
// ====================================================================================================
// Unlike `app.use()` (runs everywhere), route-level middleware is passed directly to a specific route
// and runs ONLY when that exact method + URL matches.

// --- Step 1 in Chain: Authorization Guard Middleware ---
function middleware(req, res, next) {
    console.log("Middleware executing..");

    const id = Number(req.params.id);
    const isOwner = id === 5;

    if (isOwner) {
        return next();                                  // `return` stops this function & moves forward
    }

    // If NOT owner, short-circuit the chain! `updateProfile` will NEVER run.
    // 💡 HTTP Status Note: 403 = Forbidden (known user, no permission) | 401 = Unauthorized (not logged in)
    res.status(403).json({
        success: false,
        message: "Forbidden: You are not the owner"
    });
}

// --- Step 2 in Chain: Route Handler ---
function updateProfile(req, res, next) {
    res.json({
        success: true,
        message: "Profile Updated"
    });

    // 💡 Chaining Demo vs. Best Practice:
    // Calling `next()` here passes execution to the 3rd callback below (e.g., for post-response logging).
    // Normally, once you send a response (`res.json`), you do NOT need `next` — and if any later
    // middleware tries to modify headers or send another response, Express throws ERR_HTTP_HEADERS_SENT!
    next();
}

// --- Middleware Chain (Multiple functions run left-to-right in strict order) ---
// Execution order for `PATCH /profile/5`:
//   globalMiddleware -> middleware (calls next) -> updateProfile (sends JSON + calls next) -> logger
// Execution order for `PATCH /profile/2`:
//   globalMiddleware -> middleware (sends 403, stops here — updateProfile NEVER runs!)
app.patch("/profile/:id", middleware, updateProfile, () => {
    console.log("hello");                               // Runs ONLY after `updateProfile` calls `next()`
});


// ====================================================================================================
// Part 5: Starting the Server
// ====================================================================================================
app.listen(PORT, () => {
    console.log("Server is running on port :", PORT);
});


// ====================================================================================================
// 💡 Quick Cheat Sheet: The 5 Types of Express Middleware
// ====================================================================================================
/*
| Middleware Type   | How It's Registered / Signature      | Common Examples / Use Cases              |
| :---              | :---                                 | :---                                     |
| Application-Level | `app.use(fn)`                        | Global headers, request logging, auth    |
| Route-Level       | `app.patch("/path", mw1, mw2, fn)`   | Protect specific routes (owner/admin)    |
| Built-in          | `express.json()`, `express.static()` | Parse JSON/text bodies, serve `public/`  |
| Third-Party       | `app.use(cors())`, `app.use(morgan)` | CORS headers, HTTP logs, cookies, helmet |
| Error-Handling    | `(err, req, res, next) => { ... }`   | Centralized crash/error JSON responses   |
*/
