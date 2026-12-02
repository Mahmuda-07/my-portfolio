
function App() {
  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>Mahmuda<span>.</span></h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#publications">Publications</a></li>
          <li><a href="#footer">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <h3>Hello, I'm</h3>

          <h1>Mahmuda Begum</h1>

          <h2>Aspiring Cybersecurity Professional</h2>

          <p>
             I am a recent Computer Science and Engineering
      graduate from Leading University (2026), with
      an interest in software development, technology,
      and cybersecurity. I am eager to expand my
      knowledge and pursue advanced studies in
      Cybersecurity.
          </p>

          <a href="#footer" className="btn">
            Contact Me
          </a>

        </div>

      </section>


      {/* About Me Section */}
      <section className="about" id="about">

        <div className="about-container">

          <h2>About Me</h2>

          <div className="about-content">

            <div className="about-text">

              <h3>Who Am I?</h3>

              <p>
                Hello! I'm Mahmuda Begum, a Computer Science
                and Engineering graduate from Leading University.
                I completed my BSc in CSE in 2026.
              </p>

              <p>
                I have knowledge of Python, Java, C, C++,
                HTML, CSS and React.js. I am passionate about
                software development, problem-solving and
                learning new technologies.
              </p>

              <p>
                During my undergraduate studies, I completed
                a research thesis on Parkinson's disease
                detection using health data and machine learning.
                I have also published two research papers.
              </p>

            </div>

            <div className="about-info">

              <div className="info-box">
                <h3>Name</h3>
                <p>Mahmuda Begum</p>
              </div>

              <div className="info-box">
                <h3>Degree</h3>
                <p>BSc in Computer Science & Engineering</p>
              </div>

              <div className="info-box">
                <h3>University</h3>
                <p>Leading University</p>
              </div>

              <div className="info-box">
                <h3>Graduation Year</h3>
                <p>2026</p>
              </div>

              <div className="info-box">
                <h3>Career Goal</h3>
                <p>Software Developer</p>
              </div>

            </div>

          </div>

        </div>

      </section>


     
<section id="skills" className="skills-section">
  <div className="section-heading">
    <h2>My Skills</h2>
    <p>
      My academic knowledge and technical skills gained through
      coursework, research, and project experience.
    </p>
  </div>

  <div className="skills-container">
    <div className="skill-card">
      <h3>Programming Fundamentals</h3>
      <div className="skill-tags">
        <span>Python</span>
        <span>Java</span>
        <span>C</span>
        <span>C++</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>Web Development</h3>
      <div className="skill-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>React.js</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>Tools & Technologies</h3>
      <div className="skill-tags">
        <span>Flutter</span>
        <span>Dart</span>
        <span>GitHub</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>Research Interests</h3>
      <div className="skill-tags">
        <span>Machine Learning</span>
        <span>Explainable AI</span>
        <span>Data Analysis</span>
      </div>
    </div>
  </div>

  <p className="skills-note">
    I am continuously strengthening my programming fundamentals
    through regular practice and hands-on projects.
  </p>
</section>

{/* Projects Section */}
<section className="projects" id="projects">
  <div className="projects-container">

    <div className="projects-heading">
      <h2>My Projects</h2>
      <p>
        A selection of academic and personal projects
        that reflect my learning and development.
      </p>
    </div>

    <div className="projects-grid">

      {/* Project 1 */}
      <div className="project-card">

        <div className="project-visual thesis-visual">
          <span>RESEARCH PROJECT</span>
          <h3>Parkinson's Disease</h3>
          <p>Explainable Machine Learning</p>
        </div>

        <div className="project-content">
          <span className="project-category">UNDERGRADUATE THESIS</span>

          <h3>Early Risk Stratification of Parkinson's Disease</h3>

          <p>
            My final-year undergraduate thesis focused on
            early risk stratification of Parkinson's disease
            through the gut-brain axis using an explainable
            machine learning approach.
          </p>

          <div className="project-tech">
            <span>Python</span>
            <span>Machine Learning</span>
            <span>Explainable AI</span>
          </div>
        </div>

      </div>

      {/* Project 2 */}
      <div className="project-card">

        <div className="project-visual portfolio-visual">
          <span>PERSONAL PROJECT</span>
          <h3>My Portfolio</h3>
          <p>Design • Development • Creativity</p>
        </div>

        <div className="project-content">
          <span className="project-category">WEB DEVELOPMENT</span>

          <h3>Personal Portfolio Website</h3>

          <p>
            A responsive personal portfolio website
            designed to showcase my educational background,
            technical skills, research work and projects.
          </p>

          <div className="project-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>React.js</span>
          </div>
        </div>

      </div>

      {/* Project 3 */}
      <div className="project-card">

        <div className="needify-image-container">
          <img
            src="/home.png"
            alt="Needify mobile application home screen"
            className="project-image"
          />
        </div>

        <div className="project-content">
          <span className="project-category">MOBILE APPLICATION</span>

          <h3>Needify – Donation & Reuse Platform</h3>

          <p>
            A third-year academic project developed using
            Flutter. It connects people who want to donate
            unused items with people who need them at
            affordable prices, including food, clothing
            and medicine.
          </p>

          <div className="project-tech">
            <span>Flutter</span>
            <span>Dart</span>
            <span>Mobile Development</span>
          </div>

          <div className="project-links">
            <a
              href="https://github.com/Mahmuda-07/NEEDIFY"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub ↗
            </a>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>



{/* Research & Publications Section */}

<section className="publications" id="publications">

  <div className="publications-container">

    <h2>Research & Publications</h2>

    <p className="publications-description">
      I have a strong interest in research,
      particularly in machine learning, healthcare,
      and explainable artificial intelligence.
      Here are my published research papers.
    </p>

    <div className="publications-grid">

      {/* Publication 1 */}

      <div className="publication-card">

        <h3>
          Interpretable Machine Learning for the
          Discovery and Prediction of Actionable
          Obesity Phenotypes Validated without
          Anthropometric Measure
        </h3>

        <p>
          This research explores interpretable
          machine learning approaches for discovering
          and predicting actionable obesity phenotypes
          without relying on anthropometric measures.
        </p>

        <span>
          Machine Learning | Explainable AI | Healthcare
        </span>

        <p className="doi">
          DOI: 10.1109/QPAIN69676.2026.11546081
        </p>

        <div className="publication-links">

          <a
            href="https://doi.org/10.1109/QPAIN69676.2026.11546081"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Publication
          </a>

        </div>

      </div>

      {/* Publication 2 */}

      <div className="publication-card">

        <h3>
          Parkinson's Disease Detection Using
          Voice Data
        </h3>

        <p>
          This research focuses on detecting
          Parkinson's disease using voice data
          and machine learning techniques to
          explore voice-based approaches for
          disease detection.
        </p>

        <span>
          Machine Learning | Voice Data | Healthcare
        </span>

        <p className="doi">
          DOI: 10.1109/QPAIN69676.2026.11546651
        </p>

        <div className="publication-links">

          <a
            href="https://doi.org/10.1109/QPAIN69676.2026.11546651"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Publication
          </a>

        </div>

      </div>

    </div>

  </div>

</section>



{/* Professional Footer */}

<footer className="footer" id="footer">

  <div className="footer-container">

    <div className="footer-main">

      <div className="footer-brand">
        <h2>Mahmuda<span>.</span></h2>

        <p>
          Computer Science & Engineering Graduate
          <br />
          Aspiring Software Developer
        </p>
      </div>

      <div className="footer-social">

        <h3>Connect With Me</h3>

        <div className="footer-links">

          <a
            href="https://github.com/Mahmuda-07"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:mahmudaagse@gmail.com">
            Email
          </a>

          <a
           href="https://www.researchgate.net/profile/Mahmuda-Begum-14"
            target="_blank"
            rel="noopener noreferrer"
          >
            ResearchGate
          </a>

        </div>

      </div>

    </div>

    <div className="footer-bottom">

      <p>
        © 2026 Mahmuda Begum. All Rights Reserved.
      </p>

      <p>
        Designed & Developed by Mahmuda Begum
      </p>

    </div>

  </div>

</footer>



    </div>
  );
}

export default App;
