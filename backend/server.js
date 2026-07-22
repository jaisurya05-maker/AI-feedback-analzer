const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const reportRoutes =require("./routes/reportRoutes");
const connectDB = require("./config/db");

const settingsRoutes = require("./routes/settingsRoutes");

dotenv.config();

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/product-reviews", require("./routes/productReviewRoutes"));
app.use("/api/sentiment", require("./routes/sentimentRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/settings",settingsRoutes);
app.use("/api/reports", reportRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});