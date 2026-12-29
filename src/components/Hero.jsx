import React from 'react';

const builtItems = [
  {
    name: 'Motif',
    href: 'https://motiflab.vercel.app/',
    mark: 'M',
    tone: 'default',
  },
  {
    name: 'Thaaragai Naturals',
    href: 'https://www.thaaragainaturals.store/',
    mark: 'T',
    tone: 'azure',
  },
  {
    name: 'Book Shelf',
    href: 'https://roopakcs.github.io/book-shelf/',
    mark: 'B',
    tone: 'amber',
  },
];

const Hero = () => {
  return (
    <section id="top" className="hero-block reveal reveal-delay-1">
      <h1 className="hero-headline">
        Hey, I&apos;m Roopak.
        <span className="hero-headline-muted">I make websites &amp; apps.</span>
      </h1>

      <div className="bio-index" role="list" aria-label="Profile overview">
        <div className="bio-row" role="listitem">
          <span className="mono-label">/does</span>
          <p className="bio-value">
            Web development, UI/UX design, and practical digital products.
          </p>
        </div>

        <div className="bio-row" role="listitem">
          <span className="mono-label">/origin</span>
          <p className="bio-value">
            B.Tech in IT at Saveetha Engineering College (8.4 GPA), from Ramanathapuram.
          </p>
        </div>

        <div className="bio-row" role="listitem">
          <span className="mono-label">/built</span>
          <div className="bio-pills">
            {builtItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bio-pill"
              >
                <span
                  className={`bio-pill-dot${
                    item.tone === 'azure'
                      ? ' bio-pill-dot--azure'
                      : item.tone === 'amber'
                        ? ' bio-pill-dot--amber'
                        : ''
                  }`}
                  aria-hidden="true"
                >
                  {item.mark}
                </span>
                <span>{item.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="bio-row" role="listitem">
          <span className="mono-label">/now</span>
          <p className="bio-value">
            Secretary at Tech Society, Saveetha — available for work &amp; collabs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
