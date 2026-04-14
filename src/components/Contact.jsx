import React from 'react';
import { ExternalLink, Phone, Linkedin, Github, Code } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Let's talk</h2>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-group">
            <p className="contact-label">Location: <span className="contact-value">Ramanathapuram, India</span></p>
          </div>
          
          <div className="contact-group">
            <p className="contact-label">Email:</p>
            <a href="mailto:roopaksenthilkumar@gmail.com" className="contact-link"><ExternalLink size={14} /> roopaksenthilkumar@gmail.com</a>
          </div>
          
          <div className="contact-group">
            <p className="contact-label">Phone:</p>
            <a href="tel:+919994454835" className="contact-link"><Phone size={14} /> +91 99944 54835</a>
          </div>
          
          <div className="contact-group">
            <p className="contact-label">Socials:</p>
            <div className="contact-socials">
              <a href="https://linkedin.com/in/roopakcs" target="_blank" rel="noopener noreferrer" className="contact-social-link"><Linkedin size={14} /> LinkedIn</a>
              <a href="https://github.com/RoopakCS" target="_blank" rel="noopener noreferrer" className="contact-social-link"><Github size={14} /> GitHub</a>
              <a href="https://leetcode.com/u/roopaksenthilkumar/" target="_blank" rel="noopener noreferrer" className="contact-social-link"><Code size={14} /> LeetCode</a>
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
