const BookModel = require("../models/BooksModel");
const CategoryModel = require("../models/CategoryModel");
const LibraryRecordModel = require("../models/LibraryRecord");

const addBook = async (req, res) => {
    try {
        const { title, author, categoryId, quantity, status } = req.body;

        const category = await CategoryModel.findById(categoryId);
        if (!category) {
            return res.status(400).json({ success: false, message: "Category not found" });
        }

        const existing = await BookModel.findOne({ title, author });
        if (existing) {
            return res.status(400).json({ success: false, message: "Book already exists" });
        }

        const book = await BookModel.create({
            title,
            author,
            category: categoryId,
            quantity,
            status,
        });
        const populated = await book.populate("category", "name");

        res.status(201).json({
            success: true,
            message: "Book added successfully",
            data: populated,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const getBooks = async (req, res) => {
    try {
        const books = await BookModel.find()
            .populate("category", "name")
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: books });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, categoryId, quantity, status } = req.body;

        if (categoryId) {
            const category = await CategoryModel.findById(categoryId);
            if (!category) {
                return res.status(400).json({ success: false, message: "Category not found" });
            }
        }

        const update = {};
        if (title !== undefined) update.title = title;
        if (author !== undefined) update.author = author;
        if (categoryId !== undefined) update.category = categoryId;
        if (quantity !== undefined) update.quantity = quantity;
        if (status !== undefined) update.status = status;

        const book = await BookModel.findByIdAndUpdate(id, update, { new: true }).populate(
            "category",
            "name"
        );

        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" });
        }

        res.status(200).json({ success: true, message: "Book updated successfully", data: book });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        const inUse = await LibraryRecordModel.exists({ book: id, status: { $ne: "Returned" } });
        if (inUse) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete a book that has active library records",
            });
        }

        const book = await BookModel.findByIdAndDelete(id);
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" });
        }

        res.status(200).json({ success: true, message: "Book deleted successfully", data: book });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { addBook, getBooks, updateBook, deleteBook };