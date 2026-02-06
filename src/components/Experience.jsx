import React from 'react';
import { MapPin } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <h2 className="experience-title">Experience</h2>
      <div className="experience-list">
        <div className="experience-item">
          <div className="experience-header">
            <div className="experience-left">
              <p className="experience-location"><MapPin size={14} /> Chennai, Tamil Nadu</p>
              <h3 className="experience-company">Tech Society, Saveetha Engineering College</h3>
              <p className="experience-role">Secretary</p>
            </div>
            <span className="experience-date">2025 - Present</span>
          </div>
          <ul className="experience-points">
            <li>Led projects under the Web Development Community including the Tech Society website, a college transport application, and the HackHustle hackathon website.</li>
            <li>Organized and designed Codeception, a DevTools-based multi-stage web challenge with hidden clues and a live leaderboard.</li>
            <li>Helped students organize their own technical events.</li>
            <li>Guided students through project-based learning activities.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
