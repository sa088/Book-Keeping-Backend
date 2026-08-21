const mongoose = require("mongoose");
const toJSON = require("./plugins/toJSON");

const BooksSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    quantity: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["Available", "Issued", "Damaged", "Lost"],
      default: "Available",
    },
  },
  { timestamps: true },
);

toJSON(BooksSchema);

const BooksModel = mongoose.model("Book", BooksSchema);

module.exports = BooksModel;
