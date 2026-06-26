const express = require("express");
const connectDB = require("./config/db");

const app = express();


// MongoDB Connection
connectDB();


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// EJS setup
app.set("view engine", "ejs");


// Home - Feedback Form
app.get("/", (req, res) => {
    res.render("feedback");
});


// Feedback API
app.use("/api/feedback", require("./routes/feedbackRoutes"));


// Admin Dashboard
app.use("/admin", require("./routes/adminRoutes"));


// Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});