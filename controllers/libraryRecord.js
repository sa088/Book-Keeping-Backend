const LibraryRecordModel = require("../models/LibraryRecord");
const BookModel = require("../models/BooksModel");

const addLibraryRecord = async (req, res) => {
    try {
        const { student, bookId, issueDate, returnDate, status } = req.body;

        const book = await BookModel.findById(bookId);
        if (!book) {
            return res.status(400).json({ success: false, message: "Book not found" });
        }

        const libraryRecord = await LibraryRecordModel.create({
            book: bookId,
            student,
            issueDate,
            returnDate,
            status,
        });
        const populated = await libraryRecord.populate("book", "title");

        res.status(201).json({
            success: true,
            message: "Library record added successfully",
            data: populated,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const getLibraryRecords = async (req, res) => {
    try {
        const libraryRecords = await LibraryRecordModel.find()
            .populate("book", "title")
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: libraryRecords });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateLibraryRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const { student, bookId, issueDate, returnDate, status } = req.body;

        if (bookId) {
            const book = await BookModel.findById(bookId);
            if (!book) {
                return res.status(400).json({ success: false, message: "Book not found" });
            }
        }

        const update = {};
        if (student !== undefined) update.student = student;
        if (bookId !== undefined) update.book = bookId;
        if (issueDate !== undefined) update.issueDate = issueDate;
        if (returnDate !== undefined) update.returnDate = returnDate;
        if (status !== undefined) update.status = status;

        const libraryRecord = await LibraryRecordModel.findByIdAndUpdate(id, update, {
            new: true,
        }).populate("book", "title");

        if (!libraryRecord) {
            return res.status(404).json({ success: false, message: "Library record not found" });
        }

        res.status(200).json({
            success: true,
            message: "Library record updated successfully",
            data: libraryRecord,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const deleteLibraryRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const libraryRecord = await LibraryRecordModel.findByIdAndDelete(id);
        if (!libraryRecord) {
            return res.status(404).json({ success: false, message: "Library record not found" });
        }
        res.status(200).json({
            success: true,
            message: "Library record deleted successfully",
            data: libraryRecord,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    addLibraryRecord,
    getLibraryRecords,
    updateLibraryRecord,
    deleteLibraryRecord,
};