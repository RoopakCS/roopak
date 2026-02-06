import React, { useState, useEffect } from 'react';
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
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    document.body.classList.toggle('light-mode', !isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="container">
      {/* <Navbar /> */}

      {/* Main Content Wrapper */}
      <section className="hero">
        <Hero isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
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
