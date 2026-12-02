import React from 'react';
import AnimatedSection from './AnimatedSection';

const experiences = [
  {
    role: 'Graduate Teaching Assistant – CS M152A (Digital Design Lab)',
    company: 'University of California, Los Angeles (UCLA)',
    period: 'Sep 2026 – Present',
    location: 'Los Angeles, CA',
    description: [
      'Lead weekly 4-hour digital logic labs, guiding students through Verilog HDL, RTL simulation, and FPGA synthesis on Digilent Basys 3 (Artix-7) boards in Xilinx Vivado.',
      'Debug student hardware designs involving finite state machines (FSMs), clock dividers, input debouncing, 7-segment multiplexing, UART serial interfaces, and VGA controllers.',
      'Evaluate lab demos, Verilog testbenches, and FPGA capstone projects while holding office hours on synchronous timing and digital design.'
    ]
  },
  {
    role: 'Expense Management',
    company: 'ANS Construction',
    period: 'Jun 2023 – Sep 2023',
    location: 'Los Angeles, CA',
    description: [
      'Managed project expenses using Excel, tracking costs and expenses to ensure budget adherence.',
      'Developed a Python script with Pandas to automate extraction of financial data from PDF invoices, significantly increasing productivity.'
    ]
  }
];

function Experience() {
  return (
    <section id="experience">
      <AnimatedSection direction="up">
        <div className="bubble-section">
          <div className="section-eyebrow">Work History</div>
          <h2 className="section-heading chrome-text">Experience</h2>

          <div className="info-grid-2">
            {experiences.map((exp) => (
              <div key={exp.role} className="info-subcard">
                <h3>{exp.role}</h3>
                <div className="meta-line">
                  {exp.company} &middot; {exp.period} &middot; {exp.location}
                </div>
                <ul className="project-bullets">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

export default Experience;
