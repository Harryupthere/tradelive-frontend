import React from 'react';

const ComingSoon: React.FC = () => {
  return (
    <div className="container">
      {/* Background Video */}
      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Main Content */}
      <div className="main-content">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo">
            <img 
              src="/WhatsApp Image 2025-09-16 at 22.08.15.jpeg" 
              alt="TradeLive Logo" 
            />
          </div>
          <h1 className="main-title">TradeLive</h1>
          <h2 className="coming-soon">Coming Soon</h2>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
