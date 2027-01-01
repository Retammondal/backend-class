// ----------------------------------------------------------------------------------------------------
// src/index.js - Main Entry Point: Express.Router, Route Mounting, API Versioning & MVC Architecture
// ----------------------------------------------------------------------------------------------------
// Run with auto-reload : npm run dev  (runs `node --watch src/index.js`)
// Entry Test URL       : http://localhost:4000/api/v1/users/33

import env from "./config/env.js"
import express from "express";
import apiRouter from "./Routes/index.js";


// Old Direct Imports (Before organizing with central `/api` + `/v1` Route Mounting):
// import userRoutes from "./Routes/v1/user.route.js";
// import productRoutes from "./Routes/v1/product.route.js";
// import paymentRoutes from "./Routes/v1/payment.route.js";

// console.log(process.env.PORT);
// console.log(process.env.NAME);
// console.log(process.env.MARKS);          --> They are always in String

const app = express();
const PORT = env.PORT;


// Parse incoming JSON request bodies so POST / PATCH routes can access `req.body`
app.use(express.json());


// ====================================================================================================
// Part 1: Health-Check Route
// ====================================================================================================
app.get("/", (req, res) => {
    res.send("Ok");
});


// ====================================================================================================
// Part 2: Route Mounting (`app.use` & `router.use`)
// ====================================================================================================
// Route Mounting attaches a modular sub-router to a URL prefix so we never repeat prefixes in routes.
//
// ❌ Old Flat Way (Mounting every resource directly inside `index.js` gets messy fast):
// app.use("/users", userRoutes);       // Sets base URL "/users" so user.route.js only writes "/:id"
// app.use(productRoutes);              // No prefix -> product.route.js must write "/products/:id"
// app.use("/payments", paymentRoutes);
//
// ✅ Clean Scalable Way (Mount ONE top-level API router that delegates to versioned routers):
app.use("/api", apiRouter);


// ====================================================================================================
// Part 3: How Express Combines Nested Router Prefixes (API Versioning Flow)
// ====================================================================================================
// API Versioning lets us evolve APIs safely without breaking existing clients/mobile apps:
//   - Old clients keep calling : http://localhost:4000/api/v1/users
//   - New clients migrate to   : http://localhost:4000/api/v2/users
//
// Step-by-Step Prefix Chain for -> GET http://localhost:4000/api/v1/users/33
//
//   1. Main Server     (`src/index.js`)                : app.use("/api", apiRouter);
//   2. API Router      (`src/Routes/index.js`)         : router.use("/v1", v1Api);
//   3. Version Router  (`src/Routes/v1/index.js`)      : v1Api.use("/users", userRoutes);
//   4. Resource Router (`src/Routes/v1/user.route.js`) : router.get("/:id", handler);
//
//   Final Combined URL:
//   http://localhost:4000  +  /api  +  /v1  +  /users  +  /33
//   = http://localhost:4000/api/v1/users/33
//
// Key Points:
//   - Each router layer adds its own URL prefix segment.
//   - Express strips the matched prefix before passing the remaining path to the child router.
//   - `:id` is a dynamic route parameter accessible via `req.params.id`.


// ====================================================================================================
// Part 4: MVC Folder Structure (Separation of Concerns)
// ====================================================================================================
// Splitting a backend into Model, View, Controller (+ Routes) keeps large projects clean & scalable:
//
// 1. M — Model (`src/model/`)
//    - Manages application data structure, schemas, and database queries.
//    - Represents database entities (e.g., User, Product, Payment):
//        User -> { name: String, email: String, age: Number, role: "seller" | "user" | "admin" }
//
// 2. V — View (`src/view/`)
//    - Presentation / UI layer (serves HTML pages or template engines like EJS / Pug from backend).
//    - When building a REST API consumed by React/Next.js, the frontend handles the View separately,
//      so `src/view/` is usually empty or omitted in pure JSON API backends!
//
// 3. C — Controller (`src/controller/`)
//    - Contains the actual route handler functions `(req, res) => { ... }`.
//    - Handles incoming request data, runs validation/business logic, talks to the Model, and decides
//      what status code + JSON response to send back.
//
// 4. Routes (`src/Routes/`)
//    - Maps HTTP methods + URL paths to the matching Controller functions (keeps URLs clean & readable).
//
// 💡 Quick MVC Request Lifecycle Cheat Sheet:
//   Client Request --> Routes (URL matching) --> Controller (Logic) --> Model (DB) --> JSON Response


// ====================================================================================================
// Part 5: Start the Server
// ====================================================================================================
app.listen(PORT, () => {
    console.log("Server is running on PORT :", PORT);
});


// Service layer --> handling Business Logic (like like,dislike)
// Repository --> Interact with DB
// Modal vs Repository --> Modal is blueprint (Defines the structure of data) where Repository Handles database operations
// Request --> Route --> Middleware --> Controller --> Service --> Repository --> Modals
// Middleware layer can also interact with Repository (Like authentication or ...)
// Then again Modals --> Repss --> Service --> Controller/Middleware sends the Response
// By writing the logics inside Controller ; file beccomes so big that's why we do this