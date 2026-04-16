require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use("/api/todos", require("./routes/todoRoutes"));

// Health Check
app.get("/", (req, res) => {
  res.send(`Todo API is running 2.0 with NODE_ENV ${process.env.NODE_ENV}`);
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT} with NODE_ENV ${process.env.NODE_ENV}`)
);