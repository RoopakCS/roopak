import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

const projects = [
  {
    name: 'Motif',
    mark: 'M',
    tone: 'default',
    href: 'https://motiflab.vercel.app/',
    description:
      'Music composition and progression builder focused on clean workflows and fast creative iteration.',
    stack: 'MERN · Tailwind CSS · JWT · PWA',
  },
  {
    name: 'Thaaragai Naturals',
    mark: 'T',
    tone: 'azure',
    href: 'https://www.thaaragainaturals.store/',
    description:
      'Full-stack storefront crafted for a natural products brand with responsive design and modern web performance.',
    stack: 'MERN · Tailwind CSS · JWT · PWA',
  },
  {
    name: 'Book Shelf',
    mark: 'B',
    tone: 'amber',
    href: 'https://roopakcs.github.io/book-shelf/',
    description:
      'Discover and save your favorite books using the OpenLibrary API in a lightweight, distraction-free interface.',
    stack: 'HTML · CSS · JavaScript · OpenLibrary API',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-spacer reveal reveal-delay-3">
      <h2 className="mono-label">/projects</h2>

      <div className="projects-stack">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="project-entry"
          >
            <div className="project-entry-head">
              <div className="project-entry-title-group">
                <span
                  className={`project-mark${
                    project.tone === 'azure'
                      ? ' project-mark--azure'
                      : project.tone === 'amber'
                        ? ' project-mark--amber'
                        : ''
                  }`}
                  aria-hidden="true"
                >
                  {project.mark}
                </span>
                <h3 className="project-entry-name">{project.name}</h3>
              </div>
              <ArrowUpRight size={15} className="project-entry-arrow" />
            </div>

            <p className="project-entry-desc">{project.description}</p>
            <p className="project-entry-meta">{project.stack}</p>
          </a>
        ))}
      </div>

      <a
        href="https://github.com/RoopakCS"
        target="_blank"
        rel="noopener noreferrer"
        className="more-link"
      >
        all on github
        <ChevronRight size={13} />
      </a>
    </section>
  );
};

export default Projects;
