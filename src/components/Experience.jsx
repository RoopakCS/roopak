import React from 'react';

const experiences = [
  {
    role: 'ISM Intern',
    org: 'UPS · Internship · India (On-site)',
    period: 'Dec 2026 – Present',
    logo: '/ups.webp',
    logoAlt: 'UPS logo',
    points: [],
  },
  {
    role: 'Campus Ambassador',
    org: 'OnePlus',
    period: 'Jul 2026 – Present',
    logo: '/oneplus.webp',
    logoAlt: 'OnePlus logo',
    points: [],
  },
  {
    role: 'Secretary',
    org: 'Tech Society, Saveetha Engineering College',
    period: 'Aug 2025 – Jul 2026',
    logo: '/tech-society.webp',
    logoAlt: 'Tech Society logo',
    points: [
      'Led the technical and infrastructure team for HackHustle, a national-level hackathon attracting 4,000+ registrations through Devfolio, and collaborated on developing the official event website.',
      'Designed and organized Codeception, a DevTools-based multi-stage web challenge with hidden clues and a live leaderboard for 50+ participants, while also coordinating and mentoring 90+ students during a hands-on MERN Stack workshop through live project development and troubleshooting.',
      'Led the development of the Tech Society website as part of ongoing web initiatives and digital presence improvements.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-spacer reveal reveal-delay-4">
      <h2 className="mono-label">/experience</h2>

      <div className="exp-blocks">
        {experiences.map((exp) => (
          <div key={`${exp.role}-${exp.org}`} className="exp-block">
            <div className="exp-head">
              <div className="exp-title-group">
                <span className="exp-logo-badge">
                  <img
                    src={exp.logo}
                    alt={exp.logoAlt}
                    className="exp-logo"
                  />
                </span>
                <h3 className="exp-role">{exp.role}</h3>
              </div>
              <span className="index-row-right">{exp.period}</span>
            </div>
            <p className={`exp-org${exp.points.length === 0 ? ' exp-org--solo' : ''}`}>
              {exp.org}
            </p>

            {exp.points.length > 0 ? (
              <ul className="exp-list">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
