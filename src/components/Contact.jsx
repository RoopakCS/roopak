import React from 'react';

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        
        <div className="card">
          <p style={{ fontSize: '16px', color: '#ababab', marginBottom: '24px' }}>
            I'm always open to discussing new projects, creative ideas, or opportunities 
            to be part of your visions. Feel free to reach out!
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="mailto:roopak@gmail.com" className="btn btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Send Email
            </a>
            <a href="#" className="btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
