import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh',
      background: '#121212'
    }}>
      <main style={{ maxWidth: '700px', margin: '0 auto', padding: '0 16px' }}>
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
        
        {/* Footer */}
        <footer className="footer">
          <p className="footer-text">© 2024 Roopak. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
