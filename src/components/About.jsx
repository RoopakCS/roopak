import React from 'react';

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About</h2>
        <p style={{ fontSize: '16px', color: '#ababab', lineHeight: '1.6' }}>
          Hi, I'm Roopak, a passionate web designer with over 5 years of experience 
          creating beautiful and functional digital experiences. I specialize in 
          user interface design, web development, and creating seamless user experiences 
          that help businesses achieve their goals.
        </p>
        <p style={{ fontSize: '16px', color: '#ababab', lineHeight: '1.6', marginTop: '16px' }}>
          When I'm not designing, you can find me exploring new technologies, 
          contributing to open-source projects, or enjoying a good cup of coffee 
          while reading about the latest design trends.
        </p>
      </div>
    </section>
  );
}

export default About;
