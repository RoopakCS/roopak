import React from 'react';
import { ExternalLink } from 'lucide-react';

const Certifications = () => {
  return (
    <section className="certifications-section">
      <h2 className="certifications-title">Certifications</h2>
      <div className="certifications-list">
        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">Google UX Design Professional Certificate</h3>
            <p className="certification-org">Google</p>
          </div>
          <a href="https://www.coursera.org/account/accomplishments/specialization/ZID7HLFRGLU8" target="_blank" rel="noopener noreferrer" className="certification-link">View <ExternalLink size={14} /></a>
        </div>

        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">HTML and CSS in Depth</h3>
            <p className="certification-org">Meta (Coursera)</p>
          </div>
          <a href="https://www.coursera.org/account/accomplishments/certificate/UB2S8M0I8DZ0" target="_blank" rel="noopener noreferrer" className="certification-link">View <ExternalLink size={14} /></a>
        </div>

        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">Interactivity with JavaScript</h3>
            <p className="certification-org">University of Michigan (Coursera)</p>
          </div>
          <a href="https://www.coursera.org/account/accomplishments/verify/K5IJS9TSC7EU" target="_blank" rel="noopener noreferrer" className="certification-link">View <ExternalLink size={14} /></a>
        </div>

        <div className="certification-item">
          <div className="certification-info">
            <h3 className="certification-name">Connecting to MongoDB in Node.js</h3>
            <p className="certification-org">MongoDB University</p>
          </div>
          <a href="https://learn.mongodb.com/c/rs20y0DASLqf3FgdO43Amw" target="_blank" rel="noopener noreferrer" className="certification-link">View <ExternalLink size={14} /></a>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
