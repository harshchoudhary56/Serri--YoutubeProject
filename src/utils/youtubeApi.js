const axios = require("axios");
const config = require("../config/config");

let currentApiKeyIndex = 0;

class YouTubeApi {
  static async fetchVideos(searchQuery, maxResults = 50, lastVideoTimestamp) {
    try {
      const apiKey = config.youtubeApiKeys[currentApiKeyIndex];

      console.log("apiKey -> ", apiKey);

      if (!apiKey) {
        throw new Error(
          "All API keys have been exhausted. Please check your quotas."
        );
      }

      console.log("apiKey -> ", apiKey);

      let response;

      if (lastVideoTimestamp) {
        response = await axios.get(`${config.youtubeApiBaseUrl}/search`, {
          params: {
            part: "snippet",
            q: searchQuery,
            maxResults,
            key: apiKey,
          },
          headers: {
            Accept: "application/json",
          },
        });
      } else {
        response = await axios.get(`${config.youtubeApiBaseUrl}/search`, {
          params: {
            part: "snippet",
            q: searchQuery,
            maxResults,
            key: apiKey,
            publishedAfter: lastVideoTimestamp,
          },
          headers: {
            Accept: "application/json",
          },
        });
      }
      return response.data.items;
    } catch (error) {
      if (error.response?.status === 403 || error.response?.status === 400) {
        console.warn(
          `Quota exceeded for API key: ${config.youtubeApiKeys[currentApiKeyIndex]}.`
        );
        currentApiKeyIndex = currentApiKeyIndex + 1;
        if (currentApiKeyIndex >= config.youtubeApiKeys.length) {
          throw new Error("All provided API keys have been exhausted.");
        }
        console.log("Switching to next API key...");
        return this.fetchVideos(searchQuery, maxResults, lastVideoTimestamp);
      }
      throw error;
    }
  }
}

module.exports = YouTubeApi;
