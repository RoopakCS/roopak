import React from 'react';
import { MapPin, ExternalLink, Download, Code, Linkedin, Github, Sun, Moon } from 'lucide-react';

const Hero = ({ isDarkMode, toggleTheme }) => {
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
            <p className="profile-title">Web Developer & UI/UX Designer</p>
            <p className="profile-location">
              <MapPin size={14} className="location-icon" />
              Ramanathapuram, Tamil Nadu
            </p>
            <p className="profile-status">
              <span className="status-dot"></span>
              Available for work
            </p>
          </div>
        </div>
        <div className="profile-right">
          <a href="/Roopak's CV.pdf" className="action-link" target='_blank'>
            <ExternalLink size={14} className="link-icon" />
            Open CV
          </a>
          {/* <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button> */}
        </div>
      </div>

      {/* Contact Row */}
      <div className="contact-row">
        <a href="mailto:roopaksenthilkumar@gmail.com" className="email-link">
          <ExternalLink size={14} className="email-icon" />
          roopaksenthilkumar@gmail.com
        </a>
        <div className="social-links">
          <a href="https://leetcode.com/u/roopaksenthilkumar/" target="_blank" rel="noopener noreferrer" className="social-link">
            <Code size={14} className="social-icon" />
            LeetCode
          </a>
          <a href="https://linkedin.com/in/roopakcs" target="_blank" rel="noopener noreferrer" className="social-link">
            <Linkedin size={14} className="social-icon" />
            LinkedIn
          </a><a href="https://github.com/RoopakCS" target="_blank" rel="noopener noreferrer" className="social-link">
            <Github size={14} className="social-icon" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
