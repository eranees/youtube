const express = require("express")
const axios = require("axios")
const cors = require('cors')
const { config } = require("dotenv")

config()

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const PORT = process.env.PORT || 4000;

const app = express();

app.use(cors())

app.get("/youtube/channel/:channelId", async (req, res) => {
  const channelId = req.params.channelId;
  if (!channelId) {
    return res.status(400).json({ message: "Channel Id is required" });
  }

  if (!YOUTUBE_API_KEY) {
    return res.status(500).json({ message: "YOUTUBE_API_KEY not set" });
  }

  try {
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/channels",
      {
        params: {
          part: "statistics,contentDetails",
          id: channelId,
          key: YOUTUBE_API_KEY,
        },
      }
    );

    const item = response.data.items?.[0];
    if (!item) {
      return res.status(404).json({ message: "Channel not found" });
    }

    const { statistics } = item;
    const uploadsPlaylistId =
      item.contentDetails?.relatedPlaylists?.uploads ?? null;

    return res.json({
      statistics,
      uploadsPlaylistId,
    });
  } catch (error) {
    // Prefer the API error message if present
    const msg =
      error?.response?.data?.error?.message || error.message || "Unknown error";
    return res.status(500).json({ message: msg });
  }
});

// Example: health check
app.get("/health", (_, res) => res.send("OK"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});