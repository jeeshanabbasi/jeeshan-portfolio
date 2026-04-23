import React from 'react';
import profileImage from '../assets/acc.jpg';

const strengths = [
  'Strong understanding of responsive web design and UI/UX',
  'Familiar with REST API integration and modern frontend practices',
  'Good problem-solving skills and ability to build scalable solutions',
];

const AboutSection = () => {
  return (
    <section id="about" className="about section">
      <div className="section-heading">
        <p className="eyebrow">About me</p>
        <h2>Developer mindset with a product-focused approach.</h2>
      </div>

      <div className="about-grid">
        <div className="about-panel about-panel--text">
          <p>
            I&apos;m <strong>Mohammed Jeeshan</strong>, a motivated Full Stack Web Developer 
            with hands-on experience in building modern and responsive web 
            applications using the MERN Stack. I am passionate about creating 
            clean UI, reusable components, and scalable web solutions.
          </p>
          <p>
            I have a strong understanding of API integration and modern frontend 
            practices. My work focuses on delivering functional, intuitive products 
            that solve real-world problems through thoughtful design and efficient code.
          </p>

          <div className="strength-list">
            {strengths.map((item) => (
              <div key={item} className="strength-card">
                {item}
              </div>
            ))}
          </div>

          <div className="education-section" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Education</h3>
            <div className="education-item" style={{ marginBottom: '1rem' }}>
              <strong style={{ display: 'block', color: 'var(--accent-primary)' }}>Bachelor of Computer Application (BCA)</strong>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Pursuing | CGPA: 7.40</span>
            </div>
            <div className="education-item">
              <strong style={{ display: 'block', color: 'var(--accent-primary)' }}>Senior Secondary (12th – Commerce)</strong>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Percentage: 72.40%</span>
            </div>
          </div>
        </div>

        <div className="about-panel about-panel--visual">
          <img src={profileImage} alt="Workspace portrait of Mohammed Jeeshan" />
          <div className="about-badge">
            <span>Currently seeking</span>
            <strong>Frontend / Full Stack opportunities</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
