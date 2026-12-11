import express from "express";
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  assignTicket,
} from "../controllers/ticketController.js";
import {
  createTicketValidation,
  updateTicketValidation,
  assignTicketValidation,
  getTicketsValidation,
} from "../validators/ticketValidator.js";

import {
  idValidation,
  validateRequest,
} from "../validators/commonValidators.js";

import { getDashboardStats } from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorizeMiddleware.js";

// create express route
const router = express.Router();

// Only authenticated users can create tickets using protect middleware
router.post(
  "/",
  protect,
  authorize("customer"),
  createTicketValidation,
  validateRequest,
  createTicket,
);

// Get all tickets
router.get("/", protect, getTicketsValidation, validateRequest, getTickets);

// Get dashboard statistics (Admin only)
router.get("/analytics", protect, authorize("admin"), getDashboardStats);

// Get a single ticket
router.get(
  "/:id",
  protect,
  idValidation,
  validateRequest,
  getTicketById
);

// Update ticket details
router.put(
  "/:id",
  protect,
  idValidation,
  updateTicketValidation,
  validateRequest,
  updateTicket
);

// Delete ticket (Admin only)
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  idValidation,
  validateRequest,
  deleteTicket
);

// Assign ticket (Admin only)
router.patch(
  "/:id/assign",
  protect,
  authorize("admin"),
  idValidation,
  assignTicketValidation,
  validateRequest,
  assignTicket
);

export default router;
