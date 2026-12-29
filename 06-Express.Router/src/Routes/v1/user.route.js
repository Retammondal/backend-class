// ----------------------------------------------------------------------------------------------------
// src/Routes/v1/user.route.js - User Resource Routes (Mounted at `/api/v1/users`)
// ----------------------------------------------------------------------------------------------------
// Two identical ways to create an Express Router:
//   1. import express from "express"; const router = express.Router();
//   2. import { Router } from "express"; const router = Router();    <-- Cleaner named import!

import { Router } from "express";
import { UserController } from "../../controller/index.js";

const router = Router();


// ====================================================================================================
// Part 1: Inline Route Handlers (Learning Phase — Logic directly inside routes)
// ====================================================================================================
// Base URL `/api/v1/users` is already attached by parent routers!
// Notice Route Order Tip: Put static paths (e.g., `/block/:id` or `/me`) ABOVE dynamic `/:id` routes
// so Express doesn't accidentally treat `"me"` as an `:id` value!

// 1. GET All Users    --> GET    /api/v1/users
router.get("/", UserController.getUsers);

// 2. GET Single User  --> GET    /api/v1/users/:id
router.get("/:id", UserController.getUser);

// 3. CREATE User      --> POST   /api/v1/users
router.post("/", (req, res) => {
    res.status(201).json({ message: "User created", data: req.body });
});

// 4. UPDATE User      --> PATCH  /api/v1/users/:id
router.patch("/:id", (req, res) => {
    res.status(200).json({ message: `User ${req.params.id} updated`, data: req.body });
});

// 5. DELETE User      --> DELETE /api/v1/users/:id
// 🔧 Bug Fix: Original snippet used `router.patch("/:id")` for delete — DELETE must use `.delete()`!
router.delete("/:id", (req, res) => {
    res.status(200).json({ message: `User ${req.params.id} deleted` });
});

export default router;



