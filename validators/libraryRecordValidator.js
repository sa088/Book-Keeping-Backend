const { body } = require("express-validator");

const createLibraryRecordValidator = [
    body("student")
        .trim()
        .notEmpty()
        .withMessage("Student name is required")
        .isLength({ min: 2, max: 100 })
        .withMessage("Student name must be between 2 and 100 characters"),

    body("bookId")
        .notEmpty()
        .withMessage("Book is required")
        .isMongoId()
        .withMessage("Invalid book ID"),

    body("issueDate")
        .notEmpty()
        .withMessage("Issue date is required")
        .isISO8601()
        .withMessage("Issue date must be a valid date"),

    body("returnDate")
        .notEmpty()
        .withMessage("Return date is required")
        .isISO8601()
        .withMessage("Return date must be a valid date")
        .custom((value, { req }) => {
            if (req.body.issueDate && new Date(value) < new Date(req.body.issueDate)) {
                throw new Error("Return date cannot be before the issue date");
            }
            return true;
        }),

    body("status")
        .optional()
        .isIn(["Issued", "Returned", "Overdue"])
        .withMessage("Invalid status"),
];

const updateLibraryRecordValidator = [
    body("student")
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage("Student name must be between 2 and 100 characters"),

    body("bookId").optional().isMongoId().withMessage("Invalid book ID"),

    body("issueDate").optional().isISO8601().withMessage("Issue date must be a valid date"),

    body("returnDate")
        .optional()
        .isISO8601()
        .withMessage("Return date must be a valid date")
        .custom((value, { req }) => {
            if (req.body.issueDate && new Date(value) < new Date(req.body.issueDate)) {
                throw new Error("Return date cannot be before the issue date");
            }
            return true;
        }),

    body("status")
        .optional()
        .isIn(["Issued", "Returned", "Overdue"])
        .withMessage("Invalid status"),
];

module.exports = { createLibraryRecordValidator, updateLibraryRecordValidator };