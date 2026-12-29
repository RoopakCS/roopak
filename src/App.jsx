import React, { useEffect } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Contact from './components/Contact';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Stack from './components/Stack';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const targets = document.querySelectorAll('.scroll-reveal');
    if (targets.length === 0) return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <Hero />
        <Contact />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Stack />

        <section id="collaborate" className="collab-band scroll-reveal">
          <div>
            <h2 className="mono-label">/collaborate</h2>
            <p className="collab-heading">Work with me</p>
            <p className="collab-copy">
              Open to freelance builds, web projects, and UI/UX collaborations.
              Reach out directly at <strong>roopaksenthilkumar@gmail.com</strong>.
            </p>
            <div className="collab-contact-meta">
              <a href="tel:+919994454835">+91 99944 54835</a>
              <a href="/Roopak-CS-CV.pdf" target="_blank" rel="noopener noreferrer">
                Roopak&apos;s CV
              </a>
            </div>
          </div>

          <a
            href="mailto:roopaksenthilkumar@gmail.com"
            className="collab-cta"
          >
            Say hello
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
