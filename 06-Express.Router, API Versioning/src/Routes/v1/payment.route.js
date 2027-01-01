// ----------------------------------------------------------------------------------------------------
// src/Routes/v1/payment.route.js - Payment Resource Routes (Mounted at `/api/v1/payments`)
// ----------------------------------------------------------------------------------------------------
import express from "express";

const router = express.Router();

// ====================================================================================================
// Mounted Prefix Flow
// ====================================================================================================
// Full URL: http://localhost:4000 + /api + /v1 + /payments + /:id
// Example : GET http://localhost:4000/api/v1/payments/99

router.get("/:id", (req, res) => {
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
