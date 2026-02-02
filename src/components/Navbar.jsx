import React from 'react';

const navItems = ['Intro', 'About', 'Work', 'Experience', 'Stack', 'Contact'];

function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'center',
      padding: '16px 0'
    }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: '#1a1a1a',
        borderRadius: '9999px',
        padding: '8px',
        border: '1px solid #363636'
      }}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              padding: '8px 16px',
              borderRadius: '9999px',
              fontSize: '14px',
              color: '#ababab',
              textDecoration: 'none',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#363636';
              e.target.style.color = '#fafafa';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#ababab';
            }}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
