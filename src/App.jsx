import { useState, useEffect } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = [
  { cat: "Frontend", tags: ["React.js", "HTML5", "CSS3", "JavaScript", "Tailwind"] },
  { cat: "Backend", tags: ["Node.js", "Express.js", "REST APIs", "Python"] },
  { cat: "Languages", tags: ["JavaScript", "Java", "C++", "Python", "SQL"] },
  { cat: "CS Fundamentals", tags: ["DSA", "OOP", "UML", "SDA", "DBMS"] },
  { cat: "Tools", tags: ["Git", "GitHub", "VS Code", "Figma"] },
  { cat: "AI / ML", tags: ["NLP", "LLM APIs", "Prompt Eng."] },
];

const PROJECTS = [
  {
    num: "01",
    title: "FixKr",
    desc: "A smart platform that connects users with verified local service providers — plumbers, electricians, mechanics, and more. Features real-time booking, service tracking, and provider ratings.",
    tags: ["React.js", "Node.js", "MongoDB", "Express", "REST API"],
    github: "https://github.com/Ansir15",
    live: "#",
  },
  {
    num: "02",
    title: "NeuroNLP Studio",
    desc: "An AI-powered natural language processing platform enabling developers to analyze text, sentiment, entity extraction, and build custom NLP pipelines through an intuitive studio interface.",
    tags: ["Python", "NLP", "React.js", "LLM API", "FastAPI"],
    github: "https://github.com/Ansir15",
    live: "#",
  },
  {
    num: "03",
    title: "DevAgency",
    desc: "A full-stack digital agency website with project management features, client portal, service showcase, proposal generation, and integrated communication tools for freelance developers.",
    tags: ["React.js", "Node.js", "CSS3", "Express", "MongoDB"],
    github: "https://github.com/Ansir15",
    live: "#",
  },
  {
    num: "04",
    title: "ERP System",
    desc: "A comprehensive Enterprise Resource Planning system with modules for HR management, inventory tracking, payroll processing, financial reporting, and role-based access control for SMEs.",
    tags: ["React.js", "Node.js", "SQL", "Express", "OOP"],
    github: "https://github.com/Ansir15",
    live: "#",
  },
  {
    num: "05",
    title: "CNN Image Classification",
    desc: "A deep learning project implementing four custom CNN architectures with various regularization techniques (Dropout, Batch Normalization, L2) trained on the CIFAR-10 dataset. Includes a Flask web server for real-time image upload and classification.",
    tags: ["Python", "TensorFlow", "Keras", "Flask", "Deep Learning", "CNN"],
    github: "https://github.com/Ansir15/CNN-Image-Classification-with-Regularization-",
    live: "#",
  },
];

const PHRASES = [
  "Software Engineer",
  "MERN Stack Developer",
  "React.js",
  "ML & DL Engineer",
  "Desktop Apps",
];

function useTypingEffect(phrases) {
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = phrases[phraseIdx];
    let timeout;
    if (!deleting) {
      timeout = setTimeout(() => {
        setText(word.slice(0, charIdx + 1));
        if (charIdx + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIdx((c) => c + 1);
        }
      }, 90);
    } else {
      timeout = setTimeout(() => {
        setText(word.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx((p) => (p + 1) % phrases.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }, 60);
    }
    return () => clearTimeout(timeout);
  }, [text, charIdx, deleting, phraseIdx, phrases]);

  return text;
}

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Portfolio() {
  const typedText = useTypingEffect(PHRASES);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={styles.root}>
      {/* Glow Orb */}
      <div style={styles.glowOrb} />

      {/* NAV */}
      <nav style={styles.nav}>
        <span style={styles.navLogo}>ansir.dev</span>
        <div style={styles.navLinks}>
          {NAV_LINKS.map((n) => (
            <button key={n} onClick={() => scrollTo(n.toLowerCase())} style={styles.navLink}>
              {n}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroCopy}>
        <div style={styles.heroTag}>
          <span style={styles.heroline} />
          Software Engineer | MERN Stack Developer | React.js | ML & DL Engineer | Desktop Apps
        </div>
        <h1 style={styles.h1}>
          Hi, I'm{" "}
          <span style={styles.highlight}>Ansir Ali</span>
        </h1>
        <div style={styles.heroSub}>
          {typedText}
          <span style={styles.cursor} />
        </div>
        <p style={styles.heroDesc}>
          A passionate Software Engineering student and web developer from Depalpur with 2 years of experience building modern, scalable applications — from AI-powered tools to full-stack enterprise systems.
        </p>
        <div style={styles.btnGroup}>
          <button onClick={() => scrollTo("projects")} style={styles.btnPrimary}>
            View My Work
          </button>
          <button onClick={() => scrollTo("contact")} style={styles.btnOutline}>
            Get in Touch
          </button>
        </div>
          </div>
          <div style={styles.profileFrame}>
            <img src="/profile.jpeg" alt="Ansir Ali" style={styles.profileImage} />
          </div>
        </div>
      </section>

      <div style={styles.divider} />

      {/* ABOUT */}
      <section id="about" style={styles.section}>
        <div style={styles.sectionLabel}>// 01 — about</div>
        <h2 style={styles.sectionTitle}>Who I Am</h2>
        <div style={styles.aboutGrid}>
          <div>
            <p style={styles.aboutP}>
              I'm <strong style={{ color: "#F0F4FF" }}>Ansir Ali</strong>, a Software Engineering student from Depalpur with a deep passion for programming and web development. Over the past 2 years, I've been building real-world projects that solve meaningful problems.
            </p>
            <p style={styles.aboutP}>
              My journey spans from low-level data structures in Java and C++ to full-stack web applications, AI-integrated platforms, and enterprise resource planning systems. I love turning ideas into functional, elegant software.
            </p>
            <p style={styles.aboutP}>
              When I'm not coding, I'm exploring new technologies, contributing to open-source, and constantly pushing my limits in competitive programming and system design.
            </p>
          </div>
          <div style={styles.statsGrid}>
            {[
              { num: "2+", label: "Years Experience" },
              { num: "15+", label: "Projects Built" },
              { num: "5+", label: "Tech Stacks" },
              { num: "∞", label: "Lines of Code" },
            ].map((s) => (
              <div key={s.label} style={styles.stat}>
                <span style={styles.statNum}>{s.num}</span>
                <span style={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={styles.divider} />

      {/* SKILLS */}
      <section id="skills" style={styles.section}>
        <div style={styles.sectionLabel}>// 02 — skills</div>
        <h2 style={styles.sectionTitle}>Tech Stack</h2>
        <div style={styles.skillsGrid}>
          {SKILLS.map((g) => (
            <div key={g.cat} style={styles.skillGroup}>
              <h4 style={styles.skillCat}>{g.cat}</h4>
              <div style={styles.skillTags}>
                {g.tags.map((t) => (
                  <span key={t} style={styles.skillTag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={styles.divider} />

      {/* PROJECTS */}
      <section id="projects" style={styles.section}>
        <div style={styles.sectionLabel}>// 03 — projects</div>
        <h2 style={styles.sectionTitle}>Featured Work</h2>
        <div style={styles.projectsGrid}>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.num} project={p} />
          ))}
        </div>
      </section>

      <div style={styles.divider} />

      {/* CONTACT */}
      <section id="contact" style={styles.section}>
        <div style={styles.sectionLabel}>// 04 — contact</div>
        <h2 style={styles.sectionTitle}>Let's Connect</h2>
        <div style={styles.contactBox}>
          <h3 style={styles.contactTitle}>Open to opportunities</h3>
          <p style={styles.contactDesc}>
            Whether you have a project idea, a job opportunity, or just want to talk tech — I'd love to hear from you. Let's build something amazing together.
          </p>
          <a href="mailto:ansirali@email.com" style={styles.btnPrimary}>
            <MailIcon /> Send me an email
          </a>
          <div style={styles.socialLinks}>
            <a href="https://github.com/Ansir15" target="_blank" rel="noreferrer" style={styles.socialLink}>
              <GitHubIcon /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/ansirali/" target="_blank" rel="noreferrer" style={styles.socialLink}>
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        designed &amp; built by{" "}
        <span style={{ color: "#00D4FF" }}>Ansir Ali</span> • 2025
      </footer>
    </div>
  );
}

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{ ...styles.projectCard, ...(hovered ? styles.projectCardHover : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.cardTopBar(hovered)} />
      <div style={styles.projectNum}>PROJECT {project.num}</div>
      <h3 style={styles.projectTitle}>{project.title}</h3>
      <p style={styles.projectDesc}>{project.desc}</p>
      <div style={styles.projectTags}>
        {project.tags.map((t) => (
          <span key={t} style={styles.projectTag}>{t}</span>
        ))}
      </div>
      <div style={styles.projectLinks}>
        <a href={project.github} target="_blank" rel="noreferrer" style={styles.projectLink}>
          <GitHubIcon /> GitHub
        </a>
        <a href={project.live} target="_blank" rel="noreferrer" style={styles.projectLink}>
          <ExternalIcon /> Live Demo
        </a>
      </div>
    </div>
  );
}

const styles = {
  root: {
    fontFamily: "'Inter', -apple-system, sans-serif",
    background: "#050A14",
    color: "#F0F4FF",
    minHeight: "100vh",
    overflowX: "hidden",
    position: "relative",
  },
  glowOrb: {
    position: "fixed",
    width: 600,
    height: 600,
    background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)",
    borderRadius: "50%",
    top: -200,
    right: -200,
    pointerEvents: "none",
    zIndex: 0,
  },
  nav: {
    position: "fixed",
    top: 0, left: 0, right: 0,
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(5,10,20,0.85)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(0,212,255,0.15)",
    zIndex: 100,
  },
  navLogo: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#00D4FF",
  },
  navLinks: { display: "flex", gap: "2rem" },
  navLink: {
    background: "none",
    border: "none",
    color: "#8892A4",
    fontSize: "0.875rem",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "inherit",
    letterSpacing: "0.02em",
    padding: 0,
  },
  hero: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    padding: "6rem 4rem 4rem",
    maxWidth: 1100,
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  heroContent: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "3rem",
    flexWrap: "wrap",
    width: "100%",
  },
  heroCopy: {
    flex: "1 1 520px",
    minWidth: 280,
  },
  heroTag: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "0.8rem",
    color: "#00D4FF",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    marginBottom: "1.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flexWrap: "wrap",
    lineHeight: 1.7,
  },
  heroline: {
    display: "block",
    width: 32,
    height: 1,
    background: "#00D4FF",
  },
  h1: {
    fontSize: "clamp(3rem, 7vw, 5.5rem)",
    fontWeight: 800,
    lineHeight: 1.05,
    marginBottom: "0.25rem",
  },
  highlight: {
    color: "transparent",
    background: "linear-gradient(90deg, #00D4FF, #7B61FF)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
  },
  heroSub: {
    fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
    color: "#8892A4",
    fontWeight: 400,
    marginBottom: "2rem",
    minHeight: "2rem",
    display: "flex",
    alignItems: "center",
  },
  cursor: {
    display: "inline-block",
    width: 2,
    height: "1.2em",
    background: "#00D4FF",
    animation: "none",
    marginLeft: 2,
    verticalAlign: "text-bottom",
    opacity: 1,
  },
  heroDesc: {
    maxWidth: 560,
    color: "#8892A4",
    fontSize: "1rem",
    lineHeight: 1.75,
    marginBottom: "2.5rem",
  },
  btnGroup: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  profileFrame: {
    flex: "0 1 340px",
    width: "min(340px, 100%)",
    aspectRatio: "1 / 1",
    borderRadius: "50%",
    padding: 10,
    background: "linear-gradient(145deg, rgba(0,212,255,0.55), rgba(123,97,255,0.3))",
    boxShadow: "0 24px 70px rgba(0,0,0,0.42)",
  },
  profileImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center top",
    borderRadius: "50%",
    display: "block",
    border: "1px solid rgba(240,244,255,0.18)",
  },
  btnPrimary: {
    padding: "0.75rem 1.75rem",
    borderRadius: 6,
    fontSize: "0.9rem",
    fontWeight: 600,
    cursor: "pointer",
    background: "#00D4FF",
    color: "#050A14",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    fontFamily: "inherit",
    textDecoration: "none",
  },
  btnOutline: {
    padding: "0.75rem 1.75rem",
    borderRadius: 6,
    fontSize: "0.9rem",
    fontWeight: 600,
    cursor: "pointer",
    background: "transparent",
    color: "#00D4FF",
    border: "1px solid rgba(0,212,255,0.3)",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    fontFamily: "inherit",
  },
  section: {
    padding: "5rem 4rem",
    maxWidth: 1100,
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  sectionLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "0.75rem",
    color: "#00D4FF",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    marginBottom: "0.75rem",
  },
  sectionTitle: {
    fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
    fontWeight: 800,
    marginBottom: "3rem",
    borderBottom: "3px solid #00D4FF",
    display: "inline-block",
    paddingBottom: 8,
  },
  divider: {
    height: 1,
    background: "rgba(0,212,255,0.12)",
    maxWidth: 1100,
    margin: "0 auto",
  },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    alignItems: "center",
  },
  aboutP: {
    color: "#8892A4",
    lineHeight: 1.8,
    marginBottom: "1rem",
    fontSize: "0.95rem",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1.5rem",
    marginTop: "2rem",
  },
  stat: {
    background: "rgba(13,21,38,0.8)",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 10,
    padding: "1.25rem",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  statNum: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#00D4FF",
    fontFamily: "'JetBrains Mono', monospace",
  },
  statLabel: { color: "#8892A4", fontSize: "0.8rem" },
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1.5rem",
  },
  skillGroup: {
    background: "rgba(13,21,38,0.8)",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 12,
    padding: "1.5rem",
  },
  skillCat: {
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "#00D4FF",
    letterSpacing: "0.05em",
    marginBottom: "1rem",
    textTransform: "uppercase",
  },
  skillTags: { display: "flex", flexWrap: "wrap", gap: "0.5rem" },
  skillTag: {
    background: "rgba(0,212,255,0.08)",
    border: "1px solid rgba(0,212,255,0.2)",
    color: "#F0F4FF",
    fontSize: "0.78rem",
    padding: "0.3rem 0.7rem",
    borderRadius: 4,
    fontFamily: "'JetBrains Mono', monospace",
  },
  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.75rem",
  },
  projectCard: {
    background: "rgba(13,21,38,0.8)",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 14,
    padding: "1.75rem",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.3s",
    cursor: "pointer",
  },
  projectCardHover: {
    borderColor: "rgba(0,212,255,0.4)",
    transform: "translateY(-4px)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  },
  cardTopBar: (h) => ({
    position: "absolute",
    top: 0, left: 0, right: 0,
    height: 3,
    background: "linear-gradient(90deg, #00D4FF, #7B61FF)",
    transform: h ? "scaleX(1)" : "scaleX(0)",
    transformOrigin: "left",
    transition: "transform 0.3s",
  }),
  projectNum: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "0.7rem",
    color: "#00D4FF",
    letterSpacing: "0.15em",
    marginBottom: "0.75rem",
    opacity: 0.7,
  },
  projectTitle: { fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" },
  projectDesc: {
    color: "#8892A4",
    fontSize: "0.875rem",
    lineHeight: 1.7,
    marginBottom: "1.25rem",
  },
  projectTags: { display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" },
  projectTag: {
    fontSize: "0.72rem",
    padding: "0.2rem 0.6rem",
    background: "rgba(123,97,255,0.12)",
    border: "1px solid rgba(123,97,255,0.25)",
    color: "#B8A9FF",
    borderRadius: 3,
    fontFamily: "'JetBrains Mono', monospace",
  },
  projectLinks: { display: "flex", gap: "1rem" },
  projectLink: {
    fontSize: "0.82rem",
    color: "#00D4FF",
    display: "flex",
    alignItems: "center",
    gap: "0.35rem",
    fontWeight: 500,
    textDecoration: "none",
  },
  contactBox: {
    background: "#0D1526",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 16,
    padding: "3rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  contactTitle: { fontSize: "1.6rem", fontWeight: 700 },
  contactDesc: {
    color: "#8892A4",
    maxWidth: 500,
    margin: "1rem 0 2rem",
    fontSize: "0.95rem",
    lineHeight: 1.75,
  },
  socialLinks: {
    display: "flex",
    gap: "1.25rem",
    marginTop: "2rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  socialLink: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "#8892A4",
    fontSize: "0.875rem",
    padding: "0.6rem 1.25rem",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 500,
  },
  footer: {
    borderTop: "1px solid rgba(0,212,255,0.12)",
    textAlign: "center",
    padding: "2rem",
    color: "#8892A4",
    fontSize: "0.8rem",
    fontFamily: "'JetBrains Mono', monospace",
    position: "relative",
    zIndex: 1,
  },
};
