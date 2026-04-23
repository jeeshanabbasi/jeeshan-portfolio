import React from 'react';

const skillGroups = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'Nest.js', 'Axios', 'REST APIs'],
  },
  {
    title: 'Database & Tools',
    items: ['MySQL', 'MongoDB', 'GitHub', 'Postman'],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="skills section">
      <div className="section-heading">
        <p className="eyebrow">Core strengths</p>
        <h2>Technologies I use to ship reliable web experiences.</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <div className="skill-pills">
              {group.items.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
