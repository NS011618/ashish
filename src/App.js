import React from "react";
import "./App.css";

const skills = [
  { title: "Languages", items: ["C", "C++", "C#", "Java", "Python", "JavaScript", "SQL"] },
  { title: "Backend & APIs", items: [".NET", "ASP.NET Core", "REST APIs", "Node.js", "Express.js", "JSON"] },
  { title: "Data & Integration", items: ["SQL Server", "PostgreSQL", "MongoDB", "Kafka", "Pub/Sub", "ETL & Reconciliation"] },
  { title: "Frontend", items: ["React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"] },
  { title: "Tools & Ways of Working", items: ["Git", "Bitbucket", "JIRA", "Confluence", "Jenkins", "Agile / Scrum", "Devin AI"] }
];

const projects = [
  {
    name: "RideWithMe",
    type: "Android · Mobility",
    description: "A ride-sharing concept that helps drivers share empty seats with passengers travelling along a similar route, with separate rider and driver experiences.",
    tags: ["Android", "Java / Kotlin", "Firebase", "Realtime Database"],
    status: "Personal project"
  },
  {
    name: "RentNear",
    type: "Web · Housing",
    description: "A local rental-listing concept focused on helping people discover family and PG accommodation directly from owners, with an emphasis on no-deposit listings.",
    tags: ["React", "Firebase", "Realtime Database"],
    status: "Personal project"
  },
  {
    name: "JobsPortal",
    type: "Web · Job discovery",
    description: "A job discovery portal exploring company-career-page listings and ways to surface current opportunities in one place.",
    tags: ["React", "Firebase", "JavaScript"],
    status: "Personal project"
  },
  {
    name: "Smart Parking Slot Manager",
    type: "Backend · API design",
    description: "A parking-management application concept covering role-based access, JWT authentication, and a layered Web API architecture.",
    tags: [".NET", "Web API", "JWT", "SQL"],
    status: "Personal project"
  }
];

function Icon({ children }) {
  return <span className="icon-mark" aria-hidden="true">{children}</span>;
}

function App() {
  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Ashish Golla home"><span className="brand-mark">AG</span><span>Ashish Golla<span className="brand-dot">.</span></span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="mailto:ashishgolla2003@gmail.com">Let's talk <span>↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · HYDERABAD, INDIA</div>
            <h1>Building reliable software.<br /><span>Solving real problems.</span></h1>
            <p className="hero-lead">I'm Ashish Golla, a Software Engineer at Tata Consultancy Services working across application development, APIs, data integration, and production support. I'm also exploring how AI can make engineering teams more effective.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-secondary" href="mailto:ashishgolla2003@gmail.com">Contact me</a>
            </div>
            <div className="hero-meta"><span>Currently at <strong>Tata Consultancy Services</strong></span><span className="meta-divider">·</span><span>Since Dec 2024</span></div>
          </div>
          <div className="hero-card">
            <div className="terminal-top"><span></span><span></span><span></span><small>ashish@engineering:~</small></div>
            <div className="terminal-body">
              <p className="terminal-muted"># A little about how I work</p>
              <p><b className="terminal-green">const</b> engineer = {"{"}</p>
              <p className="terminal-indent">focus: <em>"Backend & APIs"</em>,</p>
              <p className="terminal-indent">build: <em>"Reliable systems"</em>,</p>
              <p className="terminal-indent">approach: <em>"Learn. Build. Improve."</em>,</p>
              <p className="terminal-indent">mindset: <em>"Product-focused"</em></p>
              <p>{"};"}</p>
              <div className="terminal-rule"></div>
              <p className="terminal-muted"># Open to learning and building</p>
              <p><span className="terminal-green">exploring</span> <em>AI + software engineering</em><span className="cursor">▋</span></p>
            </div>
            <div className="terminal-footer"><span><i></i> Available for conversations</span><span>v1.0</span></div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="section-grid">
            <div><h2>Engineering with a<br /><span>problem-solving mindset.</span></h2></div>
            <div className="about-content">
              <p>I'm a software engineer who enjoys understanding how systems work end to end — from APIs and data flows to the issues that show up in production. In my current role, my work is split between development and production support, giving me experience in both building features and keeping applications dependable.</p>
              <p>I work with .NET, REST APIs, SQL, and event-driven integration patterns, and use AI-assisted tools to support code analysis, debugging, and implementation. Outside work, I build projects to explore practical product ideas and strengthen my engineering skills.</p>
              <div className="about-facts"><div><strong>Dec 2024</strong><span>Started at TCS</span></div><div><strong>70 / 30</strong><span>Development / Support</span></div><div><strong>8.52</strong><span>BE CGPA · CBIT</span></div></div>
            </div>
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-kicker">02 / EXPERIENCE</div>
            <div className="experience-heading"><h2>Where I've been<br /><span>putting things into practice.</span></h2><span className="experience-date">DEC 2024 — PRESENT</span></div>
            <article className="experience-card">
              <div className="company-line"><div><div className="company-symbol">T</div></div><div><h3>Software Engineer</h3><p className="company-name">Tata Consultancy Services <span>· Hyderabad, India</span></p></div><span className="current-pill">CURRENT</span></div>
              <div className="project-label">PROJECT · REGGIE (HEALTHCARE APPLICATION)</div>
              <p className="experience-summary">Contributing to a healthcare application, supporting development and production stability across integrated systems.</p>
              <div className="responsibility-grid">
                <div><span className="responsibility-number">01</span><h4>Application development</h4><p>Work on application enhancements, .NET modernization, REST APIs, and JSON-based integrations across connected systems.</p></div>
                <div><span className="responsibility-number">02</span><h4>Data & event integration</h4><p>Work with Kafka topics in a Pub/Sub architecture and SQL validation to support source-to-target data integration.</p></div>
                <div><span className="responsibility-number">03</span><h4>Production support</h4><p>Troubleshoot application, API, and database incidents; perform root-cause analysis and implement bug fixes.</p></div>
                <div><span className="responsibility-number">04</span><h4>Automation & reliability</h4><p>Use reconciliation workflows to identify data gaps and reprocess failed or missing records; improve alert handling and application stability.</p></div>
              </div>
              <div className="experience-tools"><span>TECH & TOOLS</span>{[".NET", "REST APIs", "Kafka", "Pub/Sub", "SQL", "Devin AI", "JIRA", "Bitbucket", "Confluence", "Jenkins"].map(x => <b key={x}>{x}</b>)}</div>
            </article>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-kicker">03 / TOOLKIT</div>
          <div className="section-heading"><h2>Tools I use to<br /><span>turn ideas into software.</span></h2><p>A practical toolkit across backend development, data integration, frontend foundations, and collaborative delivery.</p></div>
          <div className="skills-grid">{skills.map((group, i) => <article className="skill-card" key={group.title}><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-kicker">04 / SELECTED PROJECTS</div>
            <div className="section-heading"><h2>Curiosity, translated<br /><span>into side projects.</span></h2><p>Personal builds and explorations that help me learn by solving practical problems. Project status and links can be refined as each build is published.</p></div>
            <div className="projects-grid">{projects.map((project, i) => <article className="project-card" key={project.name}><div className="project-top"><span>0{i + 1} / PROJECT</span><span className="project-status">{project.status}</span></div><div className="project-visual"><span>{["↗", "⌂", "⌕", "▦"][i]}</span><small>{project.type}</small></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
          </div>
        </section>

        <section className="education-section section-wrap">
          <div className="section-kicker">05 / EDUCATION</div>
          <div className="education-card"><div><span className="education-year">2020 — 2024</span><h3>Bachelor of Engineering</h3><p>Chaitanya Bharathi Institute of Technology (CBIT)</p></div><div className="education-score"><strong>8.52</strong><span>CGPA</span></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-kicker">06 / GET IN TOUCH</div>
            <h2>Have a problem worth<br /><span>solving together?</span></h2>
            <p>I'm always happy to connect about software engineering, backend systems, AI-enabled solutions, and interesting opportunities.</p>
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
