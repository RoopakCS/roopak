import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <h2 className="projects-title">Projects</h2>
        <a href="https://github.com/RoopakCS" target="_blank" rel="noopener noreferrer" className="view-all-link">
          View all <ExternalLink size={14} />
        </a>
      </div>
      <div className="projects-grid">
        {/* Project 1 - Motif */}
        <a href="https://motiflab.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="/Motif.png" 
              alt="Motif" 
              className="project-image"
            />
            {/* <div className="project-image-overlay">
              <div className="overlay-content">
                <p className="overlay-text">Music Composition and</p>
                <p className="overlay-text-bold">Progression Builder</p>
              </div>
            </div> */}
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Motif</h3>
              <p className="project-type">MERN, Tailwind CSS, JWT, PWA</p>
            </div>
            <ArrowRight size={18} className="project-arrow" />
          </div>
        </a>

        {/* Project 2 - Book Shelf */}
        <a href="https://roopakcs.github.io/book-shelf/" target="_blank" rel="noopener noreferrer" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="/Book Shelf.png" 
              alt="Book Shelf" 
              className="project-image"
            />
            {/* <div className="project-image-overlay portfolio-overlay">
              <div className="overlay-content">
                <p className="overlay-text">Discover and Save</p>
                <p className="overlay-text-bold">Your Favorite Books</p>
              </div>
            </div> */}
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Book Shelf</h3>
              <p className="project-type">HTML, CSS, JavaScript, OpenLibrary API</p>
            </div>
            <ArrowRight size={18} className="project-arrow" />
          </div>
        </a>
        {/* Project 3 - Thaaragai Naturals */}
        <a href="https://www.thaaragainaturals.store/" target="_blank" rel="noopener noreferrer" className="project-card">
          <div className="project-image-wrapper">
            <img 
              src="/Thaaragai-Naturals.webp" 
              alt="Thaaragai Naturals" 
              className="project-image"
            />
          </div>
          <div className="project-info">
            <div className="project-details">
              <h3 className="project-name">Thaaragai Naturals</h3>
              <p className="project-type">MERN, Tailwind CSS, JWT, PWA</p>
            </div>
            <ArrowRight size={18} className="project-arrow" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Projects;
