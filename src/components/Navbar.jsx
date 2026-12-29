import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const AVATAR_SRC = '/Roopak - Close-Up Headshot (Navy Suit).webp';

const Navbar = () => {
  return (
    <header className="top-bar reveal">
      <a href="#top" className="top-bar-brand">
        <img
          src={AVATAR_SRC}
          alt="Roopak C S"
          className="top-bar-avatar"
        />
        <span>Roopak</span>
      </a>

      <a
        href="/Roopak-CS-CV.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="top-bar-link"
      >
        Open CV
        <ArrowUpRight size={14} strokeWidth={1.75} />
      </a>
    </header>
  );
};

export default Navbar;
