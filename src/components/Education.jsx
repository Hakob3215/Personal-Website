import React from 'react';
import AnimatedSection from './AnimatedSection';

const education = {
  school: 'University of California, Los Angeles (UCLA)',
  degrees: [
    { degree: 'Master of Science in Computer Science', date: 'Expected Jun 2028' },
    { degree: 'Bachelor of Science in Computer Science', date: 'Jun 2026' }
  ],
  gpa: '3.88',
  honors: 'Dean’s List (5x)',
  courses: [
    'Operating Systems',
    'Systems Architecture',
    'Computer Architecture',
    'Data Structures and Algorithms',
    'Software Construction',
    'Web Applications',
    'Linear Algebra',
    'Computer Graphics',
    'Data Mining'
  ]
};

function Education() {
  return (
    <section id="education">
      <AnimatedSection direction="up">
        <div className="bubble-section">
          <div className="section-eyebrow">Academic Background</div>
          <h2 className="section-heading chrome-text">{education.school}</h2>

          <div className="info-grid-2">
            {education.degrees.map((item) => (
              <div key={item.degree} className="info-subcard">
                <h3>{item.degree}</h3>
                <div className="meta-line">{item.date}</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  GPA: <strong style={{ color: 'var(--text-primary)' }}>{education.gpa}</strong> &middot;{' '}
                  {education.honors}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '28px' }}>
            <div className="section-eyebrow">Relevant Coursework</div>
            <div className="pill-wrap">
              {education.courses.map((course) => (
                <span key={course} className="tech-pill">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

export default Education;
