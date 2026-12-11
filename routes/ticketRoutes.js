import express from "express";
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  assignTicket
} from "../controllers/ticketController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorizeMiddleware.js";

// create express route
const router = express.Router();

// Only authenticated users can create tickets using protect middleware
router.post("/", protect, authorize("customer"), createTicket);
router.get("/", protect, getTickets);
router.get("/:id", protect, getTicketById);
router.put("/:id", protect, updateTicket);
router.delete("/:id", protect, deleteTicket);

// Only admins can assign tickets
router.patch("/:id/assign", protect, authorize("admin"), assignTicket);

export default router;
