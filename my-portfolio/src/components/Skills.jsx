const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Java",
      "Spring Boot",
      "REST API",
      "JPA",
      "Hibernate",
      "Maven",
    ],
  },
  {
    title: "Database",
    skills: [
      "MySQL",
      "SQL",
      "Database Design",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "IntelliJ IDEA",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <span>02</span>
          <div>
            <p className="section-label">SKILLS</p>
            <h2>Technologies I work with.</h2>
          </div>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;