const { body } = require("express-validator");

const createCategoryValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Category name is required")
        .isLength({ min: 2, max: 100 })
        .withMessage("Category name must be between 2 and 100 characters"),

    body("description")
        .trim()
        .notEmpty()
        .withMessage("Description is required")
        .isLength({ min: 5, max: 500 })
        .withMessage("Description must be between 5 and 500 characters"),

    body("status")
        .optional()
        .isIn(["Active", "Inactive"])
        .withMessage("Invalid status"),
];

const updateCategoryValidator = [
    body("name")
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage("Category name must be between 2 and 100 characters"),

    body("description")
        .optional()
        .trim()
        .isLength({ min: 5, max: 500 })
        .withMessage("Description must be between 5 and 500 characters"),

    body("status")
        .optional()
        .isIn(["Active", "Inactive"])
        .withMessage("Invalid status"),
];

module.exports = { createCategoryValidator, updateCategoryValidator };