import express from "express";
import { createTicket } from "../controllers/ticketController.js";

// create express route
const router = express.Router();

// POST /api/tickets → Create a ticket
router.post("/", createTicket);

export default router;
