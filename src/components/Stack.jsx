import React from 'react';
import { skillGroups } from '../data/portfolio';

const Stack = () => {
  return (
    <section id="stack" className="section-spacer scroll-reveal">
      <h2 className="mono-label">/stack</h2>

      <div className="stack-groups" role="list" aria-label="Technical skills">
        {skillGroups.map((group) => (
          <div key={group.label} className="stack-group" role="listitem">
            <span className="stack-group-label">{group.label}</span>
            <div className="stack-pills">
              {group.items.map((skill) => (
                <span key={skill} className="stack-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;
