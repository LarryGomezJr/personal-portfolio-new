"use client";

import { useEffect, useState } from "react";

const projects = [
  { id: "01", year: "2026", title: "BudgetWise", kind: "PERSONAL FINANCE PLATFORM", company: "", description: "A personal finance dashboard for tracking income, expenses, savings, transactions, and upcoming bills in one focused workspace.", result: "Built to make everyday money management clear and approachable.", stack: "ReactJS  NEXTJS  MySQL  Railway  TailwindCSS  NodeJS  Vercel  Hostinger", image: "/projects/budgetwise.png", images: [] as string[], demo: "https://www.budgetwise.cloud", comingSoon: false, privateWork: false },
  { id: "02", year: "2025", title: "Hospital Billing & Patient Record System", kind: "HEALTHCARE PRODUCTION SYSTEM", company: "Medicotek, Inc.", description: "A web-based hospital system that streamlines radiology billing, patient records, analytics, and workflow automation for hospital staff.", result: "Production system deployed to two hospitals.", stack: "React  Next.js  Node.js  Express  SQL Server  REST API  GitHub  Bizbox Integration  MSSQL  TailwindCSS  Codex OpenAI", image: "", images: ["/projects/hospital-eamc.png", "/projects/hospital-vsmmc.png"], demo: "", comingSoon: false, privateWork: true },
  { id: "03", year: "NEXT", title: "Coming Soon...", kind: "PROJECT IN DEVELOPMENT", company: "", description: "Another focused digital product is taking shape behind the scenes.", result: "More details will be revealed soon.", stack: "IN PROGRESS", image: "", images: [] as string[], demo: "", comingSoon: true, privateWork: false },
];

const PROJECTS_PER_PAGE = 3;
const techStack = ["ReactJS", "NEXTJS", "TailwindCSS", "RESTful API", "NodeJS", "Postman", "Codex OpenAI", "MSSQL", "Railway", "Github"];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [projectPage, setProjectPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => { const saved = localStorage.getItem("portfolio-theme"); setDark(saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches); }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 600px)");
    const syncViewport = () => { setIsMobile(query.matches); setProjectPage(1); };
    syncViewport();
    query.addEventListener("change", syncViewport);
    return () => query.removeEventListener("change", syncViewport);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".hero, .tech-stack-section, .work, .lower, .next-role, .contact, footer, .project");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -55px" });
    elements.forEach((element) => {
      element.classList.add("reveal-item");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [projectPage]);
  const chooseTheme = (value: boolean) => { setDark(value); localStorage.setItem("portfolio-theme", value ? "dark" : "light"); };
  const projectsPerPage = isMobile ? 1 : PROJECTS_PER_PAGE;
  const projectPageCount = Math.ceil(projects.length / projectsPerPage);
  const visibleProjects = projects.slice((projectPage - 1) * projectsPerPage, projectPage * projectsPerPage);
  const changeProjectPage = (page: number) => {
    setProjectPage(page);
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main id="top" className="page-shell">
      <header className="site-nav">
        <a href="#top" className="nav-brand" aria-label="Portfolio home"><strong>LG</strong></a>
        <button className="nav-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation">{menuOpen ? "CLOSE" : "MENU"}</button>
        <div className={`nav-content ${menuOpen ? "open" : ""}`} id="main-navigation">
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#top" onClick={() => setMenuOpen(false)}>Home</a><a href="#tech-stack" onClick={() => setMenuOpen(false)}>Tech Stack</a><a href="#work" onClick={() => setMenuOpen(false)}>Projects</a><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          </nav>
          <div className="nav-actions"><a className="nav-email" href="mailto:larrygomez.dev@gmail.com">LET&apos;S TALK ↗</a><button className={`theme-toggle ${dark ? "dark" : ""}`} type="button" role="switch" aria-checked={dark} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} onClick={() => chooseTheme(!dark)}><span className="sun-icon" aria-hidden="true">☀</span><span className="moon-icon" aria-hidden="true">☾</span><i aria-hidden="true" /></button></div>
        </div>
        <button className={`nav-scrim ${menuOpen ? "open" : ""}`} type="button" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu" tabIndex={menuOpen ? 0 : -1} />
      </header>

      <div className="content">
        <section className="hero">
          <div><p className="hero-name">Larry Gomez Jr.</p><h1 style={{ fontSize: "clamp(38px, 3.6vw, 52px)" }}>I turn product ideas into<br/>systems people can rely on.</h1><p>Full-stack developer and product-minded engineer crafting fast, accessible, and genuinely useful web experiences. I care about the whole product—not just the code.</p><a href="mailto:larrygomez.dev@gmail.com" className="hero-email">→ larrygomez.dev@gmail.com</a></div>
          <figure className="hero-portrait"><img src="/larry-gomez-portrait.png" alt="Larry Gomez Jr. wearing a suit beside a window" /></figure>
        </section>

        <section className="tech-stack-section" id="tech-stack">
          <div className="section-bar"><span>TECH STACK</span><span>TOOLS I BUILD WITH</span></div>
          <div className="tech-stack-grid">
            {techStack.map((technology, index) => <div className="tech-stack-item" key={technology}><span>{String(index + 1).padStart(2, "0")}</span><strong>{technology}</strong></div>)}
          </div>
        </section>

        <section id="work" className="work">
          <div className="section-bar">
            <span>SELECTED WORK — CHRONOLOGICAL (NEWEST FIRST)</span>
            <nav className="project-pagination" aria-label="Project pages">
              <button type="button" onClick={() => changeProjectPage(projectPage - 1)} disabled={projectPage === 1} aria-label="Previous project page">←</button>
              {Array.from({ length: projectPageCount }, (_, index) => index + 1).map((page) => <button type="button" key={page} className={page === projectPage ? "active" : ""} onClick={() => changeProjectPage(page)} aria-label={`Project page ${page}`} aria-current={page === projectPage ? "page" : undefined}>{String(page).padStart(2, "0")}</button>)}
              <button type="button" onClick={() => changeProjectPage(projectPage + 1)} disabled={projectPage === projectPageCount} aria-label="Next project page">→</button>
            </nav>
          </div>
          <div className="project-list">
          {visibleProjects.map((project) => <article className="project" key={project.id}>
            <span className="project-id">{project.id}</span>
            <div className="project-copy"><div className="project-meta"><time>{project.year}</time></div><h2>{project.title} <small>{project.kind}</small></h2>{project.company && <span className="project-company">COMPANY — {project.company}</span>}<p>{project.description}</p><strong>→ &nbsp;{project.result}</strong><span className="stack">{project.stack}</span>{project.comingSoon ? <span className="coming-soon-button">Coming Soon</span> : project.privateWork ? <span className="private-work-label">Private Work</span> : <a className="demo-button" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>Live Demo <span aria-hidden="true">↗</span></a>}</div>
            {project.comingSoon ? <div className="project-image project-placeholder" role="img" aria-label="Project coming soon"><span>COMING</span><strong>SOON</strong><i>NEW WORK IN PROGRESS</i></div> : project.privateWork ? <div className="project-image private-gallery" role="img" aria-label="Hospital billing and patient record system deployed at two hospitals">{project.images.map((image, imageIndex) => <img src={image} alt="" aria-hidden="true" key={image} className={`private-gallery-image image-${imageIndex + 1}`} />)}<span>DEPLOYED AT TWO HOSPITALS</span></div> : <a className="project-image" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}><img src={project.image} alt={`${project.title} product interface`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} /></a>}
          </article>)}
          </div>
        </section>

        <section className="lower" id="experience">
          <div className="career-block"><h3>CAREER TIMELINE</h3><div className="timeline"><div><time>2025 — NOW</time><p><b>Full-Stack Developer</b><br/>Building data and workflow tools for growing teams.</p></div><div><time>2023 — 2025</time><p><b>Full-Stack Developer</b><br/>Shipped e-commerce and analytics platforms.</p></div><div><time>2021 — 2023</time><p><b>Software Engineer</b><br/>Focused on APIs, dashboards, and developer tooling.</p></div></div></div>
          <div className="education-block"><h3>EDUCATIONAL ATTAINMENT</h3><div className="timeline education-timeline"><div><time>2019 — 2023</time><p><b>Bachelor of Science in Computer Science</b><br/>Saint Francis of Assisi College</p></div><div><time>2017 — 2019</time><p><b>STEM (K to 12)</b><br/>AMA Computer College Las Piñas</p></div></div></div>
        </section>

        <section className="next-role" aria-labelledby="next-role-title">
          <div className="next-role-intro"><span>NEXT ROLE</span><p className="role-status"><i /> OPEN TO OPPORTUNITIES</p></div>
          <div className="next-role-main"><p>I&apos;M LOOKING FOR A POSITION AS A</p><h2 id="next-role-title">Full-Stack<br/>Developer.</h2><p className="next-role-copy">I&apos;m looking to join a product-focused team where I can contribute across the stack—from thoughtful interfaces to dependable APIs and data systems.</p><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=larrygomez.dev@gmail.com&amp;su=Full-Stack%20Developer%20Opportunity" target="_blank" rel="noreferrer">DISCUSS A ROLE ↗</a></div>
          <div className="role-strengths"><div><span>01</span><strong>End-to-end delivery</strong><p>Turning requirements into polished, working products.</p></div><div><span>02</span><strong>Frontend + backend</strong><p>Building cohesive experiences across interfaces, APIs, and data.</p></div><div><span>03</span><strong>Product mindset</strong><p>Balancing user needs, business goals, and maintainable code.</p></div></div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-main"><span>HAVE A PROBLEM WORTH SOLVING?</span><h2>Let&apos;s build something<br/>reliable.</h2><div className="contact-actions"><a href="mailto:larrygomez.dev@gmail.com">EMAIL ME ↗</a><a href="/resume.pdf" download>DOWNLOAD RÉSUMÉ ↓</a></div></div>
          <aside className="contact-details" aria-label="Contact information"><span>CONTACT INFORMATION</span><dl><div><dt>LINKEDIN</dt><dd><a href="https://www.linkedin.com/in/larry-gomez-jr-1bb173220/" target="_blank" rel="noreferrer">linkedin.com/in/larry-gomez-jr ↗</a></dd></div><div><dt>GMAIL</dt><dd><a href="mailto:larrygomez.dev@gmail.com">larrygomez.dev@gmail.com ↗</a></dd></div><div><dt>CONTACT NUMBER</dt><dd><a href="tel:+639153877937">0915-387-7937</a></dd></div><div><dt>LOCATION</dt><dd>Las Piñas City</dd></div></dl></aside>
        </section>
        <footer><span>© 2026 LG · LAS PIÑAS CITY</span><a href="#top">BACK TO TOP ↑</a></footer>
      </div>
    </main>
  );
}
