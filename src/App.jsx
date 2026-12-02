import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import StageCanvas from './components/StageCanvas';
import resumePdf from './assets/Hakob_Atajyan_R.pdf';
import './App.css';

const PROJECT_SCENES = [
  {
    id: 'neurocraft',
    center: 0.22,
    side: 'left',
    title: 'NeuroCraft: Autonomous Minecraft Agent',
    date: 'Nov 2026',
    tech: ['TypeScript', 'Node.js', 'Python', 'PyTorch'],
    link: 'https://github.com/Hakob3215/NeuroCraft',
    linkLabel: 'View on GitHub',
    hint: 'Interactive · Click the figure to test ragdoll physics',
    description: [
      'Built an autonomous Minecraft agent pairing a small language model (SLM) for task planning with a PyTorch neural network for real-time 20 Hz motor and camera control.',
      'Implemented UDP LAN discovery, a deterministic reflex loop for combat and hazards, and a sandboxed tool runner that dynamically generates and loads new skills at runtime.'
    ]
  },
  {
    id: 'vhde',
    center: 0.38,
    side: 'right',
    title: 'Virtual Hardware Diagnostic Engine',
    date: 'Aug 2026',
    tech: ['C', 'Python', 'I2C/SPI Protocols', 'POSIX'],
    hint: 'Interactive · Click the D-pad buttons or slide switches to control the 7-segment display',
    description: [
      'Built a C hardware emulator simulating a 32-bit register map with bitwise masking, status flags, and volatile memory registers to emulate I2C/SPI peripheral devices.',
      'Implemented a packed binary telemetry protocol using structs, CRC checksum validation, and an O(1) circular ring buffer for real-time error logging.',
      'Wrote a Python test harness and CLI tool to run automated sensor calibration sweeps, inject register faults, and verify bus integrity.'
    ]
  },
  {
    id: 'voxel',
    center: 0.54,
    side: 'left',
    title: 'Voxel Destruction Simulator',
    date: 'Sep 2025 – Dec 2025',
    tech: ['JavaScript', 'Three.js', 'WebGL'],
    link: 'https://hakob3215.github.io/DestructionSimulator/',
    linkLabel: 'Launch Live Demo',
    hint: 'Interactive · Click and drag individual voxels in 3D',
    description: [
      'Built a custom web physics engine simulating rigid body dynamics, gravity, and radial impulses to model real-time structural collapse without external libraries.',
      'Achieved 60 FPS rendering of 10,000+ voxels via Geometry Instancing and a dynamic state-swapping algorithm converting static geometry to interactive debris upon impact.',
      'Optimized collision detection to O(1) using a spatial hashing system with coordinate-mapped lookups during high-density explosion events.'
    ]
  },
  {
    id: 'loopzoo',
    center: 0.70,
    side: 'right',
    title: 'LoopZoo',
    date: 'Apr 2025 – Jun 2025',
    tech: ['Node.js', 'React', 'Express', 'MongoDB', 'Socket.IO'],
    link: 'https://loopzoo.net',
    linkLabel: 'Visit Live Deployment',
    hint: 'Interactive · Click & drag on the floor to draw a path for the animals to follow',
    description: [
      'Built a real-time multiplayer platform achieving sub-100ms sync latency using Node.js, Socket.IO, and WebRTC peer-to-peer streaming.',
      'Developed P2P Video and Audio Streaming capabilities, optimizing signaling pathways for low-latency communication between concurrent players.',
      'Deployed a room-based matchmaking system on Google App Engine (GCP) with MongoDB state management and Express REST APIs.'
    ]
  }
];

const SCENE_STOPS = [0, 0.22, 0.38, 0.54, 0.70, 0.91];

function getSceneMetrics(progress, center, halfWindow = 0.085) {
  const dist = progress - center;
  const absDist = Math.abs(dist);
  const opacity = Math.max(0, Math.min(1, 1 - Math.pow(absDist / halfWindow, 2.2)));
  const norm = Math.max(-1, Math.min(1, dist / halfWindow));
  return { opacity, norm };
}

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollProgressRef = useRef(0);
  scrollProgressRef.current = scrollProgress;
  const targetSceneIdxRef = useRef(0);
  const animRafRef = useRef(null);
  const isProgrammaticRef = useRef(false);
  const settleTimerRef = useRef(null);

  const cancelAutoScroll = useCallback(() => {
    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
    isProgrammaticRef.current = false;
  }, []);

  const scrollToProgress = useCallback(
    (targetProgress, duration = 2000) => {
      cancelAutoScroll();
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        // Mobile locked-scroll mode: animate scrollProgress directly
        const startP = scrollProgressRef.current;
        const distP = targetProgress - startP;
        if (Math.abs(distP) < 0.002) return;
        isProgrammaticRef.current = true;
        const startTime = performance.now();
        const easeInOutCubic = (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const stepProgress = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          setScrollProgress(startP + distP * easeInOutCubic(t));
          if (t < 1) {
            animRafRef.current = requestAnimationFrame(stepProgress);
          } else {
            animRafRef.current = null;
            isProgrammaticRef.current = false;
          }
        };
        animRafRef.current = requestAnimationFrame(stepProgress);
        return;
      }

      const startY = window.scrollY;
      const targetY = targetProgress * maxScroll;
      const distance = targetY - startY;
      if (Math.abs(distance) < 2) return;

      isProgrammaticRef.current = true;
      const startTime = performance.now();

      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        window.scrollTo(0, startY + distance * easeInOutCubic(t));
        if (t < 1) {
          animRafRef.current = requestAnimationFrame(step);
        } else {
          animRafRef.current = null;
          setTimeout(() => {
            isProgrammaticRef.current = false;
          }, 80);
        }
      };

      animRafRef.current = requestAnimationFrame(step);
    },
    [cancelAutoScroll]
  );

  useEffect(() => {
    let scrollRaf = null;
    const onScroll = () => {
      if (scrollRaf !== null) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 0) return;
        const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        setScrollProgress(p);

        // Auto-settle onto nearest scene stop once user stops scrolling
        if (!isProgrammaticRef.current) {
          if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
          settleTimerRef.current = setTimeout(() => {
            const nearest = SCENE_STOPS.reduce(
              (best, stop) => (Math.abs(p - stop) < Math.abs(p - best) ? stop : best),
              SCENE_STOPS[0]
            );
            if (Math.abs(p - nearest) > 0.004 && Math.abs(p - nearest) < 0.09) {
              scrollToProgress(nearest, 480);
            }
          }, 180);
        }
      });
    };

    const onUserInput = () => {
      if (isProgrammaticRef.current) cancelAutoScroll();
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', onUserInput, { passive: true });
    window.addEventListener('touchstart', onUserInput, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', onUserInput);
      window.removeEventListener('touchstart', onUserInput);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      cancelAutoScroll();
    };
  }, [cancelAutoScroll, scrollToProgress]);

  const currentSceneIndex = SCENE_STOPS.reduce(
    (bestIdx, stop, idx) =>
      Math.abs(scrollProgress - stop) < Math.abs(scrollProgress - SCENE_STOPS[bestIdx])
        ? idx
        : bestIdx,
    0
  );

  if (!isProgrammaticRef.current) {
    targetSceneIdxRef.current = currentSceneIndex;
  }

  const stepScene = useCallback(
    (delta) => {
      const nextIdx = Math.max(
        0,
        Math.min(SCENE_STOPS.length - 1, targetSceneIdxRef.current + delta)
      );
      targetSceneIdxRef.current = nextIdx;
      scrollToProgress(SCENE_STOPS[nextIdx], 1600);
    },
    [scrollToProgress]
  );

  // Keyboard navigation (ArrowDown/PageDown & ArrowUp/PageUp)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepScene(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepScene(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepScene]);

  // Hero scene (0.00 -> 0.13)
  const heroOpacity = Math.max(0, Math.min(1, 1 - scrollProgress / 0.12));
  const heroTranslateY = -scrollProgress * 220;

  // Background / Info scene (0.82 -> 1.00): stays fully opaque at the bottom
  const infoMetrics = getSceneMetrics(scrollProgress, 0.91, 0.13);
  const infoOpacity = scrollProgress >= 0.91 ? 1 : infoMetrics.opacity;
  const infoTranslateY = scrollProgress >= 0.91 ? 0 : infoMetrics.norm * -40;

  return (
    <div className="App">
      <Header
        onNavigate={scrollToProgress}
        currentSceneIndex={currentSceneIndex}
        totalScenes={SCENE_STOPS.length}
        onPrev={() => stepScene(-1)}
        onNext={() => stepScene(1)}
      />

      {/* Tall invisible scroll track driving the single stage */}
      <div className="scroll-track">
        <div className="stage-viewport">
          <StageCanvas scrollProgress={scrollProgress} />

          {/* Scene 0: Hero */}
          <div
            className="stage-overlay stage-hero"
            style={{
              opacity: heroOpacity,
              transform: `translateY(${heroTranslateY}px)`,
              pointerEvents: heroOpacity > 0.2 ? 'auto' : 'none',
            }}
          >
            <h1 className="hero-title chrome-text">Hakob Atajyan</h1>
            <p className="hero-subtitle">
              UCLA M.S. &amp; B.S. Computer Science (GPA 3.88) &middot; Graduate Teaching Assistant
              for CS M152A Digital Design Lab
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-silver" onClick={() => scrollToProgress(0.22)}>
                Enter Stage &darr;
              </button>
              <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn-glass">
                Resume (PDF)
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
            <div className="scroll-hint">Scroll to explore</div>
          </div>

          {/* Scenes 1-4: Alternating Project Text Opposite the 3D Statue */}
          {PROJECT_SCENES.map((proj) => {
            const { opacity, norm } = getSceneMetrics(scrollProgress, proj.center);
            const slideSign = proj.side === 'left' ? -1 : 1;
            const translateX = norm * slideSign * -60;

            return (
              <div
                key={proj.id}
                className={`stage-overlay stage-project stage-project--${proj.side}`}
                style={{
                  opacity,
                  transform: `translateX(${translateX}px)`,
                  pointerEvents: opacity > 0.25 ? 'auto' : 'none',
                }}
              >
                <span className="project-date">{proj.date}</span>
                <h2 className="project-title chrome-text">{proj.title}</h2>
                <div className="project-tech-pills">
                  {proj.tech.map((t) => (
                    <span key={t} className="tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="project-bullets">
                  {proj.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {proj.linkLabel} &rarr;
                  </a>
                )}
                {proj.hint && <p className="interaction-hint">{proj.hint}</p>}
              </div>
            );
          })}

          {/* Scene 5: Education, Experience & Skills */}
          <div
            className="stage-overlay stage-info"
            style={{
              opacity: infoOpacity,
              transform: `translateY(${infoTranslateY}px)`,
              pointerEvents: infoOpacity > 0.25 ? 'auto' : 'none',
            }}
          >
            <div className="stage-info-grid">
              <div className="stage-info-col">
                <div className="section-eyebrow">Education</div>
                <h3 className="chrome-subtle">UCLA</h3>
                <p className="info-muted" style={{ marginBottom: '6px' }}>
                  Los Angeles, CA &middot; Computer Science
                </p>
                <p className="info-line">M.S. Computer Science &middot; Expected Jun 2028</p>
                <p className="info-line">B.S. Computer Science &middot; Jun 2026</p>
                <p className="info-muted">GPA 3.88 &middot; Dean&rsquo;s List (5x)</p>
              </div>

              <div className="stage-info-col">
                <div className="section-eyebrow">Experience</div>
                <h3 className="chrome-subtle">Graduate Teaching Assistant</h3>
                <p className="info-line">UCLA CS M152A (Digital Design Lab) &middot; Sep 2026 – Present</p>
                <p className="info-muted">Verilog HDL, RTL simulation, Artix-7 FPGA synthesis in Vivado</p>
                <p className="info-line" style={{ marginTop: '10px' }}>
                  ANS Construction &middot; Expense Management (2023)
                </p>
                <p className="info-muted">
                  Automated PDF invoice extraction and cost tracking using Python &amp; Pandas
                </p>
              </div>

              <div className="stage-info-col">
                <div className="section-eyebrow">Technical Skills</div>
                <div className="pill-wrap">
                  {[
                    'C/C++',
                    'Python',
                    'Verilog',
                    'TypeScript',
                    'PyTorch',
                    'Three.js',
                    'WebGL',
                    'React',
                    'Node.js',
                    'Xilinx Vivado',
                    'Linux',
                    'GCP'
                  ].map((skill) => (
                    <span key={skill} className="tech-pill">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="footer-links" style={{ marginTop: '18px' }}>
                  <a href="mailto:hakobatajyan@gmail.com">hakobatajyan@gmail.com</a>
                  <a href="https://github.com/Hakob3215" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/hakob-atajyan"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Gentle Stage Navigation Controls */}
          <div className="stage-controls">
            <button
              type="button"
              className="stage-nav-btn"
              disabled={currentSceneIndex === 0}
              onClick={() => stepScene(-1)}
            >
              &larr; Prev
            </button>
            <span className="stage-dots" aria-hidden="true">
              {SCENE_STOPS.map((stop, idx) => (
                <button
                  key={stop}
                  type="button"
                  className={`stage-dot ${idx === currentSceneIndex ? 'is-active' : ''}`}
                  onClick={() => {
                    targetSceneIdxRef.current = idx;
                    scrollToProgress(stop);
                  }}
                />
              ))}
            </span>
            <button
              type="button"
              className="stage-nav-btn"
              disabled={currentSceneIndex === SCENE_STOPS.length - 1}
              onClick={() => stepScene(1)}
            >
              Next &rarr;
            </button>
          </div>

          {/* Floating Back to Top Button */}
          <button
            type="button"
            className={`back-to-top-btn ${scrollProgress > 0.1 ? 'is-visible' : ''}`}
            onClick={() => scrollToProgress(0, 1400)}
            aria-label="Back to top"
          >
            &uarr; Top
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
