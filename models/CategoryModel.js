const mongoose = require("mongoose");
const toJSON = require("./plugins/toJSON");

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    description: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  { timestamps: true },
);

toJSON(CategorySchema);

const CategoryModel = mongoose.model("Category", CategorySchema);

module.exports = CategoryModel;