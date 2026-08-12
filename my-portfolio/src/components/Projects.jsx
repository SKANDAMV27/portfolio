const projects = [
  {
    number: "01",
    title: "Vehicle Detection & Counting",
    description:
      "A computer vision application that detects and counts vehicles from video using object detection and tracking techniques.",
    technologies: ["Python", "YOLO", "OpenCV", "DeepSORT"],
    github: "#",
    demo: "#",
  },
  {
    number: "02",
    title: "Travel Booking System",
    description:
      "A full-stack booking platform with inventory management, passenger management, booking workflows and REST APIs.",
    technologies: ["React", "Java", "Spring Boot", "MySQL"],
    github: "#",
    demo: "#",
  },
  {
    number: "03",
    title: "Custom Itinerary System",
    description:
      "A web application for creating custom travel itineraries, managing quotations and handling document uploads.",
    technologies: ["React", "Spring Boot", "JPA", "MySQL"],
    github: "#",
    demo: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading">
          <span>03</span>
          <div>
            <p className="section-label">PROJECTS</p>
            <h2>Some things I've built.</h2>
          </div>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>

                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;