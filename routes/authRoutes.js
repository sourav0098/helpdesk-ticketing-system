import express from "express";
import { registerUser } from "../controllers/authController.js";

// create express route
const router = express.Router();

// POST /api/auth/register → Register a user
router.post("/register", registerUser);

export default router;