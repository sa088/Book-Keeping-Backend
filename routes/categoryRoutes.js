const express = require("express");
const router = express.Router();
const {
    addCategory,
    getCategories,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");
const {
    createCategoryValidator,
    updateCategoryValidator,
} = require("../validators/categoryValidator");
const validate = require("../middleware/validate");

router.post("/add-category", createCategoryValidator, validate, addCategory);
router.get("/get-categories", getCategories);
router.put("/update-category/:id", updateCategoryValidator, validate, updateCategory);
router.delete("/delete-category/:id", deleteCategory);

module.exports = router;