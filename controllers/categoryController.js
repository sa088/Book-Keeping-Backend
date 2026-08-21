const CategoryModel = require("../models/CategoryModel");
const BookModel = require("../models/BooksModel");

const addCategory = async (req, res) => {
    try {
        const { name, description, status } = req.body;

        const existing = await CategoryModel.findOne({ name });
        if (existing) {
            return res.status(400).json({ success: false, message: "Category already exists" });
        }

        const category = await CategoryModel.create({ name, description, status });
        res.status(201).json({
            success: true,
            message: "Category added successfully",
            data: { ...category.toJSON(), books: 0 },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const getCategories = async (req, res) => {
    try {
        const categories = await CategoryModel.find().sort({ createdAt: -1 });

        const counts = await BookModel.aggregate([
            { $group: { _id: "$category", count: { $sum: 1 } } },
        ]);
        const countMap = {};
        counts.forEach((c) => {
            if (c._id) countMap[c._id.toString()] = c.count;
        });

        const data = categories.map((category) => {
            const json = category.toJSON();
            return { ...json, books: countMap[json.id] || 0 };
        });

        res.status(200).json({ success: true, data });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, status } = req.body;

        const update = {};
        if (name !== undefined) update.name = name;
        if (description !== undefined) update.description = description;
        if (status !== undefined) update.status = status;

        const category = await CategoryModel.findByIdAndUpdate(id, update, { new: true });
        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }

        const booksCount = await BookModel.countDocuments({ category: id });

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: { ...category.toJSON(), books: booksCount },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const inUse = await BookModel.exists({ category: id });
        if (inUse) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete a category that still has books assigned to it",
            });
        }

        const category = await CategoryModel.findByIdAndDelete(id);
        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            data: category,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { addCategory, getCategories, updateCategory, deleteCategory };