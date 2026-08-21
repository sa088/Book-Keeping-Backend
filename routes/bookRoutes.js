const express = require("express");
const router = express.Router();
const { addBook, getBooks, updateBook, deleteBook } = require("../controllers/booksController");
const { createBookValidator, updateBookValidator } = require("../validators/bookValidator");
const validate = require("../middleware/validate");

router.post("/add-book", createBookValidator, validate, addBook);
router.get("/get-books", getBooks);
router.put("/update-book/:id", updateBookValidator, validate, updateBook);
router.delete("/delete-book/:id", deleteBook);

module.exports = router;