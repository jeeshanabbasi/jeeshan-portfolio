import React from 'react';
import profileImage from '../assets/jeeshan_profile.jpg';
// import resumePDF from '../assets/resume.pdf'; // Add your resume.pdf to src/assets to enable this

const highlights = [
  'Responsive frontend architecture with React',
  'REST API integration and backend fundamentals',
  'Production-minded UI polish and performance focus',
];

const stats = [
  { value: '10+', label: 'Stack skills used across projects' },
  { value: '4', label: 'Portfolio-ready projects showcased' },
  { value: '100%', label: 'Mobile responsive layouts' },
];

const trustPoints = [
  'Clean component structure',
  'Responsive design systems',
  'API-first implementation',
];

const HomeSection = () => {
  return (
    <section id="home" className="hero section">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Open to full-time developer roles</p>
          <div className="hero-kicker">
            <span className="hero-kicker__dot"></span>
            Available for internships and junior developer positions
          </div>
          <h1>
            Building polished web experiences with
            <span> modern Full Stack & MERN development.</span>
          </h1>
          <p className="hero-lead">
            I&apos;m Mohammed Jeeshan, a Full Stack Web Developer and MERN Stack Developer 
            from Bikaner, Rajasthan. I specialize in building clean, responsive, and 
            scalable web solutions with a focus on React, Node.js, and API integration.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              View Projects
            </a>
            <a href="/Mohammed_Jeeshan_Resume.pdf" download="Mohammed_Jeeshan_Resume.pdf" className="button button-secondary">
              Download Resume
            </a>
          </div>

          <ul className="hero-highlights" aria-label="Professional highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-card__glow"></div>
            <div className="floating-badge floating-badge--top">React + Node.js</div>
            <div className="floating-badge floating-badge--bottom">Job-ready portfolio</div>
            <img src={profileImage} alt="Mohammed Jeeshan" className="profile-img" />
            <div className="profile-card__content">
              <p className="profile-card__title">Full Stack Web Developer</p>
              <p className="profile-card__text">
                Creating responsive interfaces, scalable features, and polished
                portfolio-grade products.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>

      <div className="trust-strip" aria-label="Value points">
        {trustPoints.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
};

export default HomeSection;
