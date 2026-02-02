import React from 'react';

const Certifications = () => {
  return (
    <section className="certifications-section">
      <h2 className="certifications-title">Certifications</h2>
      <div className="certifications-list">
        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">Certified Web Developer (CWD)</h3>
            <p className="certification-org">International Web Association, 2021</p>
          </div>
          <a href="#" className="certification-link">View ↗</a>
        </div>

        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">User Experience (UX) Design Certification</h3>
            <p className="certification-org">Nielsen Norman Group, 2018</p>
          </div>
          <a href="#" className="certification-link">View ↗</a>
        </div>

        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">Advanced HTML5 and CSS3 Specialist</h3>
            <p className="certification-org">W3Schools, 2016</p>
          </div>
          <a href="#" className="certification-link">View ↗</a>
        </div>

        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">Google Analytics Individual Qualification (GAIQ)</h3>
            <p className="certification-org">Google, 2015</p>
          </div>
          <a href="#" className="certification-link">View ↗</a>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
