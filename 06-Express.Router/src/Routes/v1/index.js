// ----------------------------------------------------------------------------------------------------
// src/Routes/v1/index.js - Version 1 Router (Mounts All v1 Resource Routers)
// ----------------------------------------------------------------------------------------------------
// Mounted in `src/Routes/index.js` at: router.use("/v1", v1Api)
// Every route mounted here automatically starts with `/api/v1`!

import express from "express";
import userRoutes from "./user.route.js";
import productRoutes from "./product.route.js";
import paymentRoutes from "./payment.route.js";

const v1Api = express.Router();

// ====================================================================================================
// Mounting Resource Routers (Prefix Comparison)
// ====================================================================================================
// 1. ✅ Mounted WITH a Base Prefix (Recommended Standard):
//    Giving "/users" and "/payments" here means child route files stay short (`/` and `/:id`).
//    - GET /api/v1/users/:id     --> handled by `user.route.js`
//    - GET /api/v1/payments/:id  --> handled by `payment.route.js`
v1Api.use("/users", userRoutes);
v1Api.use("/payments", paymentRoutes);

// 2. ⚠️ Mounted WITHOUT a Base Prefix (Notice the difference!):
//    Because no prefix is passed here, `product.route.js` MUST include `/products` inside its own
//    route paths (`router.get("/products/:id", ...)`).
//    - GET /api/v1/products/:id  --> handled by `product.route.js`
//    💡 Best Practice: Prefer `v1Api.use("/products", productRoutes)` for consistency across resources!
v1Api.use(productRoutes);

export default v1Api;
