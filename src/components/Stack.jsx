import React from 'react';

const Stack = () => {
  return (
    <section className="stack-section">
      <h2 className="stack-title">Stack</h2>
      <div className="stack-grid">
        <a href="#" className="stack-item">
          <div className="stack-icon framer-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Framer <span>↗</span></h3>
            <p className="stack-desc">No-code web design.</p>
          </div>
        </a>

        <a href="#" className="stack-item">
          <div className="stack-icon figma-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <circle cx="12" cy="12" r="4"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Design <span>↗</span></h3>
            <p className="stack-desc">General Design Tool</p>
          </div>
        </a>

        <a href="#" className="stack-item">
          <div className="stack-icon notion-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <rect x="4" y="4" width="16" height="16" rx="3"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Managment <span>↗</span></h3>
            <p className="stack-desc">Project Managment</p>
          </div>
        </a>

        <a href="#" className="stack-item">
          <div className="stack-icon stripe-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <circle cx="8" cy="12" r="3"/>
              <circle cx="16" cy="12" r="3"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Payments <span>↗</span></h3>
            <p className="stack-desc">Payment Platform</p>
          </div>
        </a>

        <a href="#" className="stack-item">
          <div className="stack-icon zoom-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <circle cx="12" cy="12" r="8"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Meetings <span>↗</span></h3>
            <p className="stack-desc">Collaboration</p>
          </div>
        </a>

        <a href="#" className="stack-item">
          <div className="stack-icon discord-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6l-8-4z"/>
            </svg>
          </div>
          <div className="stack-info">
            <h3 className="stack-name">Calls <span>↗</span></h3>
            <p className="stack-desc">Communication</p>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Stack;
