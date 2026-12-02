import React from 'react';
import AnimatedSection from './AnimatedSection';

const skills = {
  'Programming Languages': ['C/C++', 'Python', 'Verilog', 'SQL', 'C#', 'JavaScript/TypeScript', 'Java', 'GLSL'],
  'Technologies & Frameworks': [
    'Linux/Unix',
    'Git',
    'Xilinx Vivado',
    'GCP',
    'PyTorch',
    'React',
    'Node.js',
    'Express',
    'Three.js',
    'WebGL',
    'Socket.IO',
    'MongoDB'
  ],
  Organizations: ['UCLA Association for Computing Machinery AI / Studio'],
  'Spoken Languages': ['Native English Speaker', 'Fluent in Armenian', 'Proficiency in Spanish']
};

function Skills() {
  return (
    <section id="skills">
      <AnimatedSection direction="up">
        <div className="bubble-section">
          <div className="section-eyebrow">Capabilities</div>
          <h2 className="section-heading chrome-text">Technical Skills</h2>

          <div className="info-grid-2">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="info-subcard">
                <h3>{category}</h3>
                <div className="pill-wrap">
                  {skillList.map((skill) => (
                    <span key={skill} className="tech-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

export default Skills;
