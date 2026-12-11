import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorizeMiddleware.js";

// create express route
const router = express.Router();

// register a new user
router.post("/register", registerUser);

// login a user
router.post("/login", loginUser);

// Only admins can view the list of agents
router.get("/agents", protect, authorize("admin"), getAgents);

export default router;
