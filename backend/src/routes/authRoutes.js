import express from "express";
import { loginLimiter } from "../middleware/rateLimitMiddleware.js";
import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
} from "../controllers/authController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.post("/login", loginLimiter, loginAdmin);

// Protected routes
router.post("/logout", protectAdmin, logoutAdmin);
router.get("/me", protectAdmin, getCurrentAdmin);

export default router;
