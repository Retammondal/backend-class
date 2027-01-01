// ----------------------------------------------------------------------------------------------------
// src/Routes/v1/product.route.js - Product Resource Routes (Mounted directly on `/api/v1`)
// ----------------------------------------------------------------------------------------------------
import express from "express";

const router = express.Router();

// ====================================================================================================
// Notice Why `/products` Is Written Here
// ====================================================================================================
// In `src/Routes/v1/index.js`, this router was mounted WITHOUT a prefix: `v1Api.use(productRoutes)`.
// Therefore, we MUST include `/products` in the path here so the full URL resolves to:
//   GET http://localhost:4000/api/v1/products/:id
//
// 💡 Compare with `user.route.js` & `payment.route.js`, where the parent sets the prefix and the
//    child only defines `/:id`.

router.get("/products/:id", (req, res) => {
    res.status(200).json({
        id: req.params.id,
        data: {
            name: "ice-cream",
            email: "icecream23",
            age: 16
        }
    });
});

export default router;
