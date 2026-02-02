import React from 'react';

const Projects = () => {
  return (
    <section className="projects-section">
      <div className="projects-header">
        <h2 className="projects-title">Some of my projects</h2>
        <a href="#" className="view-all-link">
          View all <span>↗</span>
        </a>
      </div>
      <div className="projects-grid">
        {/* Project 1 - Brandify */}
        <a href="#" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop" 
              alt="Brandify" 
              className="project-image"
            />
            <div className="project-image-overlay">
              <div className="overlay-content">
                <p className="overlay-text">Accelerate Your Growth with</p>
                <p className="overlay-text-bold">Proven Digital Strategies</p>
              </div>
            </div>
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Brandify</h3>
              <p className="project-type">Agency Website</p>
            </div>
            <span className="project-arrow">→</span>
          </div>
        </a>

        {/* Project 2 - Shiro */}
        <a href="#" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop" 
              alt="Shiro" 
              className="project-image"
            />
            <div className="project-image-overlay portfolio-overlay">
              <div className="overlay-mockup">
                <div className="mockup-browser"></div>
              </div>
            </div>
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Shiro</h3>
              <p className="project-type">Personal Portfolio</p>
            </div>
            <span className="project-arrow">→</span>
          </div>
        </a>

        {/* Project 3 - Vivid */}
        <a href="#" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop" 
              alt="Vivid" 
              className="project-image"
            />
            <div className="project-image-overlay app-overlay">
              <div className="phone-mockups">
                <div className="phone-mockup"></div>
                <div className="phone-mockup"></div>
              </div>
            </div>
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Vivid</h3>
              <p className="project-type">App Showcase</p>
            </div>
            <span className="project-arrow">→</span>
          </div>
        </a>

        {/* Project 4 - Capture */}
        <a href="#" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop" 
              alt="Capture" 
              className="project-image"
            />
            <div className="project-image-overlay video-overlay">
              <div className="video-grid">
                <div className="video-thumb"></div>
                <div className="video-thumb"></div>
                <div className="video-thumb"></div>
              </div>
            </div>
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Capture</h3>
              <p className="project-type">Video Agency</p>
            </div>
            <span className="project-arrow">→</span>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Projects;
