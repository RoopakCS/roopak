import React from 'react';
import { ExternalLink } from 'lucide-react';

const Stack = () => {
  return (
    <section id="stack" className="stack-section">
      <h2 className="stack-title">Skills</h2>
      <div className="stack-grid">
        {/* Languages */}
        <div className="stack-item">
          <div className="stack-icon language-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Languages</h3>
            <p className="stack-desc">C, Python, Java, HTML, CSS, JavaScript</p>
          </div>
        </div>

        {/* Technologies */}
        <div className="stack-item">
          <div className="stack-icon tech-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Technologies</h3>
            <p className="stack-desc">Git, GitHub, Node.js, Express.js, MongoDB, React.js</p>
          </div>
        </div>

        {/* Design */}
        <div className="stack-item">
          <div className="stack-icon design-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.04 10 9c0 3.31-2.69 6-6 6h-1.77c-.28 0-.5.22-.5.5 0 .12.05.23.13.33.41.47.64 1.06.64 1.67A2.5 2.5 0 0 1 12 22zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8c.28 0 .5-.22.5-.5a.54.54 0 0 0-.14-.35c-.41-.46-.63-1.05-.63-1.65a2.5 2.5 0 0 1 2.5-2.5H16c2.21 0 4-1.79 4-4 0-3.86-3.59-7-8-7z"/>
              <circle cx="6.5" cy="11.5" r="1.5"/>
              <circle cx="9.5" cy="7.5" r="1.5"/>
              <circle cx="14.5" cy="7.5" r="1.5"/>
              <circle cx="17.5" cy="11.5" r="1.5"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Design</h3>
            <p className="stack-desc">UI/UX Design, Wireframing, Prototyping, User Research</p>
          </div>
        </div>

        {/* React */}
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="stack-item">
          <div className="stack-icon react-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <circle cx="12" cy="12" r="2.5"/>
              <path d="M12 21.5c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-4c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-4c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="none"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">React.js <ExternalLink size={12} /></h3>
            <p className="stack-desc">Frontend Framework</p>
          </div>
        </a>

        {/* Node.js */}
        <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer" className="stack-item">
          <div className="stack-icon node-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Node.js <ExternalLink size={12} /></h3>
            <p className="stack-desc">Backend Runtime</p>
          </div>
        </a>

        {/* MongoDB */}
        <a href="https://mongodb.com" target="_blank" rel="noopener noreferrer" className="stack-item">
          <div className="stack-icon mongo-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
              <path d="M12 6v12"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">MongoDB <ExternalLink size={12} /></h3>
            <p className="stack-desc">NoSQL Database</p>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Stack;
