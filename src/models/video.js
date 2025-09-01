const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    videoId: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    publishedAt: {
      type: Date,
      required: true,
      index: true,
    },
    thumbnails: {
      default: String,
      medium: String,
      high: String,
    },
    searchQuery: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Video", videoSchema);
