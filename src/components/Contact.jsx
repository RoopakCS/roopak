import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const AVATAR_SRC = '/Roopak - Close-Up Headshot (Navy Suit).webp';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setStatus('Please enter your email first.');
      return;
    }

    const subject = encodeURIComponent('Hello Roopak — Quick inquiry');
    const body = encodeURIComponent(
      `Hi Roopak,\n\nI'd love to connect about a project or collaboration.\n\nReply to: ${trimmed}\n`
    );
    window.location.href = `mailto:roopaksenthilkumar@gmail.com?subject=${subject}&body=${body}`;
    setStatus('Opening your mail app…');
    setEmail('');
  };

  return (
    <section
      id="contact"
      className="feature-card reveal reveal-delay-2"
      aria-label="Quick contact"
    >
      <div className="inbox-stage" aria-hidden="true">
        <div className="inbox-mock">
          <div className="inbox-header">Inbox</div>

          <div className="inbox-row-active">
            <span className="inbox-unread-dot" />
            <img
              src={AVATAR_SRC}
              alt=""
              className="inbox-avatar"
            />
            <div className="inbox-meta">
              <div className="inbox-meta-top">
                <span className="inbox-sender">Roopak C S</span>
                <span className="inbox-time">Now</span>
              </div>
              <p className="inbox-subject">Let&apos;s build something useful</p>
              <p className="inbox-snippet">Open to projects, freelance &amp; web ideas…</p>
            </div>
          </div>

          <div className="inbox-skeleton-row">
            <span className="inbox-skeleton-circle" />
            <div className="inbox-skeleton-lines">
              <span className="inbox-skeleton-bar" style={{ width: '58%' }} />
              <span className="inbox-skeleton-bar" style={{ width: '82%' }} />
            </div>
          </div>
          <div className="inbox-skeleton-row">
            <span className="inbox-skeleton-circle" />
            <div className="inbox-skeleton-lines">
              <span className="inbox-skeleton-bar" style={{ width: '46%' }} />
              <span className="inbox-skeleton-bar" style={{ width: '74%' }} />
            </div>
          </div>
          <div className="inbox-skeleton-row">
            <span className="inbox-skeleton-circle" />
            <div className="inbox-skeleton-lines">
              <span className="inbox-skeleton-bar" style={{ width: '64%' }} />
              <span className="inbox-skeleton-bar" style={{ width: '48%' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="feature-card-body">
        <div>
          <h2 className="mono-label">/contact</h2>
          <p className="feature-card-copy">
            Projects, freelance, and design collabs.{' '}
            <span>Drop your email and I&apos;ll get back to you.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="contact-email" className="feature-form-label">
            Send a quick note from:
          </label>
          <div className="feature-form-row">
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status) setStatus('');
              }}
              placeholder="Enter email"
              className="feature-input"
              autoComplete="email"
            />
            <button
              type="submit"
              className="circle-submit-btn"
              aria-label="Send email inquiry"
            >
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </div>
          {status ? <p className="feature-feedback">{status}</p> : null}
        </form>
      </div>
    </section>
  );
};

export default Contact;
