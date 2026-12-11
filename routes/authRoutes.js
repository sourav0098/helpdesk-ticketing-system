import express from "express";
import {
  registerUser,
  loginUser,
  getAgents,
  createAgent,
  getUsers,
  updateUserStatus,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorizeMiddleware.js";
import {
  registerValidation,
  loginValidation,
} from "../validators/authValidator.js";

import { validateRequest } from "../validators/commonValidators.js";

// create express route
const router = express.Router();

// register a new user
router.post("/register", registerValidation, validateRequest, registerUser);

// login a user
router.post("/login", loginValidation, validateRequest, loginUser);

// Only admins can view the list of agents
router.get("/agents", protect, authorize("admin"), getAgents);

// Only admins can create agent accounts
router.post("/agents", protect, authorize("admin"), createAgent);

// Only admins can view all users
router.get("/users", protect, authorize("admin"), getUsers);

// Only admins can activate or deactivate accounts
router.patch(
  "/users/:id/status",
  protect,
  authorize("admin"),
  updateUserStatus,
);

export default router;
