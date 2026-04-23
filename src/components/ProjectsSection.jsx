import React from 'react';

const projects = [
  {
    title: 'Portfolio Website',
    description:
      'A modern personal portfolio built in React with a stronger visual system, recruiter-focused messaging, and mobile-first responsive design.',
    stack: ['React', 'CSS', 'Responsive Design'],
    outcome: 'Sharper personal brand and stronger recruiter-first presentation.',
    liveLink: 'https://portfoliobhawani.vercel.app/',
    repoLink: 'https://github.com/jeeshanabbasi',
  },
  {
    title: 'Service Management System',
    description:
      'Developed a service booking and management interface using React. Built responsive UI with reusable components.',
    stack: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
    outcome: 'Delivered a streamlined booking experience and scalable component structure.',
    liveLink: '',
    repoLink: 'https://github.com/jeeshanabbasi',
  },
  {
    title: 'E-commerce Website',
    description:
      'An online shopping experience focused on product listing, user flows, and scalable architecture for typical commerce features.',
    stack: ['React', 'Node.js', 'MongoDB'],
    outcome: 'Demonstrates product pages, structured data flow, and user journeys.',
    liveLink: '',
    repoLink: 'https://github.com/jeeshanabbasi',
  },
  {
    title: 'WhatsApp Web Clone',
    description:
      'A messaging-inspired interface demonstrating component composition, realtime-style layouts, and modern application structure.',
    stack: ['React', 'UI Architecture', 'Frontend Engineering'],
    outcome: 'Highlights interface cloning skill and reusable component execution.',
    liveLink: '',
    repoLink: 'https://github.com/jeeshanabbasi',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="projects section">
      <div className="section-heading">
        <p className="eyebrow">Featured work</p>
        <h2>Projects that demonstrate development depth and execution.</h2>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <article key={project.title} className={`project-card project-card--${(index % 2) + 1}`}>
            <div className={`project-thumbnail project-thumbnail--${(index % 4) + 1}`}>
              <span className="project-thumbnail-icon">✦</span>
            </div>
            
            <div className="project-card__top">
              <p className="project-label">Case Study</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            <div className="project-outcome">
              <span>Why it matters</span>
              <strong>{project.outcome}</strong>
            </div>

            <div className="project-tags">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-links">
              {project.liveLink ? (
                <button
                  type="button"
                  className="btn live"
                  onClick={(e) => e.preventDefault()}
                  style={{ border: 'none', cursor: 'default' }}
                >
                  Live Demo
                </button>
              ) : (
                <span className="btn btn-disabled">Demo Soon</span>
              )}
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn github"
              >
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
