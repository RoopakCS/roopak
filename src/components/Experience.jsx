import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section-spacer reveal reveal-delay-4">
      <h2 className="mono-label">/experience</h2>

      <div className="exp-block">
        <div className="exp-head">
          <h3 className="exp-role">Secretary</h3>
          <span className="index-row-right">2025 – now</span>
        </div>
        <p className="exp-org">
          Tech Society, Saveetha Engineering College · Chennai, Tamil Nadu
        </p>

        <ul className="exp-list">
          <li>
            Led projects under the Web Development Community including the Tech Society website, a college transport application, and the HackHustle hackathon website.
          </li>
          <li>
            Organized and designed Codeception, a DevTools-based multi-stage web challenge with hidden clues and a live leaderboard.
          </li>
          <li>
            Helped students organize their own technical events and guided them through project-based learning activities.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;
