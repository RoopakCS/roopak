import React from 'react';
import './index.css';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Stack from './components/Stack';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="container">
      <Navbar />

      {/* Main Content Wrapper */}
      <section className="hero">
        <Hero />
        <About />
        <Projects />
        <Education />
        <Experience />
        <Stack />
        <Certifications />
        <Contact />
        {/* <Footer /> */}
      </section>
    </div>
  );
}

export default App;
