const cron = require("node-cron");
const YouTubeService = require("./services/youtubeService");
const config = require("./config/config");

module.exports = () => {
  // YouTubeService.syncVideos()
  //   .then(() => console.log("Initial video sync completed"))
  //   .catch((err) => console.error("Initial video sync failed:", err));

  cron.schedule(config.fetchInterval, YouTubeService.syncVideos);
};
