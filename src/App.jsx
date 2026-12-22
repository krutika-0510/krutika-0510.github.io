import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Smartphone, BrainCircuit, GraduationCap,
  BriefcaseBusiness, Award, Sparkles, ExternalLink
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01", name: "GroceryWise", category: "FULL-STACK · MOBILE",
    description: "A household food-management platform bringing pantry organisation, shopping and meal planning into one connected experience.",
    detail: "Built as an evolving product with a React Native app and an Express / MongoDB backend. The goal is to make everyday household food management feel clearer and more manageable.",
    tags: ["React Native", "Expo", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/krutika-0510/GroceryWise", visual: "grocery"
  },
  {
    number: "02", name: "CIVICLINK", category: "WEB APPLICATION",
    description: "A digital space exploring more accessible ways for people to participate in their communities and report local issues.",
    detail: "A web-focused project centred on community issue reporting, civic participation and approachable user experiences.",
    tags: ["Web Development", "JavaScript"], link: "https://github.com/krutika-0510/CIVICLINK", visual: "civic"
  },
  {
    number: "03", name: "Olympic Medal Analysis", category: "DATA ANALYSIS",
    description: "Exploring Olympic medal records to find patterns across sporting history and make data easier to understand.",
    detail: "A Python data-analysis project focused on historical medal records, comparisons and communicating insights from a dataset.",
    tags: ["Python", "Data Analysis"], link: "https://github.com/krutika-0510/Olympic-medal-analysis", visual: "data"
  },
  {
    number: "04", name: "AURELLE — Jewellery UI", category: "INTERACTIVE WEB DESIGN",
    description: "A luxury jewellery experience shaped by editorial layouts, soft lavender tones and cinematic visual storytelling.",
    detail: "Created for the Devharbour UI Design & Animation Challenge, exploring a cinematic hero, image-led collections, scroll reveals, hover interactions and responsive navigation.",
    tags: ["HTML", "CSS", "JavaScript", "UI Animation"],
    link: "https://github.com/krutika-0510/jewellery-ui-challenge", visual: "jewellery"
  }
];

const skillGroups = [
  { number: "01", title: "Build for the web", icon: Code2, items: ["HTML", "CSS", "JavaScript", "React"] },
  { number: "02", title: "Think in systems", icon: Database, items: ["Node.js", "Express", "MongoDB", "MySQL", "Git"] },
  { number: "03", title: "Explore & experiment", icon: BrainCircuit, items: ["Python", "Java", "C++", "Machine Learning"] },
  { number: "04", title: "Create for people", icon: Smartphone, items: ["React Native", "Expo", "Responsive UI", "Accessibility"] }
];

function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProcess, setActiveProcess] = useState("shape");

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85, anchors: true });
    const tick = time => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const intro = document.querySelector(".intro-screen");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(intro, { autoAlpha: 0, pointerEvents: "none" });
      } else {
        const opening = gsap.timeline({ defaults: { ease: "power3.out" } });
        gsap.set(".intro-orbit", { scale: .2, rotation: -70, opacity: 0 });
        gsap.set(".intro-particle", { scale: 0, opacity: 0 });
        gsap.set(".intro-character", { yPercent: 28, opacity: 0, rotate: 7, scale: .82, transformOrigin: "50% 100%" });
        gsap.set(".intro-display span, .intro-display em", { yPercent: 115, rotateX: -65, opacity: 0, transformOrigin: "50% 100%" });
        opening
          .from(".intro-grid-glow", { opacity: 0, scale: .7, duration: .9 })
          .from(".intro-topline span", { y: -22, opacity: 0, duration: .6, stagger: .12 }, "-=.35")
          .to(".intro-orbit", { scale: 1, rotation: 0, opacity: 1, duration: 1.6, stagger: .15, ease: "expo.out" }, "-=.45")
          .to(".intro-particle", { scale: 1, opacity: .9, duration: .6, stagger: .05, ease: "back.out(2.2)" }, "-=1.1")
          .from(".intro-eyebrow", { y: 20, opacity: 0, letterSpacing: "8px", duration: .75 }, "-=.75")
          .to(".intro-display span", { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.05, ease: "power4.out" }, "-=.25")
          .to(".intro-display em", { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.1, ease: "power4.out" }, "-=.65")
          .to(".intro-character", { yPercent: 0, opacity: 1, rotate: 0, scale: 1, duration: 1.35, ease: "back.out(1.15)" }, "-=.8")
          .from(".intro-character-note", { x: 25, opacity: 0, duration: .6 }, "-=.55")
          .from(".intro-rule", { scaleX: 0, transformOrigin: "left", duration: .8 }, "-=.65")
          .from(".intro-line", { y: 30, opacity: 0, filter: "blur(10px)", duration: .8 }, "-=.4")
          .from(".intro-index", { y: 12, opacity: 0, duration: .55 }, "-=.35")
          .from(".intro-bottomline span", { y: 18, opacity: 0, duration: .55, stagger: .1 }, "-=.35")
          .to(".intro-scene", { scale: 1.035, duration: 1.1, ease: "sine.inOut" }, "+=.25")
          .to(".intro-scene", { y: -24, opacity: 0, scale: .96, filter: "blur(8px)", duration: .65, ease: "power2.in" }, "+=.2")
          .to(".intro-orbit", { scale: 1.55, rotation: 35, opacity: 0, duration: .9, stagger: .05 }, "<")
          .to(".intro-wash", { scale: 1.7, opacity: 0, duration: .8 }, "<")
          .to(intro, { clipPath: "inset(0 0 100% 0)", duration: 1.25, ease: "power4.inOut", onComplete: () => gsap.set(intro, { autoAlpha: 0, pointerEvents: "none" }) });
      }
      gsap.to(".top-progress", { scaleX: 1, transformOrigin: "left center", ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true } });
      gsap.from(".hero-kicker, .hero-title-line, .hero-intro, .hero-actions", {
        y: 42, opacity: 0, duration: 1.05, stagger: 0.12, ease: "power4.out", delay: 0.15
      });
      gsap.from(".hero-portrait", { scale: 0.88, opacity: 0, rotate: 5, duration: 1.35, ease: "power3.out", delay: 0.35 });
      gsap.from(".portrait-stamp, .portrait-caption, .hero-side-note, .hero-float-label", {
        y: 24, opacity: 0, duration: .9, stagger: .14, delay: .7, ease: "power3.out"
      });
      gsap.from(".hero-bottom span", {
        y: 18, opacity: 0, duration: .7, stagger: .12, delay: .9, ease: "power3.out"
      });
      gsap.fromTo(".hero-title-line", { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", duration: 1.05, stagger: .13, delay: .18, ease: "power4.out"
      });
      // Deliberate motion hierarchy: one strong entrance per content group,
      // light parallax only in the hero, and restrained reveals as sections arrive.
      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 28, opacity: 0, duration: .72, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.from(".hero-visual", {
        y: 18, opacity: 0, duration: 1.05, delay: .25, ease: "power3.out"
      });
      gsap.to(".marquee-track", {
        xPercent: -18, ease: "none",
        scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 1.2 }
      });
      gsap.to(".hero-visual", {
        yPercent: 7, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.5 }
      });
      gsap.from(".hero-orbit", {
        scale: .72, opacity: 0, rotate: -24, duration: 1.5, stagger: .18,
        delay: .45, ease: "power3.out"
      });
      gsap.to(".hero-orbit-one", { rotate: 360, duration: 42, repeat: -1, ease: "none" });
      gsap.to(".hero-orbit-two", { rotate: -360, duration: 58, repeat: -1, ease: "none" });
      gsap.utils.toArray(".project-panel").forEach((panel, i) => {
        gsap.from(panel, {
          y: 34, opacity: 0, duration: .78, delay: (i % 2) * .08,
          ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray(".skill-row").forEach((row, i) => {
        gsap.from(row, {
          x: i % 2 ? 18 : -18, opacity: 0, duration: .65,
          ease: "power2.out",
          scrollTrigger: { trigger: row, start: "top 90%", once: true }
        });
      });
      gsap.utils.toArray(".journey-item").forEach((item) => {
        gsap.from(item, {
          y: 24, opacity: 0, duration: .68, ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 89%", once: true }
        });
      });
      gsap.fromTo(".journey-route-fill", { scaleY: 0 }, {
        scaleY: 1, transformOrigin: "top center", ease: "none",
        scrollTrigger: { trigger: ".journey-route", start: "top 72%", end: "bottom 72%", scrub: .7 }
      });
      gsap.utils.toArray(".journey-item").forEach((item, index) => {
        gsap.fromTo(item.querySelector(".journey-symbol"),
          { scale: .82, rotate: -12 },
          { scale: 1, rotate: 0, duration: .7, ease: "back.out(1.7)",
            scrollTrigger: { trigger: item, start: "top 78%", once: true } }
        );
        gsap.fromTo(item.querySelector(".journey-date"),
          { x: -12, opacity: 0 },
          { x: 0, opacity: 1, duration: .6, ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 82%", once: true } }
        );
      });
      gsap.from(".contact-big", {
        y: 42, opacity: 0, duration: .85, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-big", start: "top 88%", once: true }
      });
      gsap.from(".contact-bottom", {
        y: 24, opacity: 0, duration: .7, ease: "power2.out",
        scrollTrigger: { trigger: ".contact-bottom", start: "top 90%", once: true }
      });
      gsap.from(".site-footer", {
        y: 16, opacity: 0, duration: .65, ease: "power2.out",
        scrollTrigger: { trigger: ".site-footer", start: "top 96%", once: true }
      });
    }, root);

    const cursor = document.querySelector(".cursor-orb");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onPointerMove = (event) => {
      if (!cursor || !finePointer || reduceMotion) return;
      gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: .22, ease: "power3.out", overwrite: true });
      const target = event.target.closest("a, button, .project-panel");
      cursor.classList.toggle("is-active", Boolean(target));
    };
    const onPointerDown = () => cursor?.classList.add("is-pressed");
    const onPointerUp = () => cursor?.classList.remove("is-pressed");
    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }

    const panels = gsap.utils.toArray(".project-panel");
    const tiltHandlers = panels.map((panel) => {
      const art = panel.querySelector(".project-art");
      const move = (event) => {
        if (!finePointer || reduceMotion || !art) return;
        const bounds = panel.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        gsap.to(art, { rotateY: x * 7, rotateX: y * -6, transformPerspective: 1100, duration: .45, ease: "power2.out", overwrite: true });
      };
      const leave = () => {
        if (art) gsap.to(art, { rotateY: 0, rotateX: 0, duration: .65, ease: "power3.out", overwrite: true });
      };
      panel.addEventListener("pointermove", move);
      panel.addEventListener("pointerleave", leave);
      return () => {
        panel.removeEventListener("pointermove", move);
        panel.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      tiltHandlers.forEach((cleanup) => cleanup());
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const nav = [{ label: "About", href: "#about" }, { label: "Work", href: "#work" }, { label: "Process", href: "#process" }, { label: "Skills", href: "#skills" }, { label: "Journey", href: "#journey" }];

  return (
    <div className="portfolio" ref={root}>
      <a className="skip-link" href="#main-content">SKIP TO CONTENT</a>
      <div className="intro-screen" aria-hidden="true">
        <div className="intro-grain" /><div className="intro-wash" />
        <div className="intro-grid-glow" />
        <div className="intro-orbit intro-orbit-a" /><div className="intro-orbit intro-orbit-b" /><div className="intro-orbit intro-orbit-c" />
        <span className="intro-particle particle-a" /><span className="intro-particle particle-b" /><span className="intro-particle particle-c" /><span className="intro-particle particle-d" /><span className="intro-particle particle-e" /><span className="intro-particle particle-f" /><span className="intro-particle particle-g" /><span className="intro-particle particle-h" />
        <div className="intro-topline"><span>KRUTIKA PARDULE <i>®</i></span><span>PORTFOLIO / 2026</span></div>
        <div className="intro-scene">
          <div className="intro-copy">
            <span className="intro-eyebrow">CURIOUS ENGINEER. PRACTICAL BUILDER.</span>
            <h2 className="intro-display"><span>Code &</span><em>curiosity.</em></h2>
            <div className="intro-rule" />
            <p className="intro-line">I’m Krutika —<br /><em>an engineer in progress.</em></p>
            <span className="intro-index">COMPUTER ENGINEERING · INDIA · 001</span>
          </div>
          <div className="intro-character-wrap">
            <div className="intro-character-orbit" />
            <div className="intro-character-glow" />
            <img className="intro-character" src="https://codess.cafe/assets/ll-DcqYlMLv.png" alt="" />
            <span className="intro-character-note">DESIGN · DEVELOPMENT · DETAIL</span>
          </div>
        </div>
        <div className="intro-bottomline"><span>THINK · BUILD · DEBUG · IMPROVE</span><span>WELCOME TO MY WORLD <b>↓</b></span></div>
        <div className="intro-edge-note">SCROLL TO EXPLORE / 2026</div>
      </div>
      <div className="cursor-orb" aria-hidden="true" />
      <div className="top-progress" />
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>KP<span>®</span></a>
        <nav id="primary-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          {nav.map(item => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="main-content">
        <section className="hero" id="home">
          <div className="hero-meta hero-kicker"><span className="availability"><i /> OPEN TO INTERNSHIPS & OPPORTUNITIES</span><span>COMPUTER ENGINEERING · INDIA</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="hero-pretitle hero-title-line">HI, I'M KRUTIKA — LET'S BUILD.</p>
              <h1 className="hero-title">
                <span className="hero-title-line">I build</span>
                <span className="hero-title-line title-outline">useful things<span className="title-period">.</span></span>
              </h1>
              <p className="hero-intro">I’m a Computer Engineering student building full-stack and mobile applications. I enjoy connecting thoughtful interfaces with practical backend logic, then testing, debugging and improving the experience.</p>
              <div className="hero-actions">
                <motion.a whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pill-button pill-dark" href="#work">EXPLORE MY WORK <ArrowDownRight size={17} /></motion.a>
                <a className="text-arrow" href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noopener noreferrer" aria-label="Connect with Krutika on LinkedIn">CONNECT ON LINKEDIN <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-cross" aria-hidden="true"><i /><i /><i /><i /></div><div className="portrait-backdrop" /><div className="hero-orbit hero-orbit-one" aria-hidden="true" /><div className="hero-orbit hero-orbit-two" aria-hidden="true" /><span className="hero-float-label hero-float-top">BUILDING WITH PURPOSE <i>✳</i></span><span className="hero-float-label hero-float-bottom">LEARNING · CREATING · ITERATING</span>
              <div className="portrait-stamp">DESIGN<br />MEETS<br />LOGIC <span>✳</span></div>
              <div className="hero-portrait">
                <img src="https://codess.cafe/assets/ll-DcqYlMLv.png" alt="3D illustrated student developer character working on a laptop" />
              </div>
              <div className="portrait-caption"><span>FIG. 01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
              <span className="hero-side-note">SCROLL TO DISCOVER ↓</span>
            </div>
          </div>
          <div className="hero-bottom"><span>BASED IN INDIA</span><span>THINKING IN SYSTEMS · BUILDING FOR PEOPLE ↘</span><span>2026 — {new Date().getFullYear()}</span></div>
        </section>

        <section className="marquee" aria-label="What I love building">
          <div className="marquee-track"><span>THOUGHTFUL CODE</span><b>✳</b><span>USEFUL PRODUCTS</span><b>✳</b><span>CONTINUOUS LEARNING</span><b>✳</b><span>THOUGHTFUL CODE</span><b>✳</b><span>USEFUL PRODUCTS</span><b>✳</b></div>
        </section>

        <section className="about-section" id="about">
          <div className="section-index reveal-up"><span>01 / ABOUT</span><span>CURIOUS BY NATURE. CAREFUL BY PRACTICE.</span></div>
          <div className="about-layout">
            <h2 className="about-statement reveal-up">Good software starts<br />with a problem worth<br /><em>solving.</em></h2>
            <div className="about-copy reveal-up">
              <span className="small-star">✳</span>
              <p className="about-lead">I’m a Computer Engineering student who enjoys understanding how systems work and building software that makes everyday tasks easier. I’m especially interested in full-stack development, backend systems and thoughtful product experiences.</p>
              <p>My projects help me practise the full development cycle: understanding requirements, designing interfaces, writing application logic, connecting databases, testing features and fixing bugs. I’m continuing to strengthen my fundamentals by building, reviewing and improving real working projects.</p>
              <div className="about-facts"><div><strong>8.21</strong><span>B.E. CGPA · VIVA</span></div><div><strong>86.20%</strong><span>DIPLOMA · THAKUR POLYTECHNIC</span></div></div><a className="profile-link" href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noreferrer"><Linkedin size={16} /> MORE ABOUT MY JOURNEY ON LINKEDIN <ArrowUpRight size={15} /></a>
            </div>
            <div className="about-character" aria-label="Illustrated developer character">
              <div className="about-character-orbit" />
              <img src="https://codess.cafe/assets/ll-DcqYlMLv.png" alt="Illustration of a developer working at a laptop" loading="lazy" />
              <span>LEARNING BY MAKING ✳</span>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-index reveal-up"><span>02 / SELECTED WORK</span><span>A FEW THINGS I'VE MADE</span></div>
          <div className="work-heading reveal-up"><h2>Projects I've<br /><em>built.</em></h2><p>A selection of hands-on work across full-stack product development, community-focused web experiences, Python data analysis and interactive UI design.</p></div>
          <div className="project-track"><div className="project-stack">
            {projects.map((project, index) => (
              <article className={"project-panel project-" + project.visual} key={project.number}>
                <div className="project-art">
                  <div className="project-art-grid" />
                  {project.visual === "grocery" ? <div className="art-grocery"><span className="art-label">EVERYDAY, SIMPLIFIED</span><div className="grocery-orbit"><i /><i /><i /><b>GW</b></div><div className="grocery-card"><small>YOUR HOUSEHOLD</small><strong>Good things<br />start here.</strong><span>PLAN · SHOP · ENJOY</span></div></div> :
                   project.visual === "civic" ? <div className="art-civic"><span className="art-label">COMMUNITY, CONNECTED</span><div className="civic-window"><div className="civic-top"><i /><i /><i /><span>CIVICLINK</span></div><strong>Your voice.<br /><em>Your community.</em></strong><div className="civic-lines"><i /><i /><i /></div><div className="civic-pin">↗</div></div></div> :
                   project.visual === "data" ? <div className="art-data"><span className="art-label">A HISTORY IN NUMBERS</span><div className="data-orbit data-orbit-one" /><div className="data-orbit data-orbit-two" /><div className="data-chart"><span>MEDAL<br />INSIGHTS</span><div>{[34,58,43,76,52,91,67].map((v,i)=><i key={i} style={{height:v+"%"}} />)}</div></div></div> :
                   <div className="art-jewellery"><span className="art-label">AURELLE · A WORLD OF JEWELLERY</span><div className="jewel-halo jewel-halo-one" /><div className="jewel-halo jewel-halo-two" /><div className="jewel-glass"><span>THE ART OF</span><strong>being<br /><em>you.</em></strong><i>✳</i></div><div className="jewel-gem"><i /><b /></div><span className="jewel-caption">MADE TO BE YOURS</span></div>}
                  <span className="art-number">{project.number} / 04</span><span className="project-visual-note">PROJECT CONCEPT VISUAL</span>
                </div>
                <div className="project-info">
                  <div className="project-topline"><span>{project.category}</span><span>0{index+1} — 04</span></div>
                  <h3>{project.name}<span>.</span></h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <p className="project-detail">{project.detail}</p>
                  <a className="project-visit" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={"Open " + project.name + " GitHub repository in a new tab"}>VIEW GITHUB REPOSITORY <ArrowUpRight size={17} /></a>
                </div>
              </article>
            ))}
          </div></div>
          <div className="work-foot"><span>MORE EXPERIMENTS, MORE LEARNING.</span><a href="https://github.com/krutika-0510?tab=repositories" target="_blank" rel="noreferrer">ALL REPOSITORIES <ExternalLink size={14} /></a></div>
        </section>

        <section className="process-section" id="process">
          <div className="section-index reveal-up"><span>03 / HOW I BUILD</span><span>IDEA TO EXPERIENCE</span></div>
          <div className="process-heading reveal-up"><h2>How I approach<br /><em>engineering.</em></h2><p>I start by understanding the requirement, break it into smaller parts, build the core functionality, test the result and improve it based on what I learn.</p></div>
          <div className="process-demo reveal-up">
            <div className="process-tabs" role="tablist" aria-label="Development process">
              <button className={activeProcess === "shape" ? "is-active" : ""} onClick={() => setActiveProcess("shape")} role="tab" aria-selected={activeProcess === "shape"}><span>01</span> THE RAW IDEA</button>
              <button className={activeProcess === "build" ? "is-active" : ""} onClick={() => setActiveProcess("build")} role="tab" aria-selected={activeProcess === "build"}><span>02</span> THE BUILD</button>
              <button className={activeProcess === "polish" ? "is-active" : ""} onClick={() => setActiveProcess("polish")} role="tab" aria-selected={activeProcess === "polish"}><span>03</span> THE FINISH</button>
            </div>
            <div className={"process-stage stage-" + activeProcess}>
              <div className="process-stage-top"><span>PROJECT WORKFLOW / 001</span><span>{activeProcess === "shape" ? "DISCOVER & DEFINE" : activeProcess === "build" ? "STRUCTURE & DEVELOP" : "REFINE & DELIVER"}</span></div>
              <div className="process-canvas">
                <div className="process-sketch"><span className="sketch-label">A THOUGHT</span><div className="sketch-circle" /><div className="sketch-line line-a" /><div className="sketch-line line-b" /><div className="sketch-line line-c" /><span className="sketch-note">make it useful ↗</span></div>
                <div className="process-arrow">→</div>
                <div className="process-product"><div className="product-top"><i /><i /><i /><span>{activeProcess === "shape" ? "IDEA BOARD" : activeProcess === "build" ? "IN PROGRESS" : "READY TO EXPLORE"}</span></div><div className="product-layout"><div className="product-sidebar"><b>KP.</b><i /><i /><i /><i /></div><div className="product-main"><small>{activeProcess === "shape" ? "THE PROBLEM" : activeProcess === "build" ? "THE EXPERIENCE" : "THE FINAL DETAIL"}</small><strong>{activeProcess === "shape" ? "Start with a real need." : activeProcess === "build" ? "Turn the plan into a product." : "Make every detail count."}</strong><div className="product-blocks"><i /><i /><i /></div><div className="product-cta">{activeProcess === "polish" ? "READY TO SHIP ↗" : activeProcess === "build" ? "BUILDING..." : "EXPLORE THE IDEA ↗"}</div></div></div></div>
              </div>
              <div className="process-stage-bottom"><strong>{activeProcess === "shape" ? "Clarity before code." : activeProcess === "build" ? "Thoughtful structure. Working features." : "A considered, responsive finish."}</strong><p>{activeProcess === "shape" ? "I begin by understanding who the product is for, what problem it solves and what a useful first version should do." : activeProcess === "build" ? "I organise the interface, connect the logic and build the core experience with maintainable, practical technology." : "I refine typography, spacing, colour, responsiveness and interactions—then test the experience across screen sizes."}</p></div>
            </div>
          </div>
          <div className="process-proof"><span>MY STANDARD</span><p>Clear communication · Careful implementation · Honest progress · Details that respect the people using the product.</p></div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-index reveal-up"><span>04 / THE TOOLKIT</span><span>ALWAYS LEARNING SOMETHING NEW</span></div>
          <div className="skills-heading reveal-up"><h2>My engineering<br /><em>toolkit.</em></h2><p>This is the toolkit I use across coursework and personal projects. Some technologies are stronger than others; I’m actively building depth through implementation, debugging and continued practice.</p></div>
          <div className="skills-list">
            {skillGroups.map(({number,title,icon:Icon,items}) => <div className="skill-row" key={number}>
              <span className="skill-no">{number}</span><Icon className="skill-icon" size={25} /><h3>{title}</h3><div className="skill-items">{items.map(item=><span key={item}>{item}</span>)}</div><ArrowUpRight className="skill-arrow" size={19} />
            </div>)}
          </div>
        </section>

        <section className="journey-section" id="journey">
          <div className="section-index reveal-up"><span>05 / THE JOURNEY</span><span>SMALL STEPS. REAL PROGRESS.</span></div>
          <div className="journey-heading reveal-up"><h2>Learning. Building.<br /><em>Getting better.</em></h2><p>My path so far—from engineering fundamentals to hands-on projects and practical development experience.</p></div>
          <div className="journey-route">
            <aside className="journey-route-rail" aria-hidden="true">
              <span className="route-rail-label">THE ROUTE SO FAR</span>
              <div className="route-line"><i className="journey-route-fill" /></div>
              <div className="route-stop-labels"><span>01 <b>FOUNDATION</b></span><span>02 <b>LEARNING</b></span><span>03 <b>BUILDING</b></span><span>04 <b>NEXT</b></span></div>
              <span className="route-rail-foot">KEEP MOVING ↘</span>
            </aside>
            <div className="journey-list">
              <article className="journey-item reveal-up"><span className="journey-date">2022 — 2025</span><div className="journey-symbol"><GraduationCap /></div><div><small>STOP 01 · FOUNDATION</small><h3>Computer Engineering Diploma</h3><p>Thakur Polytechnic · First Class Distinction · 86.20%.</p></div><span className="journey-kind">COMPLETED</span></article>
              <article className="journey-item reveal-up"><span className="journey-date">CURRENT</span><div className="journey-symbol"><GraduationCap /></div><div><small>STOP 02 · LEARNING</small><h3>Computer Engineering</h3><p>TE / Semester V · VIVA Institute of Technology. Building a stronger foundation in software, systems and product development.</p></div><span className="journey-kind">STUDENT</span></article>
              <article className="journey-item reveal-up"><span className="journey-date">2026</span><div className="journey-symbol"><Award /></div><div><small>STOP 03 · BUILDING</small><h3>Learning through projects and practice</h3><p>CodSoft Python Internship (February 2026) · Cisco Python Essentials 1 · edQuest MERN Stack Developer and Decode Problem Solving · Machine Learning learning track (30 hours).</p><p className="journey-projects">PYTHON PRACTICE: Calculator · Contact Manager · To-Do Manager · Password Generator · Rock Paper Scissors.</p></div><span className="journey-kind">CERTIFICATES</span></article>
              <article className="journey-item reveal-up"><span className="journey-date">DEC 2026</span><div className="journey-symbol"><BriefcaseBusiness /></div><div><small>STOP 04 · REAL-WORLD THINKING</small><h3>Deloitte Australia — Technology Job Simulation</h3><p>Worked with Python to convert telemetry JSON data and ISO 8601 timestamps into epoch milliseconds, then proposed a dashboard approach. Completed all 3 local tests.</p><a href="https://www.theforage.com/" target="_blank" rel="noopener noreferrer">VIEW FORAGE <ArrowUpRight size={13} /></a></div><span className="journey-kind">SIMULATION</span></article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-top section-index"><span>06 / SAY HELLO</span><span>GOOD THINGS START WITH A CONVERSATION.</span></div>
          <p className="contact-eyebrow reveal-up">HAVE A PROJECT, AN IDEA OR AN OPPORTUNITY?</p>
          <h2 className="contact-big">Let's build<br /><em>something</em><br />useful<span>.</span></h2>
          <div className="contact-bottom">
            <p>I’m open to software development internships and entry-level opportunities where I can contribute thoughtfully, learn from experienced engineers and help build products that solve real problems.</p>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noreferrer"><Linkedin size={17} /> CONNECT ON LINKEDIN <ArrowUpRight size={15} /></a>
              <a href="https://github.com/krutika-0510?tab=repositories" target="_blank" rel="noreferrer"><Github size={17} /> EXPLORE GITHUB <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#home">KP<span>®</span></a><p>DESIGNED WITH CURIOSITY. BUILT WITH INTENTION.</p><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} KRUTIKA PARDULE</span></footer>
    </div>
  );
}

export default App;
