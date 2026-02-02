import React from 'react';

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        
        <div className="experience-card">
          <div className="experience-header">
            <div>
              <h3 className="experience-company">Tech Company Inc.</h3>
              <p className="experience-role">Senior Web Designer</p>
            </div>
            <span className="experience-date">2022 - Present</span>
          </div>
          <ul className="experience-list">
            <li>Led the redesign of the company's main product, resulting in a 40% increase in user engagement</li>
            <li>Collaborated with cross-functional teams to deliver high-quality design solutions</li>
            <li>Mentored junior designers and established design system guidelines</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;
