import React from 'react';

const VideoPlayer = ({ videoUrl, title }) => {
  return (
    <div className="video-player">
      <h3>{title}</h3>
      <div className="video-container">
        <video controls width="100%">
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default VideoPlayer;