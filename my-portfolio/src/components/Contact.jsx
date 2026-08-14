function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-intro">
            <p className="section-label">06 — CONTACT</p>

            <h2>
              Let's build something
              <span> great together.</span>
            </h2>

            <p>
              Have a project, opportunity or just want to connect?
              Feel free to reach out.
            </p>

            <a
              href="mailto:skandagowda0@gmail.com"
              className="email-link"
            >
              skandagowda0@gmail.com ↗
            </a>
          </div>

          <div className="contact-links">
            <a href="https://github.com/SKANDAMV27" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <span>↗</span>
            </a>

            <a href="https://www.linkedin.com/in/skanda-m-v-0a1b0b2a/" target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <span>↗</span>
            </a>

            <a href="mailto:skandagowda0@gmail.com">
              <span>Email</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <footer className="footer">
          <p>© 2026 Skanda M V. All rights reserved.</p>

          <a href="#home">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;