function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-heading">
          <span>01</span>
          <div>
            <p className="section-label">ABOUT ME</p>
            <h2>Turning ideas into digital experiences.</h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a passionate Full Stack Developer interested in building
              clean, scalable and user-friendly applications.
            </p>

            <p>
              I enjoy working across both frontend and backend technologies,
              creating responsive interfaces and developing reliable REST APIs.
            </p>

            <p>
              My current technology stack includes React.js, Java, Spring Boot,
              JPA/Hibernate, MySQL and modern web development tools.
            </p>

            <a href="#contact" className="text-link">
              Let's work together →
            </a>
          </div>

          <div className="about-cards">
            <div className="info-card">
              <span className="info-number">01</span>
              <h3>Frontend</h3>
              <p>
                Building responsive and interactive interfaces with React.js.
              </p>
            </div>

            <div className="info-card">
              <span className="info-number">02</span>
              <h3>Backend</h3>
              <p>
                Developing REST APIs and business logic with Spring Boot.
              </p>
            </div>

            <div className="info-card">
              <span className="info-number">03</span>
              <h3>Database</h3>
              <p>
                Designing and working with relational databases using MySQL.
              </p>
            </div>

            <div className="info-card">
              <span className="info-number">04</span>
              <h3>Problem Solving</h3>
              <p>
                Understanding requirements and converting them into practical
                solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;