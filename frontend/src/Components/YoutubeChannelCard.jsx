import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function YouTubeChannelCard({ channelId }) {
  const [channelData, setChannelData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(false);

  const fetchChannelData = async () => {
    if (!channelId) {
      setError('Channel ID is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`http://localhost:4000/youtube/channel/${channelId}`);
      setChannelData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch channel data');
      setChannelData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRadioClick = () => {
    const newSelectedState = !selected;
    setSelected(newSelectedState);

    if (newSelectedState && !channelData) {
      fetchChannelData();
    }
  };

  // Optional: Fetch data automatically when channelId prop changes
  useEffect(() => {
    if (selected) {
      fetchChannelData();
    }
  }, [channelId]);

  return (
    <div className="youtube-card">
      <div className="card-header">
        <img
          src="https://www.google.com/images/branding/product/1x/youtube_64dp.png"
          alt="YouTube Logo"
          className="youtube-logo"
        />
        <span className="youtube-text">YouTube Channel</span>
        <input
          type="radio"
          checked={selected}
          onChange={handleRadioClick}
          className="radio-btn"
        />
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {selected && channelData && (
        <div className="channel-data">
          <div className="stats">
            <p><strong>Views:</strong> {Number(channelData.statistics.viewCount).toLocaleString()}</p>
            <p><strong>Subscribers:</strong> {Number(channelData.statistics.subscriberCount).toLocaleString()}</p>
            <p><strong>Videos:</strong> {channelData.statistics.videoCount}</p>
            <p><strong>Playlist ID:</strong> {channelData.uploadsPlaylistId}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default YouTubeChannelCard;