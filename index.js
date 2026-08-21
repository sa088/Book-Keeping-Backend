require("dotenv").config();
const cors = require("cors");
const express = require("express");
const app = express();
const port = 3000;
const connectDb = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const libraryRecordsRoutes = require("./routes/libraryRecords");
const { verifyToken } = require("./middleware/auth");

app.use(cors());
connectDb();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Book Keeping Backend");
});

app.use("/api/auth", authRoutes);
app.use("/api/books", verifyToken, bookRoutes);
app.use("/api/categories", verifyToken, categoryRoutes);
app.use("/api/library-records", verifyToken, libraryRecordsRoutes);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
