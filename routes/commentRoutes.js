import express from "express";
import { addComment, getComments } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { commentValidation } from "../validators/commentValidator.js";
import {
  idValidation,
  validateRequest,
} from "../validators/commonValidators.js";

const router = express.Router();

// Add a comment to a ticket
router.post(
  "/:id/comments",
  idValidation,
  commentValidation,
  validateRequest,
  protect,
  addComment,
);
// Get comments for a ticket
router.get("/:id/comments", protect, getComments);

export default router;
