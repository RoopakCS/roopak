import React from 'react';

const Contact = () => {
  return (
    <section className="contact-section">
      <h2 className="contact-title">Let's talk</h2>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-group">
            <p className="contact-label">Time for me: <span className="contact-value">10:36 AM</span></p>
          </div>
          
          <div className="contact-group">
            <p className="contact-label">Email:</p>
            <a href="mailto:johnsmith@gmail.com" className="contact-link">↗ johnsmith@gmail.com</a>
          </div>
          
          <div className="contact-group">
            <p className="contact-label">Phone:</p>
            <a href="tel:+11234567890" className="contact-link">📞 (123) 456 7890</a>
          </div>
          
          <div className="contact-group">
            <p className="contact-label">Socials:</p>
            <div className="contact-socials">
              <a href="#" className="contact-social-link">𝕏 Twitter</a>
              <a href="#" className="contact-social-link">📷 Instagram</a>
              <a href="#" className="contact-social-link">💼 LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div className="contact-form-wrapper">
          <p className="form-label">Reach out:</p>
          <form className="contact-form">
            <input 
              type="text" 
              placeholder="Your name" 
              className="form-input"
            />
            <input 
              type="email" 
              placeholder="Your Email address" 
              className="form-input"
            />
            <textarea 
              placeholder="Message" 
              className="form-textarea"
              rows="5"
            ></textarea>
            <button type="submit" className="form-button">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
