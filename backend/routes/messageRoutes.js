
const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const { createMessage } = require("../controllers/messageController");
const { messageLimiter } = require("../middleware/rateLimiter");

// CREATE NEW MESSAGE
router.post(
  "/",
  messageLimiter,

  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required.")
      .isLength({ max: 100 })
      .withMessage("Name must be under 100 characters."),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail()
      .isLength({ max: 254 })
      .withMessage("Email is too long."),

    body("contact")
      .optional({ values: "falsy" })
      .trim()
      .isLength({ max: 20 })
      .withMessage("Contact number is too long."),

    body("subject")
      .optional()
      .trim()
      .isLength({ max: 150 })
      .withMessage("Subject is too long."),

    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message is required.")
      .isLength({ max: 5000 })
      .withMessage("Message must be under 5000 characters."),
  ],

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  },

  createMessage
);

module.exports = router;
