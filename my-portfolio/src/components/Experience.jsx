const experiences = [
  {
    period: "2025 — Present",
    role: "Full Stack Developer",
    company: "Your Company",
    description:
      "Working on production-based web applications, developing frontend interfaces with React and backend services using Java and Spring Boot.",
  },
  {
    period: "2024 — 2025",
    role: "Developer / Intern",
    company: "Your Organization",
    description:
      "Worked on application development, API integration, database operations and debugging real-world software requirements.",
  },
];

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-heading">
          <span>04</span>
          <div>
            <p className="section-label">EXPERIENCE</p>
            <h2>My professional journey.</h2>
          </div>
        </div>

        <div className="timeline">
          {experiences.map((experience, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>

              <div className="timeline-date">
                {experience.period}
              </div>

              <div className="timeline-content">
                <h3>{experience.role}</h3>

                <h4>{experience.company}</h4>

                <p>{experience.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;