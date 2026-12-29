import React from 'react';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Java',
  'Python',
  'Figma',
];

const Stack = () => {
  return (
    <section id="stack" className="section-spacer scroll-reveal">
      <h2 className="mono-label">/stack</h2>

      <div className="stack-pills" role="list" aria-label="Technical skills">
        {skills.map((skill) => (
          <span key={skill} className="stack-pill" role="listitem">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Stack;
