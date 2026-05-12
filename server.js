require("dotenv").config();
const express = require("express");
const cors = require("cors");
const compression = require("compression");
const helmet = require("helmet");
const path = require("path");
const limiter = require("./src/middleware/ratelimiter");
const connectDB = require("./src/config/db");
const initializeData = require("./src/utils/initializedata");

const app = express();
app.use(express.static(path.join(__dirname)));
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(limiter);

// DB Connection
connectDB();

// Routes
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/issues", require("./src/routes/issues"));
app.use("/api/departments", require("./src/routes/departments"));

// Serve uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    port: PORT,
    env: process.env.NODE_ENV || "development",
    db:
      require("mongoose").connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

// Error Handling
app.use((error, req, res, next) => {
  console.error(error);
  res
    .status(500)
    .json({ message: "Something went wrong", error: error.message });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  if (process.env.NODE_ENV !== "production") {
    initializeData();
  }
});
