const express = require("express");
const router = express.Router();
const {
    addLibraryRecord,
    getLibraryRecords,
    updateLibraryRecord,
    deleteLibraryRecord,
} = require("../controllers/libraryRecord");
const {
    createLibraryRecordValidator,
    updateLibraryRecordValidator,
} = require("../validators/libraryRecordValidator");
const validate = require("../middleware/validate");

router.post(
    "/add-library-record",
    createLibraryRecordValidator,
    validate,
    addLibraryRecord
);
router.get("/get-library-records", getLibraryRecords);
router.put(
    "/update-library-record/:id",
    updateLibraryRecordValidator,
    validate,
    updateLibraryRecord
);
router.delete("/delete-library-record/:id", deleteLibraryRecord);

module.exports = router;