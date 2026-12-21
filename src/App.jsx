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
  const [activeProject, setActiveProject] = useState(0);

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
      gsap.from(".portrait-stamp, .portrait-caption, .hero-side-note", {
        y: 24, opacity: 0, duration: .9, stagger: .14, delay: .7, ease: "power3.out"
      });
      gsap.from(".hero-bottom span", {
        y: 18, opacity: 0, duration: .7, stagger: .12, delay: .9, ease: "power3.out"
      });
      gsap.fromTo(".hero-title-line", { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", duration: 1.05, stagger: .13, delay: .18, ease: "power4.out"
      });
      gsap.utils.toArray(".reveal-up").forEach(el => {
        gsap.from(el, {
          y: 65, opacity: 0, duration: 0.95, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true }
        });
      });
      gsap.utils.toArray(".skill-row").forEach((el, i) => {
        gsap.from(el, {
          x: i % 2 ? 45 : -45, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray(".about-statement, .work-heading h2, .skills-heading h2, .journey-heading h2").forEach((el) => {
        gsap.fromTo(el, { y: 70, rotateX: -12, transformOrigin: "50% 100%", opacity: 0 }, {
          y: 0, rotateX: 0, opacity: 1, duration: 1.15, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 84%", once: true }
        });
      });
      gsap.utils.toArray(".project-panel").forEach((el, i) => {
        gsap.from(el, {
          y: 55, opacity: 0, rotate: i % 2 ? 1.5 : -1.5, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%", once: true }
        });
      });
      gsap.to(".marquee-track", {
        xPercent: -28, ease: "none",
        scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 1 }
      });
      gsap.to(".hero-visual", {
        yPercent: 13, rotate: 2, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".portrait-backdrop", {
        scale: 1.16, rotate: 22, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.fromTo(".hero-portrait img", { y: 0 }, {
        y: -18, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.utils.toArray(".section-index").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, {
          clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
      });
      gsap.utils.toArray(".project-art").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 12% 12% 12%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 82%", once: true }
        });
      });
      gsap.utils.toArray(".journey-item").forEach((el, i) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 0 100%)", x: 24 }, {
          clipPath: "inset(0 0 0 0)", x: 0, duration: .85, delay: i * .06,
          ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      if (window.matchMedia("(min-width: 901px)").matches) {
        const track = document.querySelector(".project-stack");
        const panels = gsap.utils.toArray(".project-panel");
        if (track && panels.length > 1) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth * .82);
          gsap.to(track, {
            x: () => -distance(), ease: "none",
            scrollTrigger: {
              trigger: ".project-track", start: "top 18%", end: () => "+=" + distance(),
              pin: true, scrub: 1, invalidateOnRefresh: true
            }
          });
          gsap.fromTo(".project-panel", { scale: .94 }, {
            scale: 1, stagger: .08, ease: "none",
            scrollTrigger: { trigger: ".project-track", start: "top 18%", end: () => "+=" + distance(), scrub: 1 }
          });
        }
      }
      // A final, continuous scroll-story layer: subtle movement across every
      // remaining section, with restrained staggered entrances at the end.
      gsap.utils.toArray(".about-facts > div").forEach((el, i) => {
        gsap.from(el, {
          y: 34, opacity: 0, duration: .8, delay: i * .12, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.from(".work-foot", {
        y: 28, opacity: 0, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: ".work-foot", start: "top 90%", once: true }
      });
      gsap.from(".contact-bottom > *", {
        y: 38, opacity: 0, duration: .9, stagger: .16, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-bottom", start: "top 84%", once: true }
      });
      gsap.from(".site-footer > *", {
        y: 18, opacity: 0, duration: .65, stagger: .1, ease: "power2.out",
        scrollTrigger: { trigger: ".site-footer", start: "top 94%", once: true }
      });
      gsap.to(".hero:before", {
        yPercent: 22, rotation: 10, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.25 }
      });
      gsap.utils.toArray(".about-section, .work-section, .skills-section, .journey-section, .contact-section").forEach((section, i) => {
        const index = section.querySelector(".section-index");
        if (index) gsap.to(index, {
          x: i % 2 ? 12 : -12, opacity: .72, ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.4 }
        });
      });
      gsap.to(".site-footer", {
        backgroundPosition: "100% 50%", ease: "none",
        scrollTrigger: { trigger: ".site-footer", start: "top bottom", end: "bottom bottom", scrub: 1 }
      });

      gsap.from(".contact-big", {
        y: 90, opacity: 0, duration: 1.1, ease: "power4.out",
        scrollTrigger: { trigger: ".contact-section", start: "top 72%", once: true }
      });
      gsap.utils.toArray(".project-panel").forEach((panel) => {
        const bits = panel.querySelectorAll(".project-topline, .project-info h3, .project-info > p, .project-tags span, .project-visit");
        gsap.from(bits, {
          y: 26, opacity: 0, duration: .65, stagger: .055, ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 78%", once: true }
        });
      });
      gsap.utils.toArray(".skill-items span").forEach((el, i) => {
        gsap.from(el, {
          scale: .72, y: 12, opacity: 0, duration: .45, delay: (i % 5) * .045, ease: "back.out(1.7)",
          scrollTrigger: { trigger: el.closest(".skill-row"), start: "top 82%", once: true }
        });
      });
      gsap.utils.toArray(".journey-symbol").forEach((el) => {
        gsap.fromTo(el, { scale: .4, rotate: -35 }, {
          scale: 1, rotate: 0, duration: .8, ease: "back.out(1.8)",
          scrollTrigger: { trigger: el, start: "top 85%", once: true }
        });
      });
      gsap.from(".contact-links a", {
        y: 35, opacity: 0, rotate: 3, duration: .7, stagger: .12, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-links", start: "top 88%", once: true }
      });
      gsap.to(".contact-section", {
        backgroundColor: "#c9e75c", ease: "none",
        scrollTrigger: { trigger: ".contact-section", start: "top bottom", end: "top top", scrub: 1 }
      });
      gsap.to(".project-art-grid", {
        backgroundPosition: "70px 70px", ease: "none",
        scrollTrigger: { trigger: ".work-section", start: "top bottom", end: "bottom top", scrub: 1 }
      });
      gsap.utils.toArray(".grocery-orbit").forEach((el) => {
        gsap.to(el, { rotation: "+=180", ease: "none", scrollTrigger: {
          trigger: el, start: "top bottom", end: "bottom top", scrub: 1
        }});
      });
      gsap.utils.toArray(".data-orbit").forEach((el, i) => {
        gsap.to(el, { rotation: i ? "+=45" : "-=55", scale: i ? 1.08 : .94, ease: "none", scrollTrigger: {
          trigger: el, start: "top bottom", end: "bottom top", scrub: 1
        }});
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
  const nav = [{ label: "About", href: "#about" }, { label: "Work", href: "#work" }, { label: "Skills", href: "#skills" }, { label: "Journey", href: "#journey" }];

  return (
    <div className="portfolio" ref={root}>
      <div className="intro-screen" aria-hidden="true">
        <div className="intro-grain" /><div className="intro-wash" />
        <div className="intro-grid-glow" />
        <div className="intro-orbit intro-orbit-a" /><div className="intro-orbit intro-orbit-b" /><div className="intro-orbit intro-orbit-c" />
        <span className="intro-particle particle-a" /><span className="intro-particle particle-b" /><span className="intro-particle particle-c" /><span className="intro-particle particle-d" /><span className="intro-particle particle-e" /><span className="intro-particle particle-f" /><span className="intro-particle particle-g" /><span className="intro-particle particle-h" />
        <div className="intro-topline"><span>KRUTIKA PARDULE <i>®</i></span><span>PORTFOLIO / 2026</span></div>
        <div className="intro-scene">
          <div className="intro-copy">
            <span className="intro-eyebrow">A CREATIVE MIND IN THE MAKING</span>
            <h2 className="intro-display"><span>Curiosity</span><em>in motion.</em></h2>
            <div className="intro-rule" />
            <p className="intro-line">I’m Krutika —<br /><em>developer, dreamer, doer.</em></p>
            <span className="intro-index">COMPUTER ENGINEERING · INDIA · 001</span>
          </div>
          <div className="intro-character-wrap">
            <div className="intro-character-orbit" />
            <div className="intro-character-glow" />
            <img className="intro-character" src="https://codess.cafe/assets/ll-DcqYlMLv.png" alt="" />
            <span className="intro-character-note">DESIGN × DEVELOPMENT</span>
          </div>
        </div>
        <div className="intro-bottomline"><span>CODE · CURIOSITY · CREATION</span><span>WELCOME TO MY WORLD <b>↓</b></span></div>
        <div className="intro-edge-note">SCROLL TO EXPLORE / 2026</div>
      </div>
      <div className="cursor-orb" aria-hidden="true" />
      <div className="top-progress" />
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>KP<span>®</span></a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {nav.map(item => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">LET'S TALK <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-meta hero-kicker"><span className="availability"><i /> OPEN TO OPPORTUNITIES</span><span>COMPUTER ENGINEERING · INDIA</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="hero-pretitle hero-title-line">HELLO, I'M KRUTIKA.</p>
              <h1 className="hero-title">
                <span className="hero-title-line">I make</span>
                <span className="hero-title-line title-outline">ideas work<span className="title-period">.</span></span>
              </h1>
              <p className="hero-intro">Developer in progress. Curious by nature. I turn thoughtful ideas into useful digital experiences — one build at a time.</p>
              <div className="hero-actions">
                <motion.a whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pill-button pill-dark" href="#work">EXPLORE MY WORK <ArrowDownRight size={17} /></motion.a>
                <a className="text-arrow" href="#about">A LITTLE ABOUT ME <ArrowDownRight size={16} /></a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-backdrop" />
              <div className="portrait-stamp">DESIGN<br />MEETS<br />LOGIC <span>✳</span></div>
              <div className="hero-portrait">
                <img src="https://codess.cafe/assets/ll-DcqYlMLv.png" alt="3D illustrated student developer character working on a laptop" />
              </div>
              <div className="portrait-caption"><span>FIG. 01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
              <span className="hero-side-note">SCROLL TO DISCOVER ↓</span>
            </div>
          </div>
          <div className="hero-bottom"><span>BASED IN INDIA</span><span>BUILDING WITH CURIOSITY ↘</span><span>2026 — {new Date().getFullYear()}</span></div>
        </section>

        <section className="marquee" aria-label="What I love building">
          <div className="marquee-track"><span>THOUGHTFUL CODE</span><b>✳</b><span>USEFUL PRODUCTS</span><b>✳</b><span>CONTINUOUS LEARNING</span><b>✳</b><span>THOUGHTFUL CODE</span><b>✳</b><span>USEFUL PRODUCTS</span><b>✳</b></div>
        </section>

        <section className="about-section" id="about">
          <div className="section-index reveal-up"><span>01 / ABOUT</span><span>A WORK IN PROGRESS, BY DESIGN.</span></div>
          <div className="about-layout">
            <h2 className="about-statement reveal-up">Curiosity is where<br />every good <em>build</em><br />begins<span>.</span></h2>
            <div className="about-copy reveal-up">
              <span className="small-star">✳</span>
              <p className="about-lead">I'm a Computer Engineering student who enjoys taking an idea from “what if?” to something people can actually use.</p>
              <p>I’m learning by building — exploring frontend experiences, backend systems and the space where technology meets everyday problems. I care about making software feel clear, considered and genuinely useful.</p>
              <div className="about-facts"><div><strong>04</strong><span>FEATURED PROJECTS</span></div><div><strong>01</strong><span>CURIOUS MIND</span></div></div>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-index reveal-up"><span>02 / SELECTED WORK</span><span>A FEW THINGS I'VE MADE</span></div>
          <div className="work-heading reveal-up"><h2>Made to <em>matter.</em></h2><p>Each project is a chance to learn something new, solve a real problem and get a little better at the craft.</p></div>
          <div className="project-track"><div className="project-stack">
            {projects.map((project, index) => (
              <article className={"project-panel project-" + project.visual} key={project.number} onMouseEnter={() => setActiveProject(index)}>
                <div className="project-art">
                  <div className="project-art-grid" />
                  {project.visual === "grocery" ? <div className="art-grocery"><span className="art-label">EVERYDAY, SIMPLIFIED</span><div className="grocery-orbit"><i /><i /><i /><b>GW</b></div><div className="grocery-card"><small>YOUR HOUSEHOLD</small><strong>Good things<br />start here.</strong><span>PLAN · SHOP · ENJOY</span></div></div> :
                   project.visual === "civic" ? <div className="art-civic"><span className="art-label">COMMUNITY, CONNECTED</span><div className="civic-window"><div className="civic-top"><i /><i /><i /><span>CIVICLINK</span></div><strong>Your voice.<br /><em>Your community.</em></strong><div className="civic-lines"><i /><i /><i /></div><div className="civic-pin">↗</div></div></div> :
                   project.visual === "data" ? <div className="art-data"><span className="art-label">A HISTORY IN NUMBERS</span><div className="data-orbit data-orbit-one" /><div className="data-orbit data-orbit-two" /><div className="data-chart"><span>MEDAL<br />INSIGHTS</span><div>{[34,58,43,76,52,91,67].map((v,i)=><i key={i} style={{height:v+"%"}} />)}</div></div></div> :
                   <div className="art-jewellery"><span className="art-label">AURELLE · A WORLD OF JEWELLERY</span><div className="jewel-halo jewel-halo-one" /><div className="jewel-halo jewel-halo-two" /><div className="jewel-glass"><span>THE ART OF</span><strong>being<br /><em>you.</em></strong><i>✳</i></div><div className="jewel-gem"><i /><b /></div><span className="jewel-caption">MADE TO BE YOURS</span></div>}
                  <span className="art-number">{project.number} / 04</span>
                </div>
                <div className="project-info">
                  <div className="project-topline"><span>{project.category}</span><span>0{index+1} — 04</span></div>
                  <h3>{project.name}<span>.</span></h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <p className="project-detail">{project.detail}</p>
                  <a className="project-visit" href={project.link} target="_blank" rel="noreferrer">VIEW PROJECT ON GITHUB <ArrowUpRight size={17} /></a>
                </div>
              </article>
            ))}
          </div></div>
          <div className="work-foot"><span>MORE EXPERIMENTS, MORE LEARNING.</span><a href="https://github.com/krutika-0510?tab=repositories" target="_blank" rel="noreferrer">ALL REPOSITORIES <ExternalLink size={14} /></a></div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-index reveal-up"><span>03 / THE TOOLKIT</span><span>ALWAYS LEARNING SOMETHING NEW</span></div>
          <div className="skills-heading reveal-up"><h2>Tools of the<br /><em>trade.</em></h2><p>I don't believe in knowing everything. I believe in staying curious, learning the right tools and using them with purpose.</p></div>
          <div className="skills-list">
            {skillGroups.map(({number,title,icon:Icon,items}) => <div className="skill-row" key={number}>
              <span className="skill-no">{number}</span><Icon className="skill-icon" size={25} /><h3>{title}</h3><div className="skill-items">{items.map(item=><span key={item}>{item}</span>)}</div><ArrowUpRight className="skill-arrow" size={19} />
            </div>)}
          </div>
        </section>

        <section className="journey-section" id="journey">
          <div className="section-index reveal-up"><span>04 / THE JOURNEY</span><span>SMALL STEPS. REAL PROGRESS.</span></div>
          <div className="journey-heading reveal-up"><h2>Learning by<br /><em>doing.</em></h2><p>The path so far — and plenty still ahead.</p></div>
          <div className="journey-list">
            <article className="journey-item reveal-up"><span className="journey-date">CURRENT</span><div className="journey-symbol"><GraduationCap /></div><div><small>EDUCATION</small><h3>Computer Engineering</h3><p>TE / Semester V · VIVA Institute of Technology</p></div><span className="journey-kind">STUDENT</span></article>
            <article className="journey-item reveal-up"><span className="journey-date">DEC 2026</span><div className="journey-symbol"><BriefcaseBusiness /></div><div><small>VIRTUAL EXPERIENCE</small><h3>Deloitte Australia — Technology Job Simulation</h3><p>Completed Python telemetry JSON conversion and ISO timestamp processing tasks; all 3 local tests passed.</p><a href="https://www.theforage.com/" target="_blank" rel="noreferrer">VIEW FORAGE <ArrowUpRight size={13} /></a></div><span className="journey-kind">SIMULATION</span></article>
            <article className="journey-item reveal-up"><span className="journey-date">ONGOING</span><div className="journey-symbol"><Award /></div><div><small>CERTIFICATIONS & LEARNING</small><h3>Building strong foundations</h3><p>CodSoft Python Internship · Cisco Python Essentials 1 · edQuest MERN, Machine Learning & Problem Solving (30 hours).</p></div><span className="journey-kind">LEARNING</span></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-top section-index"><span>05 / SAY HELLO</span><span>GOOD THINGS START WITH A CONVERSATION.</span></div>
          <p className="contact-eyebrow reveal-up">HAVE A PROJECT, AN IDEA OR AN OPPORTUNITY?</p>
          <h2 className="contact-big">Let's make<br /><em>something</em><br />meaningful<span>.</span></h2>
          <div className="contact-bottom">
            <p>I'm open to connecting about software development internships, collaborative projects and opportunities to learn.</p>
            <div className="contact-links">
              <a href="https://github.com/krutika-0510?tab=repositories" target="_blank" rel="noreferrer"><Code2 size={17} /> PROJECTS <ArrowUpRight size={15} /></a>
              <a href="https://www.linkedin.com/in/krutika-pardule-994b12282/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LINKEDIN <ArrowUpRight size={15} /></a>
              <a href="https://github.com/krutika-0510" target="_blank" rel="noreferrer"><Github size={17} /> GITHUB <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#home">KP<span>®</span></a><p>DESIGNED WITH CURIOSITY. BUILT WITH INTENTION.</p><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} KRUTIKA PARDULE</span></footer>
    </div>
  );
}

export default App;
