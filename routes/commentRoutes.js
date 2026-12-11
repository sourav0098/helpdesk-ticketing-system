import express from "express";
import { addComment, getComments } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add a comment to a ticket
router.post("/:id/comments", protect, addComment);
// Get comments for a ticket
router.get("/:id/comments", protect, getComments);

export default router;
