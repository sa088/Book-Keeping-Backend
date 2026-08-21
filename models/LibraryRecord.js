const mongoose = require("mongoose");
const toJSON = require("./plugins/toJSON");

const LibraryRecordSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    student: { type: String, required: true, trim: true },
    issueDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["Issued", "Returned", "Overdue"],
      default: "Issued",
    },
  },
  { timestamps: true },
);

toJSON(LibraryRecordSchema);

const LibraryRecordModel = mongoose.model("LibraryRecord", LibraryRecordSchema);

module.exports = LibraryRecordModel;