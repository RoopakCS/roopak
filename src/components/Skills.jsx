import React from 'react';

const skills = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 
  'Figma', 'Framer', 'Node.js', 'GraphQL'
];

function Skills() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <h2 className="section-title">Stack</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
