function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-intro">Hello, I'm</p>

          <h1>
            Skanda <span>M V</span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p className="hero-description">
            I build modern, scalable and user-friendly web applications
            using React, Java, Spring Boot and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>

            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href="#" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              LinkedIn
            </a>

            <a href="mailto:your@email.com">
              Email
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-glow"></div>

            <div className="profile-initials">
              SMV
            </div>

            <div className="profile-status">
              <span></span>
              Available for opportunities
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-down">
        <span>Scroll down</span>
        ↓
      </a>
    </section>
  );
}

export default Hero;