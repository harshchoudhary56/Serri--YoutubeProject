require("dotenv").config();

module.exports = {
  port: process.env.PORT,
  mongoUri: process.env.MONGO_URI,
  youtubeApiKeys: process.env.YOUTUBE_API_KEYS.split(",").map((key) =>
    key.trim()
  ),
  searchQuery: process.env.SEARCH_QUERY,
  fetchInterval: process.env.FETCH_INTERVAL,
  youtubeApiBaseUrl: process.env.YOUTUBE_API_BASE_URL,
};
