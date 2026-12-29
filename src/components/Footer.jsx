import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Linkedin, Github, Code, Mail } from 'lucide-react';

const TRAIN_START = -90;
const TRAIN_END = 690;
const TRAIN_LENGTH = 81;
const TRAIN_SPEED = (TRAIN_END - TRAIN_START) / 22; // matches original 22s crossing
const SPAN_START = 274;
const SPAN_END = 398;
const STOP_X = SPAN_START - TRAIN_LENGTH - 10; // stops cleanly on left viaduct (front at x=264)

const formatISTTime = () =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
    .format(new Date())
    .toUpperCase();

const PambanBridgeArt = ({ isLifted, isWarning, trainRef }) => (
  <svg
    viewBox="0 0 672 92"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pamban-bridge-svg${isLifted ? ' is-lifted' : ''}${
      isWarning ? ' is-warning' : ''
    }`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="pambanFade" x1="0" y1="0" x2="672" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a1a1a1" stopOpacity="0" />
        <stop offset="10%" stopColor="#a1a1a1" stopOpacity="0.65" />
        <stop offset="50%" stopColor="#d4d4d4" stopOpacity="0.85" />
        <stop offset="90%" stopColor="#a1a1a1" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#a1a1a1" stopOpacity="0" />
      </linearGradient>

      <clipPath id="bridgeDeckClip">
        <rect x="16" y="34" width="640" height="20" />
      </clipPath>
    </defs>

    <g stroke="url(#pambanFade)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      {/* Sea horizon */}
      <line x1="0" y1="80" x2="672" y2="80" />

      {/* Subtle animated Palk Strait wave lines */}
      <g className="pamban-waves-a">
        <path d="M58 86 Q66 83 74 86 T90 86" strokeOpacity="0.65" />
        <path d="M326 86 Q336 83 346 86 T366 86" strokeOpacity="0.65" />
        <path d="M590 86 Q598 83 606 86 T622 86" strokeOpacity="0.65" />
      </g>
      <g className="pamban-waves-b">
        <path d="M188 86 Q196 83 204 86 T220 86" strokeOpacity="0.55" />
        <path d="M462 86 Q470 83 478 86 T494 86" strokeOpacity="0.55" />
      </g>

      {/* Main bridge deck (left & right viaducts) */}
      <line x1="16" y1="50" x2="274" y2="50" />
      <line x1="16" y1="54" x2="274" y2="54" />
      <line x1="398" y1="50" x2="656" y2="50" />
      <line x1="398" y1="54" x2="656" y2="54" />

      {/* Left viaduct piers & under-deck arches */}
      {[42, 74, 106, 138, 170, 202, 234, 266].map((x) => (
        <g key={`lp-${x}`}>
          <rect x={x - 3} y="54" width="6" height="26" />
          <line x1={x - 6} y1="77" x2={x + 6} y2="77" />
        </g>
      ))}
      {[42, 74, 106, 138, 170, 202, 234].map((x) => (
        <path key={`la-${x}`} d={`M${x + 3} 58 Q${x + 16} 53 ${x + 29} 58`} strokeOpacity="0.6" />
      ))}

      {/* Right viaduct piers & under-deck arches */}
      {[406, 438, 470, 502, 534, 566, 598, 630].map((x) => (
        <g key={`rp-${x}`}>
          <rect x={x - 3} y="54" width="6" height="26" />
          <line x1={x - 6} y1="77" x2={x + 6} y2="77" />
        </g>
      ))}
      {[406, 438, 470, 502, 534, 566, 598].map((x) => (
        <path key={`ra-${x}`} d={`M${x + 3} 58 Q${x + 16} 53 ${x + 29} 58`} strokeOpacity="0.6" />
      ))}

      {/* Animated train crossing the bridge */}
      <g clipPath="url(#bridgeDeckClip)">
        <g ref={trainRef} className="pamban-train" transform="translate(128, 0)">
          {/* Locomotive */}
          <path d="M60 49 L60 42 L77 42 L80 45 L80 49 Z" fill="#171717" />
          <line x1="63" y1="45" x2="67" y2="45" strokeOpacity="0.7" />
          <line x1="70" y1="45" x2="74" y2="45" strokeOpacity="0.7" />
          {/* Tiny headlight */}
          <circle cx="81" cy="46.5" r="0.9" fill="#d4d4d4" stroke="none" className="pamban-headlight" />
          {/* Coaches */}
          {[0, 20, 40].map((x) => (
            <g key={`car-${x}`}>
              <rect x={x} y="43" width="18" height="6" rx="1" fill="#171717" />
              <line x1={x + 4} y1="45.5" x2={x + 6} y2="45.5" strokeOpacity="0.6" />
              <line x1={x + 8} y1="45.5" x2={x + 10} y2="45.5" strokeOpacity="0.6" />
              <line x1={x + 12} y1="45.5" x2={x + 14} y2="45.5" strokeOpacity="0.6" />
              <line x1={x + 18} y1="47.5" x2={x + 20} y2="47.5" />
            </g>
          ))}
        </g>
      </g>

      {/* Iconic Central Pamban Lift Span Towers */}
      {/* Left tower */}
      <g>
        <path d="M270 80 L274 14 L286 14 L290 80" />
        <line x1="274" y1="26" x2="286" y2="26" />
        <line x1="273" y1="38" x2="287" y2="38" />
        <line x1="272" y1="50" x2="288" y2="50" />
        <line x1="271" y1="64" x2="289" y2="64" />
        <line x1="274" y1="14" x2="287" y2="26" strokeOpacity="0.65" />
        <line x1="286" y1="14" x2="273" y2="26" strokeOpacity="0.65" />
        <line x1="273" y1="26" x2="288" y2="38" strokeOpacity="0.65" />
        <line x1="287" y1="26" x2="272" y2="38" strokeOpacity="0.65" />
        <line x1="271" y1="14" x2="289" y2="14" />
        <circle cx="280" cy="10" r="2.2" className="pamban-beacon" />
      </g>

      {/* Right tower */}
      <g>
        <path d="M382 80 L386 14 L398 14 L402 80" />
        <line x1="386" y1="26" x2="398" y2="26" />
        <line x1="385" y1="38" x2="399" y2="38" />
        <line x1="384" y1="50" x2="400" y2="50" />
        <line x1="383" y1="64" x2="401" y2="64" />
        <line x1="386" y1="14" x2="399" y2="26" strokeOpacity="0.65" />
        <line x1="398" y1="14" x2="385" y2="26" strokeOpacity="0.65" />
        <line x1="385" y1="26" x2="400" y2="38" strokeOpacity="0.65" />
        <line x1="399" y1="26" x2="384" y2="38" strokeOpacity="0.65" />
        <line x1="383" y1="14" x2="401" y2="14" />
        <circle cx="392" cy="10" r="2.2" className="pamban-beacon pamban-beacon--delay" />
      </g>

      {/* Central Steel Truss Lift Span (drawn over train for depth) */}
      <g className="pamban-lift-span">
        <line x1="286" y1="40" x2="386" y2="40" />
        <line x1="286" y1="54" x2="386" y2="54" />
        <line x1="286" y1="50" x2="386" y2="50" strokeOpacity="0.55" />
        {[286, 306, 326, 346, 366].map((x) => (
          <g key={`truss-${x}`}>
            <line x1={x} y1="40" x2={x} y2="54" />
            <line x1={x} y1="40" x2={x + 20} y2="54" strokeOpacity="0.7" />
            <line x1={x + 20} y1="40" x2={x} y2="54" strokeOpacity="0.7" />
          </g>
        ))}
      </g>

      {/* Vertical lift cables */}
      <g className="pamban-cables">
        <line x1="286" y1="14" x2="286" y2="40" strokeDasharray="2 2" strokeOpacity="0.6" />
        <line x1="386" y1="14" x2="386" y2="40" strokeDasharray="2 2" strokeOpacity="0.6" />
      </g>
      {/* Tower top connecting tie cable */}
      <path d="M286 15 Q336 22 386 15" strokeOpacity="0.35" />

      {/* Distant small fishing boat gently bobbing beneath right strait */}
      <g className="pamban-boat" strokeOpacity="0.65">
        <path d="M482 77 L502 77 L498 80 L486 80 Z" />
        <line x1="492" y1="77" x2="492" y2="66" />
        <path d="M492 67 L499 75 L492 75 Z" />
      </g>

      {/* Far-left Rameswaram landmass hint */}
      <path d="M0 54 L18 54 L26 62 L26 80" strokeOpacity="0.45" />
      {/* Far-right Mandapam landmass hint */}
      <path d="M672 54 L654 54 L646 62 L646 80" strokeOpacity="0.45" />
    </g>
  </svg>
);

const Footer = () => {
  // 'down' | 'queued' (waiting for train to clear span) | 'up'
  const [spanMode, setSpanMode] = useState('down');
  const [istTime, setIstTime] = useState(() => formatISTTime());

  const trainRef = useRef(null);
  const trainXRef = useRef(128);
  const spanModeRef = useRef('down');

  useEffect(() => {
    spanModeRef.current = spanMode;
  }, [spanMode]);

  useEffect(() => {
    const updateTime = () => setIstTime(formatISTTime());
    const msUntilNextMinute = (60 - new Date().getSeconds()) * 1000 + 50;
    let intervalId;
    const timeoutId = window.setTimeout(() => {
      updateTime();
      intervalId = window.setInterval(updateTime, 60000);
    }, msUntilNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) {
      trainRef.current?.setAttribute('transform', 'translate(128, 0)');
      return undefined;
    }

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      let x = trainXRef.current;
      const mode = spanModeRef.current;
      const trainFront = x + TRAIN_LENGTH;
      const trainBack = x;
      const isOnSpan = trainFront > SPAN_START && trainBack < SPAN_END;

      // Auto-lift once a queued train finishes clearing the lift span
      if (mode === 'queued' && !isOnSpan) {
        spanModeRef.current = 'up';
        setSpanMode('up');
      }

      const currentMode = spanModeRef.current;

      if (currentMode === 'up' && x <= STOP_X && x + TRAIN_SPEED * dt >= STOP_X) {
        // Hold cleanly on the left viaduct before the open span
        x = STOP_X;
      } else if (currentMode === 'up' && x === STOP_X) {
        x = STOP_X;
      } else {
        // Otherwise keep moving (including after crossing the span!)
        x += TRAIN_SPEED * dt;
        if (x > TRAIN_END) {
          x = TRAIN_START;
        }
      }

      trainXRef.current = x;
      trainRef.current?.setAttribute('transform', `translate(${x.toFixed(2)}, 0)`);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleToggleSpan = () => {
    const mode = spanModeRef.current;
    if (mode === 'up' || mode === 'queued') {
      spanModeRef.current = 'down';
      setSpanMode('down');
      return;
    }

    const x = trainXRef.current;
    const isOnSpan = x + TRAIN_LENGTH > SPAN_START && x < SPAN_END;
    if (isOnSpan) {
      spanModeRef.current = 'queued';
      setSpanMode('queued');
    } else {
      spanModeRef.current = 'up';
      setSpanMode('up');
    }
  };

  const isLifted = spanMode === 'up';
  const isWarning = spanMode === 'up' || spanMode === 'queued';

  let hintText = 'Lift span';
  if (spanMode === 'queued') {
    hintText = 'Letting train pass';
  } else if (spanMode === 'up') {
    hintText = 'Lower span';
  }

  return (
    <footer className="site-footer">
      <div className="pamban-bridge-wrap">
        <button
          type="button"
          className="pamban-bridge-btn"
          onClick={handleToggleSpan}
          aria-pressed={isWarning}
          aria-label={
            isLifted
              ? 'Lower Pamban Bridge lift span'
              : spanMode === 'queued'
                ? 'Cancel Pamban Bridge lift request'
                : 'Raise Pamban Bridge lift span'
          }
        >
          <PambanBridgeArt
            isLifted={isLifted}
            isWarning={isWarning}
            trainRef={trainRef}
          />
          <span
            className={`pamban-hint${isWarning ? ' is-lifted' : ''}`}
            aria-hidden="true"
          >
            {hintText}
          </span>
        </button>
      </div>

      <div className="footer-meta-bar">
        <div className="footer-left">
          <span className="footer-location">
            <MapPin size={12} strokeWidth={1.75} aria-hidden="true" />
            Ramanathapuram, India
          </span>
          <span className="footer-clock" aria-label={`Local time in India ${istTime} IST`}>
            {istTime} IST
          </span>
        </div>

        <div className="footer-socials" aria-label="Social links">
          <a
            href="https://linkedin.com/in/roopakcs"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={15} strokeWidth={1.75} />
          </a>
          <a
            href="https://github.com/RoopakCS"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub"
          >
            <Github size={15} strokeWidth={1.75} />
          </a>
          <a
            href="https://leetcode.com/u/roopaksenthilkumar/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LeetCode"
          >
            <Code size={15} strokeWidth={1.75} />
          </a>
          <a
            href="mailto:roopaksenthilkumar@gmail.com"
            className="footer-social-link"
            aria-label="Email"
          >
            <Mail size={15} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
