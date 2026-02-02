import React from 'react';

const Hero = () => {
  return (
    <div className="hero-content">
      {/* Profile Card */}
      <div className="profile-section">
        <div className="profile-left">
          <img 
            src="/my-photo.jpg" 
            alt="Profile" 
            className="profile-image"
          />
          <div className="profile-info">
            <h1 className="profile-name">Roopak C S</h1>
            <p className="profile-title">Web developer</p>
            <p className="profile-location">
              <span className="location-icon">📍</span>
              Ramanathapuram, Tamil Nadu
            </p>
            <p className="profile-status">
              <span className="status-dot"></span>
              Available for work
            </p>
          </div>
        </div>
        <div className="profile-right">
          <a href="#" className="action-link">
            <span className="link-icon">↗</span>
            Get Template
          </a>
          <a href="#" className="action-link">
            <span className="download-icon">↓</span>
            Download CV
          </a>
        </div>
      </div>

      {/* Contact Row */}
      <div className="contact-row">
        <a href="mailto:roopaksenthilkumar@gmail.com" className="email-link">
          <span className="email-icon">↗</span>
          roopaksenthilkumar@gmail.com
        </a>
        <div className="social-links">
          <a href="#" className="social-link">
            <span className="social-icon">𝕏</span>
            Twitter
          </a>
          <a href="#" className="social-link">
            <span className="social-icon">in</span>
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
