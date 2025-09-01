const express = require("express");
const router = express.Router();
const YouTubeService = require("../services/youtubeService");

router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const videos = await YouTubeService.getVideos(page, limit);
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/search", async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query;
    if (!q)
      return res.status(400).json({ error: "Query parameter is required" });
    const videos = await YouTubeService.searchVideos(q, page, limit);
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
