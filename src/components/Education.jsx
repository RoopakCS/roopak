import React from 'react';

const education = [
  {
    school: 'Saveetha Engineering College',
    detail: 'B.Tech in Information Technology · GPA 8.4/10',
    period: '2023 – 2027',
  },
  {
    school: 'Velumanickam Matric. Hr. Sec. School',
    detail: 'Higher Secondary Education · 93%',
    period: '2021 – 2023',
  },
];

const Education = () => {
  return (
    <section id="education" className="section-spacer scroll-reveal">
      <h2 className="mono-label">/education</h2>

      <div className="index-list">
        {education.map((item) => (
          <div key={item.school} className="index-list-row">
            <div>
              <p className="index-row-title">{item.school}</p>
              <p className="index-row-sub">{item.detail}</p>
            </div>
            <span className="index-row-right">{item.period}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
