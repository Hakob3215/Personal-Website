import React from 'react';
import AnimatedSection from './AnimatedSection';
import resumePdf from '../assets/Hakob_Atajyan_R.pdf';

function About() {
  return (
    <section id="top">
      <AnimatedSection direction="up">
        <div className="bubble-section hero-section">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>Los Angeles, CA &middot; Computer Science</span>
          </div>

          <h1 className="hero-title chrome-text">Hakob Atajyan</h1>

          <p className="hero-subtitle">
            Systems, graphics, and AI engineering—building autonomous agents, low-level hardware
            emulators, real-time physics engines, and distributed web platforms.
          </p>

          <div className="hero-meta-grid">
            <div className="hero-meta-pill">
              <div className="hero-meta-label">Education</div>
              <div className="hero-meta-value">UCLA &middot; M.S. &amp; B.S. Computer Science</div>
              <div className="hero-meta-sub">B.S. Jun 2026 &middot; M.S. Expected Jun 2028 &middot; GPA 3.88</div>
            </div>

            <div className="hero-meta-pill">
              <div className="hero-meta-label">Current Work</div>
              <div className="hero-meta-value">Graduate Teaching Assistant</div>
              <div className="hero-meta-sub">UCLA CS M152A &middot; Digital Design Lab (FPGA &amp; Verilog)</div>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn-silver">
              Explore Projects &darr;
            </a>
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn-glass">
              View Resume (PDF)
            </a>
            <a
              href="https://github.com/Hakob3215"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/hakob-atajyan"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

export default About;
