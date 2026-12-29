import React from 'react';

const certifications = [
  {
    name: 'Foundational C# with Microsoft',
    org: 'freeCodeCamp · Oct 2026',
    href: 'https://freecodecamp.org/certification/roopakcs/foundational-c-sharp-with-microsoft',
  },
  {
    name: 'SQL Essential Training',
    org: 'LinkedIn · Aug 2026',
    href: 'https://www.linkedin.com/learning/certificates/fe16a06000cf034c4955da6b543053449a9c172ad13e1f27d67c385d0905c087/',
  },
  {
    name: 'Google UX Design Specialization',
    org: 'Google · Nov 2025',
    href: 'https://www.coursera.org/account/accomplishments/specialization/ZID7HLFRGLU8',
  },
  {
    name: 'Connecting to MongoDB in Node.js',
    org: 'MongoDB · Jun 2025',
    href: 'https://learn.mongodb.com/c/rs20y0DASLqf3FgdO43Amw',
  },
  {
    name: 'Interactivity with JavaScript',
    org: 'UMich · Nov 2024',
    href: 'https://www.coursera.org/account/accomplishments/verify/K5IJS9TSC7EU',
  },
  {
    name: 'HTML and CSS in depth',
    org: 'Meta · Sep 2024',
    href: 'https://www.coursera.org/account/accomplishments/certificate/UB2S8M0I8DZ0',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-spacer scroll-reveal">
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
