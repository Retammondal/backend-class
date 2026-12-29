// ----------------------------------------------------------------------------------------------------
// src/Routes/index.js - Root API Router (Manages API Versions: v1, v2, v3...)
// ----------------------------------------------------------------------------------------------------
// Mounted in `src/index.js` at: app.use("/api", apiRouter)
// Every route mounted here automatically starts with `/api`!

import express from "express";
import v1Api from "./v1/index.js";
// import v2Api from "./v2/index.js";                   // Future version when v2 is ready

const router = express.Router();

// ====================================================================================================
// Version Mounting
// ====================================================================================================
// Delegates `/api/v1/*` requests to `src/Routes/v1/index.js`
router.use("/v1", v1Api);

// Adding new breaking changes later without affecting v1 users:
// router.use("/v2", v2Api);
// router.use("/v3", v3Api);

export default router;
