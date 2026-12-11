import { param, validationResult } from "express-validator";

// Validate MongoDB ID in URL parameters
export const idValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid ID")
];

// Check validation errors for any validator
export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array()
    });
  }

  next();
};