import React from 'react';
import AnimatedSection from './AnimatedSection';
import ProjectStatue from './ProjectStatue';

const projects = [
  {
    id: 'neurocraft',
    title: 'NeuroCraft: Autonomous Minecraft Agent',
    date: 'Nov 2026',
    tech: ['TypeScript', 'Node.js', 'Python', 'PyTorch'],
    statueType: 'neurocraft',
    description: [
      'Built an autonomous Minecraft agent pairing a small language model (SLM) for task planning with a PyTorch neural network for real-time 20 Hz motor and camera control.',
      'Implemented UDP LAN discovery, a deterministic reflex loop for combat and hazards, and a sandboxed tool runner that dynamically generates and loads new skills at runtime.'
    ]
  },
  {
    id: 'vhde',
    title: 'Virtual Hardware Diagnostic Engine',
    date: 'Aug 2026',
    tech: ['C', 'Python', 'I2C/SPI Protocols', 'POSIX'],
    statueType: 'vhde',
    description: [
      'Built a C hardware emulator simulating a 32-bit register map with bitwise masking, status flags, and volatile memory registers to emulate I2C/SPI peripheral devices.',
      'Implemented a packed binary telemetry protocol using structs, CRC checksum validation, and an O(1) circular ring buffer for real-time error logging.',
      'Wrote a Python test harness and CLI tool to run automated sensor calibration sweeps, inject register faults, and verify bus integrity.'
    ]
  },
  {
    id: 'voxel',
    title: 'Voxel Destruction Simulator',
    date: 'Sep 2025 – Dec 2025',
    tech: ['JavaScript', 'Three.js', 'WebGL'],
    statueType: 'voxel',
    link: 'https://hakob3215.github.io/DestructionSimulator/',
    linkLabel: 'Launch Live Demo',
    description: [
      'Built a custom web physics engine simulating rigid body dynamics, gravity, and radial impulses to model real-time structural collapse without external libraries.',
      'Achieved 60 FPS rendering of 10,000+ voxels via Geometry Instancing and a dynamic state-swapping algorithm converting static geometry to interactive debris upon impact.',
      'Optimized collision detection to O(1) using a spatial hashing system with coordinate-mapped lookups during high-density explosion events.'
    ]
  },
  {
    id: 'loopzoo',
    title: 'LoopZoo',
    date: 'Apr 2025 – Jun 2025',
    tech: ['Node.js', 'React', 'Express', 'MongoDB', 'Socket.IO'],
    statueType: 'loopzoo',
    link: 'http://loopzoo.net',
    linkLabel: 'Visit Live Deployment',
    description: [
      'Built a real-time multiplayer platform achieving sub-100ms sync latency using Node.js, Socket.IO, and WebRTC peer-to-peer streaming.',
      'Developed P2P Video and Audio Streaming capabilities, optimizing signaling pathways for low-latency communication between concurrent players.',
      'Deployed a room-based matchmaking system on Google App Engine (GCP) with MongoDB state management and Express REST APIs.'
    ]
  }
];

function Projects() {
  return (
    <section id="projects" className="projects-showcase">
      <AnimatedSection direction="up" className="projects-header">
        <div className="section-eyebrow">Selected Engineering</div>
        <h2 className="section-heading chrome-text">Projects</h2>
      </AnimatedSection>

      {projects.map((project, index) => {
        const isReversed = index % 2 === 1;
        const textDirection = isReversed ? 'right' : 'left';
        const statueDirection = isReversed ? 'left' : 'right';

        return (
          <div
            key={project.id}
            className={`stage-floor project-row ${isReversed ? 'project-row--reverse' : ''}`}
          >
            <AnimatedSection direction={textDirection} className="project-text-col">
              <span className="project-date">{project.date}</span>
              <h3 className="project-title chrome-subtle">{project.title}</h3>
              <div className="project-tech-pills">
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="project-bullets">
                {project.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {project.linkLabel} &rarr;
                </a>
              )}
            </AnimatedSection>

            <AnimatedSection direction={statueDirection} className="project-statue-col">
              <ProjectStatue type={project.statueType} />
            </AnimatedSection>
          </div>
        );
      })}
    </section>
  );
}

export default Projects;
