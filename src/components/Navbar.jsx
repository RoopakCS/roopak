import React from 'react';

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="nav-links">
        <a href="#intro" className="nav-link active">Intro</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#work" className="nav-link">Work</a>
        <a href="#experience" className="nav-link">Experience</a>
        <span className="nav-divider">×</span>
        <a href="#education" className="nav-link">Education</a>
        <a href="#stack" className="nav-link">Stack</a>
        <a href="#blog" className="nav-link">Blog</a>
        <a href="#contact" className="nav-link">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
