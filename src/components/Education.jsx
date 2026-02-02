import React from 'react';

const Education = () => {
  return (
    <section className="education-section">
      <h2 className="education-title">Education</h2>
      <div className="education-list">
        <div className="education-item">
          <div className="education-header">
            <div className="education-left">
              <p className="education-location">📍 Berkeley, CA</p>
              <h3 className="education-degree">Master of Science in Web Design and Development</h3>
              <p className="education-institution">University of California</p>
            </div>
            <span className="education-date">2010 - 2012</span>
          </div>
          <p className="education-desc">
            Focused on advanced web technologies, user experience design, and front-end development.
          </p>
        </div>

        <div className="education-item">
          <div className="education-header">
            <div className="education-left">
              <p className="education-location">📍 Seattle, WA</p>
              <h3 className="education-degree">Bachelor of Fine Arts in Graphic Design</h3>
              <p className="education-institution">University of Washington</p>
            </div>
            <span className="education-date">2002 - 2006</span>
          </div>
          <p className="education-desc">
            Emphasized visual communication, design principles, and digital media.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
