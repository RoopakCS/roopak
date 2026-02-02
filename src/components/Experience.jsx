import React from 'react';

const Experience = () => {
  return (
    <section className="experience-section">
      <h2 className="experience-title">Experience</h2>
      <div className="experience-list">
        <div className="experience-item">
          <div className="experience-header">
            <div className="experience-left">
              <p className="experience-location">📍 San Francisco, CA</p>
              <h3 className="experience-company">Digital Innovations Agency</h3>
              <p className="experience-role">Senior Web Designer</p>
            </div>
            <span className="experience-date">Jan 2019 - Present</span>
          </div>
          <ul className="experience-points">
            <li>Led the redesign of high-traffic websites, resulting in a 30% increase in user engagement.</li>
            <li>Managed a team of junior designers, providing mentorship and overseeing project timelines.</li>
            <li>Collaborated with cross-functional teams to develop innovative design solutions for diverse clients.</li>
            <li>Implemented responsive design principles to ensure optimal performance across all devices.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
