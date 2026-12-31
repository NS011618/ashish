import React, { useEffect, useState } from "react";
import "./App.css";

const skills = [
  { title: "Languages", items: ["Python", "C++", "Java", "JavaScript"] },
  { title: "Backend & Integration", items: [".NET", "Kafka", "Node.js", "Express.js", "Flask", "Django", "REST APIs", "Pub/Sub Architecture"] },
  { title: "Frontend", items: ["React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"] },
  { title: "Databases", items: ["SQL", "MongoDB", "PostgreSQL", "Firebase"] },
  { title: "Production Support", items: ["Incident Troubleshooting", "Root Cause Analysis", "Bug Fixing", "Application Issue Resolution"] },
  { title: "DevOps & Other", items: ["GitHub Actions", "Git", "GitHub", "Bitbucket", "Jenkins", "Android", "Machine Learning"] }
];

const projects = [
  {
    name: "NS OS Core",
    type: "Personal · Experimental OS",
    description: "Experimental operating system with UEFI bootloader, kernel and graphical desktop environment.",
    tags: ["UEFI", "Kernel", "System Programming"],
    icon: "▣"
  },
  {
    name: "Folio PDF",
    type: "Personal · Web toolkit",
    description: "Online PDF and document processing toolkit.",
    tags: ["PDF", "Document Processing", "Firebase"],
    icon: "▤"
  },
  {
    name: "Surgi View",
    type: "Web · Healthcare",
    description: "Built a web platform for KIMS Hospital to manage patient records and surgery videos, using Firebase for data storage and integration. Designed a clean, user-friendly interface for hospital staff.",
    tags: ["React", "NPM", "Firebase", "Tailwind CSS"]
  },
  {
    name: "Patient Disease Prediction",
    type: "Full stack · Machine learning",
    description: "Built a full-stack application that predicts likely conditions from a patient's past health data and current symptoms using a machine learning model, with personalized medicine and nutrient-rich diet recommendations.",
    tags: ["ReactJS", "MongoDB", "Flask", "Machine Learning", "Tailwind CSS"]
  },
  {
    name: "Online Voting Platform",
    type: "Web · Elections",
    description: "Developed a web application to create and run elections, record votes, and display results once voting closes.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL"]
  },
  {
    name: "Ecourse for Students",
    type: "Web · E-learning",
    description: "Built a course marketplace in 24 hours where instructors can upload courses with descriptions, content, pricing, and discounts, while students can add courses to a cart.",
    tags: ["HTML", "CSS", "Django", "Python", "Bootstrap", "JavaScript"]
  }
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  useEffect(() => { localStorage.setItem("portfolio-theme", theme); }, [theme]);

  return (
    <div className="portfolio" data-theme={theme}>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Ashish Golla home"><span className="brand-mark">AG</span><span>Ashish Golla<span className="brand-dot">.</span></span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a>
        </nav>
        <div className="header-actions"><button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>{theme === "dark" ? "☀ Light" : "☾ Dark"}</button><a className="header-cta" href="mailto:ashishgolla2003@gmail.com">Let's talk <span>↗</span></a></div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · HYDERABAD, INDIA</div>
            <h1>Building reliable software.<br /><span>Solving real problems.</span></h1>
            <p className="hero-lead">I'm Ashish Golla, a Software Engineer at Tata Consultancy Services with experience in healthcare application development and production support. I work across .NET application modernization, Kafka-based data integration, REST APIs, SQL validation, and application reliability.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-secondary" href="mailto:ashishgolla2003@gmail.com">Contact me</a>
            </div>
            <div className="hero-meta"><span>Currently at <strong>Tata Consultancy Services</strong></span><span className="meta-divider">·</span><span>Dec 2024 — Present</span></div>
          </div>
          <div className="hero-card">
            <div className="terminal-top"><span></span><span></span><span></span><small>ashish@engineering:~</small></div>
            <div className="terminal-body">
              <p className="terminal-muted"># Professional focus</p>
              <p><b className="terminal-green">const</b> engineer = {"{"}</p>
              <p className="terminal-indent">domain: <em>"Healthcare IT"</em>,</p>
              <p className="terminal-indent">focus: <em>"APIs & Data Integration"</em>,</p>
              <p className="terminal-indent">practice: <em>"Development + Support"</em>,</p>
              <p className="terminal-indent">mindset: <em>"Build. Debug. Improve."</em></p>
              <p>{"};"}</p>
              <div className="terminal-rule"></div>
              <p className="terminal-muted"># Development / Production Support</p>
              <p><span className="terminal-green">70%</span> development · <span className="terminal-green">30%</span> support<span className="cursor">▋</span></p>
            </div>
            <div className="terminal-footer"><span><i></i> Software Engineer · TCS</span><span>2024 —</span></div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 / PROFILE</div>
          <div className="section-grid">
            <div><h2>Engineering with a<br /><span>problem-solving mindset.</span></h2></div>
            <div className="about-content">
              <p>Software Engineer at Tata Consultancy Services with nearly 2 years of experience in healthcare application development and production support for the Reggie project. Experienced in developing application enhancements, building Kafka-based data integrations, designing REST APIs, SQL data validation, reconciliation tools, and .NET application migration.</p>
              <p>Alongside development, I handle incident troubleshooting, root cause analysis (RCA), and bug fixes across application, API, and database layers. I work in Agile teams and contribute to CI/CD practices and application stability.</p>
              <div className="about-facts"><div><strong>70 / 30</strong><span>Development / Support</span></div><div><strong>8.52</strong><span>BE CGPA · CBIT</span></div><div><strong>2024</strong><span>Joined TCS</span></div></div>
            </div>
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-kicker">02 / EXPERIENCE</div>
            <div className="experience-heading"><h2>Experience that spans<br /><span>building and supporting.</span></h2><span className="experience-date">DEC 2024 — PRESENT</span></div>
            <article className="experience-card">
              <div className="company-line"><div className="company-symbol">T</div><div><h3>Software Engineer</h3><p className="company-name">Tata Consultancy Services <span>· Project Reggie · Healthcare</span></p></div><span className="current-pill">CURRENT</span></div>
              <div className="project-label">APPLICATION DEVELOPMENT · 70%</div>
              <div className="responsibility-grid">
                <div><span className="responsibility-number">01</span><h4>Kafka & Pub/Sub integration</h4><p>Developed data integrations using Kafka topics within a Pub/Sub architecture for reliable communication across multiple applications and systems.</p></div>
                <div><span className="responsibility-number">02</span><h4>REST API development</h4><p>Designed and consumed REST APIs to support application integrations and seamless data exchange using JSON payloads.</p></div>
                <div><span className="responsibility-number">03</span><h4>Reconciliation & SQL</h4><p>Built a Recon tool to identify source-to-target data gaps and automatically reprocess failed or missing records. Wrote and optimized SQL for data validation.</p></div>
                <div><span className="responsibility-number">04</span><h4>.NET modernization</h4><p>Completed a .NET application migration, validating existing functionality and correct behavior after cutover.</p></div>
                <div><span className="responsibility-number">05</span><h4>AI-assisted development</h4><p>Leveraged Devin AI for task execution, code analysis, debugging, and implementation of application enhancements.</p></div>
                <div><span className="responsibility-number">06</span><h4>Alert suppression</h4><p>Implemented alert suppression to prevent duplicate alerts for functionality transitioned to another system after go-live.</p></div>
              </div>
              <div className="project-label">PRODUCTION SUPPORT · 30%</div>
              <div className="responsibility-grid">
                <div><span className="responsibility-number">01</span><h4>Incident troubleshooting</h4><p>Handled production incidents and analyzed failures across application, API, and database layers.</p></div>
                <div><span className="responsibility-number">02</span><h4>RCA & bug fixes</h4><p>Performed root cause analysis and implemented fixes to improve application stability and minimize recurring incidents.</p></div>
              </div>
              <div className="experience-tools"><span>TECH & TOOLS</span>{[".NET", "Kafka", "Pub/Sub", "REST APIs", "JSON", "SQL", "Devin AI", "JIRA", "Bitbucket", "Confluence", "Jenkins", "Agile"].map(x => <b key={x}>{x}</b>)}</div>
            </article>
            <article className="experience-card internship-card">
              <div className="company-line"><div className="company-symbol">P</div><div><h3>Software Developer Intern</h3><p className="company-name">Purview Services <span>· Mar 2024 — Aug 2024</span></p></div></div>
              <div className="responsibility-grid">
                <div><span className="responsibility-number">01</span><h4>Full-stack web applications</h4><p>Built web applications for KIMS Hospital and the Secretariat and Traffic Police, focusing on accessibility, usability, and clear navigation.</p></div>
                <div><span className="responsibility-number">02</span><h4>Android accessibility</h4><p>Contributed to Android applications for visually impaired users, integrating accessibility features.</p></div>
                <div><span className="responsibility-number">03</span><h4>CI/CD pipelines</h4><p>Set up and maintained GitHub Actions pipelines to automate build, test, and deployment workflows across 10 projects.</p></div>
                <div><span className="responsibility-number">04</span><h4>GitHub collaboration</h4><p>Managed project delivery and code through branching, pull requests, and code reviews.</p></div>
              </div>
            </article>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-kicker">03 / SKILLS</div>
          <div className="section-heading"><h2>Tools I use to<br /><span>turn ideas into software.</span></h2><p>Technologies and practices across backend development, integrations, frontend, data, and production support.</p></div>
          <div className="skills-grid">{skills.map((group, i) => <article className="skill-card" key={group.title}><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-kicker">04 / PROJECTS</div>
            <div className="section-heading"><h2>Selected work<br /><span>and things I've built.</span></h2><p>Personal engineering projects alongside work in healthcare, machine learning, online voting, and e-learning.</p></div>
            <div className="projects-grid">{projects.map((project, i) => <article className="project-card" key={project.name}><div className="project-top"><span>0{i + 1} / PROJECT</span><span className="project-status">{project.type}</span></div><div className="project-visual"><span>{project.icon || ["✚", "⌁", "✓", "▤"][i - 2]}</span><small>{project.type}</small></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
          </div>
        </section>

        <section className="education-section section-wrap" id="education">
          <div className="section-kicker">05 / EDUCATION</div>
          <div className="education-card"><div><span className="education-year">2020 — 2024</span><h3>Bachelor of Engineering</h3><p>Chaitanya Bharathi Institute of Technology (CBIT)</p></div><div className="education-score"><strong>8.52</strong><span>CGPA</span></div></div>
          <div className="education-card secondary-education"><div><span className="education-year">2018 — 2020</span><h3>Intermediate</h3><p>Alphores Junior College</p></div><div className="education-score"><strong>93.2%</strong><span>PERCENTAGE</span></div></div>
        </section>

        <section className="section-wrap skills-section extras-section">
          <div className="section-kicker">06 / RECOGNITION & LEARNING</div>
          <div className="section-grid">
            <div><h2>Beyond the<br /><span>day-to-day work.</span></h2></div>
            <div className="about-content">
              <h3>Achievements & Recognition</h3>
              <div className="recognition-item"><span className="recognition-icon">G</span><div><h4>GATE 2024 Qualified</h4><p>Qualified the Graduate Aptitude Test in Engineering (GATE) 2024.</p></div></div>
              <div className="recognition-item"><span className="recognition-icon">★</span><div><h4>Certificate of Appreciation · Project Reggie</h4><p>Recognized by Tata Consultancy Services for outstanding contributions towards Project Reggie.</p></div></div>
              <p>Our team secured 2nd position in Hacktoberfest, conducted by COSC.</p>
              <h3>Co-curricular</h3><p>Student Coordinator for Sudhee Technical Fest, CBIT (2023); Publicity Volunteer for Sudhee Technical Fest, CBIT (2022).</p>
              <h3>Licenses & Certifications</h3>
              <div className="recognition-item"><span className="recognition-icon">G</span><div><h4>Generative AI Leader Certification</h4><p>Google · Issued Jan 2026 · Expires Jan 2029</p></div></div>
              <div className="recognition-item"><span className="recognition-icon">G</span><div><h4>Associate Cloud Engineer Certification</h4><p>Google · Issued May 2025 · Expires May 2028</p></div></div>
              <div className="recognition-item"><span className="recognition-icon">P</span><div><h4>Software Developer</h4><p>PURVIEW · Issued Dec 2024</p></div></div>
              <div className="recognition-item"><span className="recognition-icon">S</span><div><h4>Smart Coder</h4><p>Smart Interviews · Issued Jan 2024</p></div></div>
              <div className="recognition-item"><span className="recognition-icon">P</span><div><h4>Pupil First School</h4><p>Pupilfirst · Issued Jan 2023</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-kicker">07 / GET IN TOUCH</div>
            <h2>Have a problem worth<br /><span>solving together?</span></h2>
            <p>Let's connect about software engineering, backend systems, data integration, AI-enabled solutions, and interesting opportunities.</p>
            <a className="button button-primary contact-button" href="mailto:ashishgolla2003@gmail.com">Say hello <span>↗</span></a>
            <div className="contact-links"><a href="mailto:ashishgolla2003@gmail.com">ashishgolla2003@gmail.com</a><a href="https://www.linkedin.com/in/ashish-golla-a48346220/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/NS011618" target="_blank" rel="noreferrer">GitHub ↗</a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">AG</span><span>Ashish Golla<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} Ashish Golla</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
