const { body } = require("express-validator");

const createBookValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Title must be between 2 and 100 characters"),

  body("author")
    .trim()
    .notEmpty()
    .withMessage("Author is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Author name must be between 2 and 100 characters"),

  body("categoryId")
    .notEmpty()
    .withMessage("Category is required")
    .isMongoId()
    .withMessage("Invalid category ID"),

  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isInt({ min: 0 })
    .withMessage("Quantity must be a positive integer"),

  body("status")
    .optional()
    .isIn(["Available", "Issued", "Damaged", "Lost"])
    .withMessage("Invalid status"),
];

const updateBookValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Title must be between 2 and 100 characters"),

  body("author")
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Author name must be between 2 and 100 characters"),

  body("categoryId").optional().isMongoId().withMessage("Invalid category ID"),

  body("quantity")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Quantity must be a positive integer"),

  body("status")
    .optional()
    .isIn(["Available", "Issued", "Damaged", "Lost"])
    .withMessage("Invalid status"),
];

module.exports = { createBookValidator, updateBookValidator };