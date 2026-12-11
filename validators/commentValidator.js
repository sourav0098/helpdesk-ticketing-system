import { body, param, validationResult } from "express-validator";

// Validate comment creation
export const commentValidation = [
  // Validate comment message
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Comment message is required")
    .isLength({ max: 2000 })
    .withMessage("Comment cannot exceed 2000 characters"),
];

