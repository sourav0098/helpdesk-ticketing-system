import express from "express";
import { createTicket } from "../controllers/ticketController.js";
import { protect } from "../middleware/authMiddleware.js";

// create express route
const router = express.Router();

// POST /api/tickets → Create a ticket
// Only authenticated users can create tickets using protect middleware
router.post("/", protect, createTicket);

export default router;
