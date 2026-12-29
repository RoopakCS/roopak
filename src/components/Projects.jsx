import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

const projects = [
  {
    name: 'Motif',
    mark: 'M',
    tone: 'default',
    href: 'https://motiflab.vercel.app/',
    domain: 'motiflab.vercel.app',
    preview: '/Motif.png',
    description:
      'Music composition and progression builder focused on clean workflows and fast creative iteration.',
    stack: 'MERN · Tailwind CSS · JWT · PWA',
  },
  {
    name: 'Thaaragai Naturals',
    mark: 'T',
    tone: 'azure',
    href: 'https://www.thaaragainaturals.store/',
    domain: 'thaaragainaturals.store',
    preview: '/Thaaragai-Naturals.webp',
    description:
      'Full-stack storefront crafted for a natural products brand with responsive design and modern web performance.',
    stack: 'MERN · Tailwind CSS · JWT · PWA',
  },
  {
    name: 'Book Shelf',
    mark: 'B',
    tone: 'amber',
    href: 'https://roopakcs.github.io/book-shelf/',
    domain: 'roopakcs.github.io/book-shelf',
    preview: '/Book Shelf.png',
    description:
      'Discover and save your favorite books using the OpenLibrary API in a lightweight, distraction-free interface.',
    stack: 'HTML · CSS · JavaScript · OpenLibrary API',
  },
];

const PREVIEW_WIDTH = 280;
const PREVIEW_HEIGHT = 176;
const CURSOR_OFFSET_X = 24;
const CURSOR_OFFSET_Y = 20;

const getClampedPosition = (clientX, clientY) => {
  const padding = 16;
  const maxX = window.innerWidth - PREVIEW_WIDTH - padding;
  const maxY = window.innerHeight - PREVIEW_HEIGHT - padding;

  const preferredX =
    clientX + CURSOR_OFFSET_X + PREVIEW_WIDTH > window.innerWidth - padding
      ? clientX - PREVIEW_WIDTH - CURSOR_OFFSET_X
      : clientX + CURSOR_OFFSET_X;

  const preferredY =
    clientY - PREVIEW_HEIGHT / 2 < padding
      ? clientY + CURSOR_OFFSET_Y
      : clientY - PREVIEW_HEIGHT / 2;

  return {
    x: Math.max(padding, Math.min(preferredX, maxX)),
    y: Math.max(padding, Math.min(preferredY, maxY)),
  };
};

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hasPreloaded, setHasPreloaded] = useState(false);
  const previewRef = useRef(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
  }, []);

  const startLoop = () => {
    if (rafRef.current !== null) return;

    const animate = () => {
      const node = previewRef.current;
      if (!node) {
        rafRef.current = null;
        return;
      }

      const lerp = reducedMotionRef.current ? 1 : 0.22;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerp;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerp;

      node.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;

      const dx = Math.abs(targetPos.current.x - currentPos.current.x);
      const dy = Math.abs(targetPos.current.y - currentPos.current.y);
      if (dx > 0.2 || dy > 0.2) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleScroll = () => setActiveIndex(null);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeIndex]);

  const preloadImages = () => {
    if (hasPreloaded) return;
    setHasPreloaded(true);
    projects.forEach((project) => {
      const img = new Image();
      img.src = project.preview;
    });
  };

  const handleCardEnter = (event, index) => {
    preloadImages();
    const pos = getClampedPosition(event.clientX, event.clientY);
    targetPos.current = pos;
    currentPos.current = pos;
    if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    }
    setActiveIndex(index);
  };

  const handleCardMove = (event) => {
    targetPos.current = getClampedPosition(event.clientX, event.clientY);
    startLoop();
  };

  const handleCardLeave = () => {
    setActiveIndex(null);
  };

  const activeProject = activeIndex !== null ? projects[activeIndex] : null;

  return (
    <section id="projects" className="section-spacer reveal reveal-delay-3">
      <h2 className="mono-label">/projects</h2>

      <div className="projects-stack" onPointerEnter={preloadImages}>
        {projects.map((project, index) => (
          <a
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="project-entry"
            onPointerEnter={(event) => handleCardEnter(event, index)}
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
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
              <ArrowUpRight
                size={15}
                className="project-entry-arrow"
                aria-hidden="true"
              />
            </div>

            <p className="project-entry-desc">{project.description}</p>
            <p className="project-entry-meta">{project.stack}</p>
          </a>
        ))}
      </div>

      {createPortal(
        <div
          ref={previewRef}
          className={`project-preview${activeIndex !== null ? ' is-visible' : ''}`}
          aria-hidden="true"
        >
          <div className="project-preview-media">
            {projects.map((project, index) => (
              <img
                key={project.name}
                src={project.preview}
                alt=""
                loading="lazy"
                decoding="async"
                className={`project-preview-img${
                  activeIndex === index ? ' is-active' : ''
                }`}
              />
            ))}
          </div>
          <div className="project-preview-bar">
            <span className="project-preview-domain">
              {activeProject?.domain ?? ''}
            </span>
            <ArrowUpRight size={12} className="project-preview-bar-icon" />
          </div>
        </div>,
        document.body
      )}

      <a
        href="https://github.com/RoopakCS"
        target="_blank"
        rel="noopener noreferrer"
        className="more-link"
      >
        all on github
        <ChevronRight size={13} aria-hidden="true" />
      </a>
    </section>
  );
};

export default Projects;
