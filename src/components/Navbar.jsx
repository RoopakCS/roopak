import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sections = ['about', 'projects', 'education', 'experience', 'stack', 'contact'];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  // Close menu when clicking outside or on a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'about', label: 'About', href: '#' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'stack', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="nav">
      {/* Desktop Navigation */}
      <div className="nav-links nav-desktop">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href || `#${item.id}`}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        className="hamburger-btn"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Overlay */}
      <div className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
        <div className="nav-mobile-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href || `#${item.id}`}
              className={`nav-mobile-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Overlay backdrop */}
      {isMenuOpen && (
        <div 
          className="nav-backdrop" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;
