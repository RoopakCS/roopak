import React from 'react';

const certifications = [
  {
    name: 'Google UX Design Professional Certificate',
    org: 'Google',
    href: 'https://www.coursera.org/account/accomplishments/specialization/ZID7HLFRGLU8',
  },
  {
    name: 'HTML and CSS in Depth',
    org: 'Meta',
    href: 'https://www.coursera.org/account/accomplishments/certificate/UB2S8M0I8DZ0',
  },
  {
    name: 'Interactivity with JavaScript',
    org: 'UMich',
    href: 'https://www.coursera.org/account/accomplishments/verify/K5IJS9TSC7EU',
  },
  {
    name: 'Connecting to MongoDB in Node.js',
    org: 'MongoDB',
    href: 'https://learn.mongodb.com/c/rs20y0DASLqf3FgdO43Amw',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-spacer">
      <h2 className="mono-label">/certifications</h2>

      <div className="index-list">
        {certifications.map((cert) => (
          <a
            key={cert.name}
            href={cert.href}
            target="_blank"
            rel="noopener noreferrer"
            className="index-list-row"
          >
            <span className="index-row-title">{cert.name}</span>
            <span className="index-row-right">{cert.org}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
