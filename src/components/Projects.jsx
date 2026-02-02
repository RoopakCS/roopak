import React from 'react';

const projects = [
  {
    id: 1,
    title: 'Brandify',
    category: 'Agency Website',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
  },
  {
    id: 2,
    title: 'Shiro',
    category: 'Personal Portfolio',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop',
  }
];

function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title" style={{ marginBottom: 0 }}>Some of my projects</h2>
          <a href="#" className="link">
            View all
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
        
        {/* Project Grid */}
        <div className="grid-2">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                </div>
                <div className="arrow-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ababab" strokeWidth="2">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
