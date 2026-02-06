import React from 'react';
import { MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="education-section">
      <h2 className="education-title">Education</h2>
      <div className="education-list">
        <div className="education-item">
          <div className="education-header">
            <div className="education-left">
              <p className="education-location"><MapPin size={14} /> Chennai, Tamil Nadu</p>
              <h3 className="education-degree">Saveetha Engineering College</h3>
              <p className="education-institution">B.Tech in Information Technology</p>
            </div>
            <span className="education-date">September 2023 - May 2027</span>
          </div>
          <p className="education-desc">
            GPA: 8.4 / 10 (up to 4th semester)
          </p>
        </div>

        <div className="education-item">
          <div className="education-header">
            <div className="education-left">
              <p className="education-location"><MapPin size={14} />Ramanathapuram, Tamil Nadu</p>
              <h3 className="education-degree">Velumanickam Matric. Hr. Sec. School</h3>
              <p className="education-institution">Higher Secondary Education</p>
            </div>
            <span className="education-date">2021 - 2023</span>
          </div>
          <p className="education-desc">
            Percentage: 93%
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
