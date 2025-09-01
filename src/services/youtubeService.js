const Video = require("../models/video");
const youtubeApi = require("../utils/youtubeApi");
const config = require("../config/config");

class YouTubeService {
  static async syncVideos() {
    try {
      const lastVideo = await Video.findOne({ searchQuery: config.searchQuery })
        .sort({ publishedAt: -1 })
        .lean();

      console.log("lastVideo -> ", lastVideo);

      console.log(lastVideo == null);

      let videos;

      if (lastVideo && lastVideo.publishedAt) {
        console.log(
          `Fetching videos published after: ${lastVideo.publishedAt}`
        );
        videos = await youtubeApi.fetchVideos(
          config.searchQuery,
          config.maxResults,
          lastVideo.publishedAt
        );
      } else {
        console.log("Initial fetch: No previous videos found in database.");
        videos = await youtubeApi.fetchVideos(
          config.searchQuery,
          config.maxResults
        );
      }

      const newVideoIds = videos.map((v) => v.id.videoId);
      const existingVideos = await Video.find({
        videoId: { $in: newVideoIds },
      }).lean();

      const existingVideoIds = new Set(existingVideos.map((v) => v.videoId));

      const newVideos = videos.filter(
        (v) => !existingVideoIds.has(v.id.videoId)
      );

      if (newVideos.length > 0) {
        console.log(`Found ${newVideos.length} new videos to save.`);
        await Video.insertMany(
          newVideos
            .filter((video) => video.id.videoId)
            .map((video) => ({
              videoId: video.id.videoId,
              title: video.snippet.title,
              description: video.snippet.description,
              publishedAt: video.snippet.publishedAt,
              thumbnailUrl: {
                default: video.snippet.thumbnails.default?.url,
                medium: video.snippet.thumbnails.medium?.url,
                high: video.snippet.thumbnails.high?.url,
              },
              searchQuery: config.searchQuery,
            }))
        );
        console.log("Successfully saved new videos.");
      } else {
        console.log("No new videos found.");
      }

      console.log("Videos synced successfully");
    } catch (error) {
      console.error("Error syncing videos:", error);
    }
  }

  static async getVideos(page = 1, limit = 10) {
    const totalResults = await Video.countDocuments();
    const totalPages = Math.ceil(totalResults / limit);
    const videos = await Video.find()
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return {
      videos,
      totalResults,
      currentPage: page,
      totalPages,
    };
  }

  static async searchVideos(query, page = 1, limit = 10) {
    const searchRegex = new RegExp(query, "i");
    const searchCriteria = {
      $or: [{ title: searchRegex }, { description: searchRegex }],
    };

    const totalResults = await Video.countDocuments(searchCriteria);
    const totalPages = Math.ceil(totalResults / limit);
    const videos = await Video.find(searchCriteria)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return {
      videos,
      totalResults,
      currentPage: page,
      totalPages,
    };
  }
}

module.exports = YouTubeService;
