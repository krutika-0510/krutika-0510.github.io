import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import ThreeOrbitScene from "./components/ThreeOrbitScene";

gsap.registerPlugin(ScrollTrigger);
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
  { icon: Code2, title: "Web Development", items: "HTML · CSS · JavaScript · React" },
  { icon: BrainCircuit, title: "Programming Languages", items: "Python · Java · C++" },
  { icon: Database, title: "Tools & Databases", items: "Git · VS Code · MySQL · MongoDB" }
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [roleIndex, setRoleIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const roles = ["Full-stack developer", "Backend enthusiast", "AI application explorer"];
  const visibleProjects = activeFilter === "All" ? projects : projects.filter(project => project.category === activeFilter);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      anchors: true
    });
    const update = time => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray("main > section.reveal").forEach((section, index) => {
        gsap.fromTo(section,
          { autoAlpha: 0, y: 72, filter: "blur(9px)", clipPath: "inset(5% 0 5% 0)" },
          {
            autoAlpha: 1, y: 0, filter: "blur(0px)", clipPath: "inset(0% 0 0% 0)",
            duration: 1.05, ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 84%", once: true },
            onStart: () => section.classList.add("is-visible")
          }
        );
        const heading = section.querySelector("h2");
        if (heading) {
          gsap.fromTo(heading, { y: 28, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 76%", once: true }
          });
        }
      });

      gsap.fromTo(".project-card", { y: 55, opacity: 0, rotateX: 3 }, {
        y: 0, opacity: 1, rotateX: 0, duration: 0.85, stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: { trigger: ".project-list", start: "top 78%", once: true }
      });

      gsap.fromTo(".timeline-item", { x: -34, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.72, stagger: 0.2, ease: "power2.out",
        scrollTrigger: { trigger: ".timeline", start: "top 78%", once: true }
      });

      gsap.fromTo(".contact-panel > div", { y: 34, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.18, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-panel", start: "top 82%", once: true }
      });
    });
    return () => context.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex(index => (index + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const shell = document.querySelector(".site-shell");
    if (!shell) return;
    const move = event => {
      const x = event.clientX / Math.max(window.innerWidth, 1);
      const y = event.clientY / Math.max(window.innerHeight, 1);
      shell.style.setProperty("--pointer-x", `${x * 100}%`);
      shell.style.setProperty("--pointer-y", `${y * 100}%`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-in-view");
          document.querySelectorAll(".nav-links a").forEach(link => {
            link.classList.toggle("section-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { threshold: 0.28 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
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
          <motion.button whileHover={{ rotate: 18, scale: 1.08 }} whileTap={{ scale: 0.9 }} className="icon-button theme-toggle" aria-label="Toggle colour theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
          <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap reference-hero" id="home">
          <div className="hero-copy reference-hero-copy">
            <div className="eyebrow"><span className="status-dot" /> HI, I'M</div>
            <h1>Krutika<br /><span className="accent-text">Pardule</span></h1>
            <p className="hero-role" aria-live="polite">{roles[roleIndex]} <span className="typing-caret" /></p>
            <p className="hero-lede">I build responsive web applications and innovative solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View Projects <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Contact Me <Mail size={16} /></a>
            </div>
            <div className="social-row reference-social">
              <a aria-label="GitHub" href="https://github.com/krutika-0510" target="_blank" rel="noreferrer"><Github size={20} /></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
            </div>
          </div>
          <div className="hero-art avatar-art reference-avatar">
            <div className="avatar-aura" /><ThreeOrbitScene /><div className="avatar-orbit avatar-orbit-one" /><div className="avatar-orbit avatar-orbit-two" />
            <div className="reference-tech-bubble bubble-react"><Code2 size={17} /> REACT</div>
            <div className="reference-tech-bubble bubble-python"><span>🐍</span> PYTHON</div>
            <div className="reference-tech-bubble bubble-backend"><Database size={17} /> BACKEND</div>
            <div className="reference-tech-bubble bubble-ai"><BrainCircuit size={17} /> AI</div>
            <div className="reference-tech-bubble bubble-database"><Database size={18} /></div>
            <img className="cartoon-avatar reference-cartoon" src="/avatar.svg" alt="Cartoon-style female software developer" />
            <div className="avatar-floor-glow" />
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE</span><span className="strip-line" />
            <p>Turning ideas into working products, one commit at a time.</p>
          </div>
        </section>

        <section className="content-section section-wrap reveal reference-about" id="about">
          <div className="reference-about-icon"><Code2 size={76} /><span>&lt;/&gt;</span></div>
          <div className="section-kicker">ABOUT ME</div>
          <h2>A Bit About Me and What I Do</h2>
          <div className="reference-underline" />
          <p>I'm a passionate developer with a keen eye for creating efficient, user-friendly, and scalable applications. I love turning ideas into real-world solutions using clean code and modern technologies.</p>
        </section>

        <section className="content-section skills-section reveal reference-skills" id="skills">
          <div className="section-wrap">
            <div className="section-kicker">SKILLS &amp; EXPERTISE</div>
            <h2>Technologies I Work With</h2>
            <div className="reference-underline" />
            <div className="skills-grid">
              {skills.map(({ icon: Icon, title, items }, index) => (
                <article className="skill-card reference-skill-card" key={title}>
                  <h3>{title}</h3><Icon size={27} /><p>{items}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap reveal" id="projects">
          <div className="section-kicker">03 — SELECTED WORK</div>
          <div className="section-heading-row"><h2>Projects<span className="accent-text">.</span></h2><p>Learning by building real things.</p></div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {["All", "Mobile", "Web", "Data"].map(filter => <motion.button key={filter} layout whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} transition={{ type: "spring", stiffness: 420, damping: 24 }} className={activeFilter === filter ? "filter-chip active" : "filter-chip"} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</motion.button>)}
          </div>
          <div className="project-list">
            {visibleProjects.map((project) => (
              <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45, ease: "easeOut" }} whileHover={{ y: -5 }} className={project.featured ? "project-card featured-project" : "project-card"} key={project.number}>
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
              </motion.article>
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