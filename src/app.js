const express = require("express");
const mongoose = require("mongoose");
const config = require("./config/config");
const videoRoutes = require("./routes/videos");
const startBackgroundJob = require("./backgroundJob");

const app = express();

app.use(express.json());

app.use("/api/v1/videos", videoRoutes);

mongoose
  .connect(config.mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

startBackgroundJob();

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
