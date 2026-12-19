import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon,
  Sun, X, Code2, Database, Smartphone, BrainCircuit, ExternalLink,
  GraduationCap, BriefcaseBusiness, Award, Sparkles
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "GroceryWise",
    type: "FEATURED · FULL-STACK / MOBILE",
    description: "A household food-management product bringing pantry organisation, shopping and meal planning into one place. Built as an evolving full-stack project with a React Native app and an Express/MongoDB backend.",
    focus: "Making everyday household food management more organised.",
    highlights: ["Pantry and household workflows", "Shopping-list organisation", "React Native app + Express API"],
    tags: ["React Native", "Expo", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/krutika-0510/GroceryWise",
    linkLabel: "View repository",
    featured: true,
    category: "Mobile"
  },
  {
    number: "02",
    name: "CIVICLINK",
    type: "WEB APPLICATION",
    description: "A web project exploring how digital tools can make civic participation and community issue reporting more accessible.",
    focus: "Exploring more approachable ways to connect people with civic issues.",
    highlights: ["Community issue reporting concept", "Digital civic participation", "Web-focused user experience"],
    tags: ["Web Development", "JavaScript"],
    link: "https://github.com/krutika-0510/CIVICLINK",
    linkLabel: "View repository",
    category: "Web"
  },
  {
    number: "03",
    name: "Olympic Medal Analysis",
    type: "DATA ANALYSIS",
    description: "A Python data-analysis project exploring Olympic medal records and uncovering patterns across historical sporting results.",
    focus: "Turning historical sports data into clear, understandable insights.",
    highlights: ["Olympic medal dataset exploration", "Python-based data analysis", "Historical trends and comparisons"],
    tags: ["Python", "Data Analysis"],
    link: "https://github.com/krutika-0510/Olympic-medal-analysis",
    linkLabel: "View repository",
    category: "Data"
  }
];

const skills = [
  { icon: Code2, title: "Programming", items: "JavaScript · Python · HTML · CSS" },
  { icon: Smartphone, title: "Frontend & Mobile", items: "React · React Native · Expo" },
  { icon: Database, title: "Backend & Data", items: "Node.js · Express · MongoDB · REST APIs" },
  { icon: BrainCircuit, title: "Exploring", items: "Machine Learning · AI applications · Data analytics" }
];

function App() {
  const [dark, setDark] = useState(true);
  const [avatarTilt, setAvatarTilt] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [roleIndex, setRoleIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const roles = ["Full-stack developer", "Backend enthusiast", "AI application explorer"];
  const visibleProjects = activeFilter === "All" ? projects : projects.filter(project => project.category === activeFilter);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(node => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex(index => (index + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const resetOnReload = () => window.scrollTo(0, 0);
    window.addEventListener("beforeunload", resetOnReload);
    return () => window.removeEventListener("beforeunload", resetOnReload);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navItems = ["About", "Skills", "Projects", "Journey", "Contact"];

  return (
    <div className="site-shell">
      <div className="tech-background" aria-hidden="true"><div className="tech-grid" /><div className="tech-network" /><div className="tech-orb tech-orb-one" /><div className="tech-orb tech-orb-two" /><div className="tech-orb tech-orb-three" /><div className="circuit-lines" /><div className="tech-scanline" /><span className="tech-node node-one" /><span className="tech-node node-two" /><span className="tech-node node-three" /><span className="tech-node node-four" /><span className="tech-node node-five" /><span className="tech-node node-six" /><span className="tech-label tech-label-one">{"</>"} CODE</span><span className="tech-label tech-label-two">API · DATA</span><span className="tech-label tech-label-three">AI / ML</span></div>
      <div className="reading-progress" style={{ width: `${scrollProgress}%` }} />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>KP<span>.</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        </nav>
        <div className="top-actions">
          <button className="icon-button theme-toggle" aria-label="Toggle colour theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> COMPUTER ENGINEERING STUDENT · INDIA</div>
            <h1>Hi, I’m Krutika.<br />I build with <span className="accent-text">purpose.</span></h1>
            <p className="hero-role" aria-live="polite">{roles[roleIndex]}<span className="typing-caret" /></p>
            <p className="hero-lede">Computer Engineering student, curious builder and aspiring software developer. I enjoy turning ideas into useful products while exploring full-stack engineering, backend systems and practical AI.</p>
            <div className="hero-availability"><span className="availability-dot" /> OPEN TO INTERNSHIP & LEARNING OPPORTUNITIES</div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} /></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/krutika-0510" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            </div>
          </div>
          <div className="hero-art avatar-art" aria-label="Interactive 3D-style developer avatar" onPointerMove={event => {
            if (event.pointerType === "touch") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            setAvatarTilt({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
          }} onPointerLeave={() => setAvatarTilt({ x: 0, y: 0 })}>
            <div className="avatar-aura" />
            <div className="avatar-orbit avatar-orbit-one" />
            <div className="avatar-orbit avatar-orbit-two" />
            <div className="avatar-float-label avatar-label-code"><Code2 size={14} /> BUILD</div>
            <div className="avatar-float-label avatar-label-api"><Database size={14} /> BACKEND</div>
            <div className="avatar-float-label avatar-label-ai"><Sparkles size={14} /> AI / ML</div>
            <div className="developer-avatar" style={{ "--avatar-rotate-y": `${avatarTilt.x * 13}deg`, "--avatar-rotate-x": `${avatarTilt.y * -8}deg` }}>
              <div className="avatar-shadow" />
              <div className="avatar-hair avatar-hair-back" />
              <div className="avatar-leg avatar-leg-left"><span className="avatar-shoe" /></div>
              <div className="avatar-leg avatar-leg-right"><span className="avatar-shoe" /></div>
              <div className="avatar-body">
                <div className="avatar-neck" />
                <div className="avatar-shirt"><span className="shirt-seam" /><span className="shirt-detail" /></div>
                <div className="avatar-arm avatar-arm-left"><span className="avatar-hand" /></div>
                <div className="avatar-arm avatar-arm-right"><span className="avatar-hand" /></div>
              </div>
              <div className="avatar-head">
                <div className="avatar-hair avatar-hair-top" />
                <div className="avatar-face"><i className="avatar-eye eye-left" /><i className="avatar-eye eye-right" /><i className="avatar-nose" /><i className="avatar-mouth" /></div>
              </div>
            </div>
            <div className="avatar-caption"><span className="status-dot" /> CURIOUS MIND. CONTINUOUS BUILDER.</div>
            <div className="hero-index">01 / 05</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE</span><span className="strip-line" />
            <p>Turning ideas into working products, one commit at a time.</p>
          </div>
        </section>

        <section className="content-section section-wrap reveal" id="about">
          <div className="section-kicker">01 — ABOUT</div>
          <div className="about-grid">
            <h2>Curiosity first.<br /><span className="muted-heading">Impact always.</span></h2>
            <div className="about-copy">
              <p className="large-copy">I’m a Computer Engineering student who enjoys understanding how technology works — from the interface people use to the systems that power it.</p>
              <p>My learning is hands-on: I build projects, explore new tools and strengthen my foundations through practical work. I’m especially interested in software development, backend engineering and AI-powered applications.</p>
              <div className="about-facts">
                <div><strong>8.21</strong><span>Diploma aggregate</span></div>
                <div><strong>2026</strong><span>Building & learning</span></div>
                <div><strong>∞</strong><span>Curiosity to explore</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section reveal" id="skills">
          <div className="section-wrap">
            <div className="section-kicker">02 — TOOLKIT</div>
            <div className="section-heading-row"><h2>Things I work with<span className="accent-text">.</span></h2><p>A growing toolkit, built through coursework and hands-on projects.</p></div>
            <div className="skills-grid">
              {skills.map(({ icon: Icon, title, items }, index) => (
                <article className="skill-card" key={title}>
                  <div className="skill-number">0{index + 1}</div>
                  <Icon size={23} strokeWidth={1.6} />
                  <h3>{title}</h3><p>{items}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap reveal" id="projects">
          <div className="section-kicker">03 — SELECTED WORK</div>
          <div className="section-heading-row"><h2>Projects<span className="accent-text">.</span></h2><p>Learning by building real things.</p></div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {["All", "Mobile", "Web", "Data"].map(filter => <button key={filter} className={activeFilter === filter ? "filter-chip active" : "filter-chip"} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}
          </div>
          <div className="project-list">
            {visibleProjects.map((project) => (
              <article className={project.featured ? "project-card featured-project" : "project-card"} key={project.number}>
                <div className={"project-visual project-visual-" + project.category.toLowerCase()}>
                  <div className="preview-window">
                    <div className="preview-top"><span /><span /><span /><i>{project.name}</i></div>
                    {project.category === "Mobile" ? <div className="phone-preview"><div className="phone-notch" /><b>Good morning!</b><span className="preview-pill" /><span /><span /><div className="preview-mini-grid"><i /><i /><i /></div></div> : project.category === "Web" ? <div className="web-preview"><b>Community hub</b><span /><span /><div className="web-preview-row"><i /><i /><i /></div></div> : <div className="data-preview"><b>Medal insights</b><div className="chart-bars"><i /><i /><i /><i /><i /><i /></div><span>Historical data · visual analysis</span></div>}
                  </div>
                  <span className="visual-caption">{project.category} · PROJECT {project.number}</span>
                </div>
                <div className="project-number">{project.number}</div>
                <div className="project-content">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.name}</h3><p>{project.description}</p>
                  <p className="project-focus"><span>PROJECT FOCUS</span>{project.focus}</p>
                  <div className="project-highlights">{project.highlights.map(item => <span key={item}>{item}</span>)}</div>
                  <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <button className="project-details-button" onClick={() => setSelectedProject(project)}>Explore project <ArrowUpRight size={15} /></button>
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={project.linkLabel + ": " + project.name}><ArrowUpRight size={21} /></a>
              </article>
            ))}
          </div>
          <a className="text-link" href="https://github.com/krutika-0510?tab=repositories" target="_blank" rel="noreferrer">Explore all repositories <ExternalLink size={15} /></a>
        </section>

        <section className="content-section journey-section reveal" id="journey">
          <div className="section-wrap">
            <div className="section-kicker">04 — THE JOURNEY</div>
            <h2>Learning, experience<br />& milestones<span className="accent-text">.</span></h2>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-icon"><GraduationCap size={19} /></div>
                <div><span className="timeline-label">EDUCATION · CURRENT</span><h3>Computer Engineering</h3><p>TE / Semester V · VIVA Institute of Technology</p></div>
              </article>
              <article className="timeline-item">
                <div className="timeline-icon"><BriefcaseBusiness size={19} /></div>
                <div><span className="timeline-label">VIRTUAL EXPERIENCE · DEC 2026</span><h3>Deloitte Australia — Technology Job Simulation</h3><p>Completed practical Python tasks involving telemetry JSON conversion and ISO timestamp processing; all 3 local tests passed.</p><a href="https://www.theforage.com/" target="_blank" rel="noreferrer" className="inline-link">Forage <ArrowUpRight size={13} /></a></div>
              </article>
              <article className="timeline-item">
                <div className="timeline-icon"><Award size={19} /></div>
                <div><span className="timeline-label">CERTIFICATIONS & LEARNING</span><h3>Building foundations</h3><p>CodSoft Python Internship · Cisco Python Essentials 1 · edQuest MERN, Machine Learning & Problem Solving (30 hours).</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap reveal" id="contact">
          <div className="section-kicker">05 — CONTACT</div>
          <div className="contact-panel">
            <div><span className="contact-overline">HAVE AN OPPORTUNITY OR AN IDEA?</span><h2>Let's build<br /><span className="accent-text">something meaningful.</span></h2><p>I'm open to connecting about software development internships, projects and opportunities to learn.</p></div>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noreferrer"><Linkedin size={18} /> Connect on LinkedIn <ArrowUpRight size={16} /></a>
              <a href="https://github.com/krutika-0510" target="_blank" rel="noreferrer"><Github size={18} /> Find me on GitHub <ArrowUpRight size={16} /></a>
              <a href="https://github.com/krutika-0510?tab=repositories" target="_blank" rel="noreferrer"><Mail size={18} /> Explore my work <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      {selectedProject && <div className="project-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button>
          <span className="project-type">{selectedProject.type} · PROJECT {selectedProject.number}</span>
          <h2 id="project-modal-title">{selectedProject.name}<span className="accent-text">.</span></h2>
          <p>{selectedProject.description}</p>
          <div className="modal-focus"><span>PROJECT FOCUS</span><p>{selectedProject.focus}</p></div>
          <h3 className="modal-subheading">What it explores</h3>
          <ul className="modal-highlights">{selectedProject.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <div className="tag-row">{selectedProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="modal-note"><Sparkles size={17} /> A learning project and ongoing work. Explore the repository for its current implementation and progress.</div>
          <a className="button button-primary" href={selectedProject.link} target="_blank" rel="noreferrer">View GitHub repository <ArrowUpRight size={16} /></a>
        </section>
      </div>}
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUpRight size={19} /></button>
      <footer className="footer section-wrap"><a className="brand" href="#home">KP<span>.</span></a><p>Designed & built with curiosity.</p><span>© {new Date().getFullYear()} Krutika Pardule</span></footer>
    </div>
  );
}

export default App;