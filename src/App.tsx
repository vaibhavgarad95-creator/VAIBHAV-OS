
import { useEffect, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  BrainCircuit,
  Code2,
  Database,
  Cpu,
  Globe,
  GraduationCap,
  Mail,
  Phone,
  Sparkles,
  BriefcaseBusiness,
  Menu,
  X,
} from "lucide-react";

import About from "./components/About";
import Projects from "./components/Projects";
import AICore from "./components/AICore";
import "./App.css";

/* =========================================
   SCROLL REVEAL
========================================= */

function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 38 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   SCROLL PROGRESS
========================================= */

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const current =
        scrollable > 0 ? window.scrollY / scrollable : 0;

      setProgress(Math.min(1, Math.max(0, current)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX: progress }}
      />
    </div>
  );
}

/* =========================================
   DESKTOP CURSOR GLOW
========================================= */

function CursorGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 25,
    mass: 0.5,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 25,
    mass: 0.5,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="cursor-glow"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      aria-hidden="true"
    />
  );
}

/* =========================================
   CAPABILITIES DATA
========================================= */

const capabilities = [
  {
    icon: Code2,
    name: "Frontend Engineering",
    tools: "HTML · CSS · JavaScript · React · TypeScript",
  },
  {
    icon: Cpu,
    name: "Backend Engineering",
    tools: "Node.js · Express · REST APIs",
  },
  {
    icon: Database,
    name: "Data & Databases",
    tools: "MongoDB · MySQL · SQL · Prisma",
  },
  {
    icon: BrainCircuit,
    name: "AI & Intelligent Systems",
    tools: "AI Tools · Prompt Engineering · AI-powered applications",
  },
  {
    icon: Globe,
    name: "Development Workflow",
    tools: "Git · GitHub · Vercel · API Integration",
  },
  {
    icon: Sparkles,
    name: "Computer Science",
    tools: "C++ · Python · DSA · Problem Solving",
  },
];

/* =========================================
   SKILLS DATA
========================================= */

const skillGroups = [
  {
    category: "Programming Languages",
    number: "01",
    icon: Code2,
    description: "Writing clean, efficient and structured code.",
    skills: ["C++", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend Development",
    number: "02",
    icon: Globe,
    description: "Creating responsive and engaging user experiences.",
    skills: ["HTML5", "CSS3", "React", "Responsive Design", "Vite"],
  },
  {
    category: "Backend Development",
    number: "03",
    icon: Cpu,
    description: "Building application logic, services and APIs.",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Databases & Data",
    number: "04",
    icon: Database,
    description: "Working with structured and unstructured data.",
    skills: ["MongoDB", "MySQL", "Prisma"],
  },
  {
    category: "Developer Tools",
    number: "05",
    icon: BriefcaseBusiness,
    description: "Tools for development, collaboration and deployment.",
    skills: ["Git", "GitHub", "VS Code", "Vercel", "API Integration"],
  },
  {
    category: "AI & Computer Science",
    number: "06",
    icon: BrainCircuit,
    description: "Exploring intelligent systems and computational thinking.",
    skills: [
      "AI Tools",
      "Prompt Engineering",
      "Data Structures",
      "Algorithms",
      "Problem Solving",
    ],
  },
];

/* =========================================
   NAVIGATION LINKS
========================================= */

const navigationLinks = [
  { number: "01", label: "Profile", href: "#about" },
  { number: "02", label: "Capabilities", href: "#capabilities" },
  { number: "03", label: "Skills", href: "#skills" },
  { number: "04", label: "AI Visualisation", href: "#ai-lab" },
  { number: "05", label: "Projects", href: "#projects" },
  { number: "06", label: "Experience", href: "#experience" },
];

/* =========================================
   STARTUP LOADER
========================================= */

function StartupLoader() {
  return (
    <motion.div
      className="startup-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        filter: "blur(12px)",
        transition: { duration: 0.65, ease: "easeInOut" },
      }}
      aria-label="Loading VAIBHAV.OS portfolio"
      role="status"
    >
      <div className="startup-grid" />

      <div className="startup-content">
        <motion.div
          className="startup-orbit"
          animate={{ rotate: 360 }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="startup-orbit-dot" />
          <span className="startup-orbit-dot second" />
        </motion.div>

        <motion.div
          className="startup-core"
          animate={{
            scale: [1, 1.08, 1],
            boxShadow: [
              "0 0 25px rgba(139,92,246,0.2)",
              "0 0 55px rgba(139,92,246,0.55)",
              "0 0 25px rgba(139,92,246,0.2)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <BrainCircuit size={35} strokeWidth={1.5} />
        </motion.div>

        <motion.div
          className="startup-brand"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          VAIBHAV<span>.OS</span>
        </motion.div>

        <motion.p
          className="startup-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          SOFTWARE · INTELLIGENCE · INNOVATION
        </motion.p>

        <div className="startup-progress">
          <motion.div
            className="startup-progress-fill"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1.9,
              ease: [0.65, 0, 0.35, 1],
            }}
          />
        </div>

        <div className="startup-footer">
          <span>INITIALIZING PORTFOLIO</span>

          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            SYSTEM READY...
          </motion.span>
        </div>
      </div>

      <span className="startup-version">
        PORTFOLIO SYSTEM / 2026
      </span>
    </motion.div>
  );
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

function MobileMenu({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <motion.div
      id="mobile-navigation"
      className="mobile-menu"
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <div className="mobile-menu-heading">
        <span>NAVIGATION SYSTEM</span>

        <span className="mobile-menu-indicator">
          <span />
          ONLINE
        </span>
      </div>

      <div className="mobile-menu-links">
        {navigationLinks.map((link) => (
          <a
            key={link.number}
            href={link.href}
            onClick={onClose}
          >
            <span className="mobile-menu-number">
              {link.number}
            </span>

            <span className="mobile-menu-label">
              {link.label}
            </span>

            <span className="mobile-menu-arrow">↗</span>
          </a>
        ))}
      </div>

      <div className="mobile-menu-divider" />

      <div className="mobile-menu-contact-heading">
        CONNECT WITH ME
      </div>

      <div className="mobile-menu-contact">
        <a
          href="mailto:vaibhavgarad95@gmail.com"
          aria-label="Email"
          onClick={onClose}
        >
          <Mail size={19} />
        </a>

        <a
          href="tel:+919209062859"
          aria-label="Phone"
          onClick={onClose}
        >
          <Phone size={19} />
        </a>

        <a
          href="https://www.linkedin.com/in/vaibhav-garad-24b211374"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          in
        </a>

        <a
          href="https://github.com/vaibhavgarad95-creator"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          GH
        </a>
      </div>

      <p className="mobile-menu-footer">
        VAIBHAV.OS · SOFTWARE · INTELLIGENCE
      </p>
    </motion.div>
  );
}

/* =========================================
   MAIN APP
========================================= */

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  /* Startup timer */

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2100);

    return () => window.clearTimeout(loaderTimer);
  }, []);

  /* Close mobile menu with Escape */

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  /* Active section tracking */

  useEffect(() => {
    const sectionIds = [
      "about",
      "capabilities",
      "skills",
      "ai-lab",
      "projects",
      "experience",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <StartupLoader key="startup-loader" />}
      </AnimatePresence>

      <main className="portfolio">
        <ScrollProgress />
        <CursorGlow />

        {/* NAVIGATION */}

        <nav className="navbar">
          <a
            className="logo"
            href="#top"
            onClick={() => setMenuOpen(false)}
          >
            <span className="logo-icon">V.</span>
            VAIBHAV<span className="purple">.OS</span>
          </a>

          <div className="nav-links">
            {navigationLinks.map((link) => (
              <a
                key={link.number}
                href={link.href}
                className={
                  activeSection === link.href.slice(1)
                    ? "active"
                    : ""
                }
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="nav-contact-links">
            <a
              href="mailto:vaibhavgarad95@gmail.com"
              title="Email"
              aria-label="Send email"
            >
              <Mail size={18} />
            </a>

            <a
              href="tel:+919209062859"
              title="Phone"
              aria-label="Call"
            >
              <Phone size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/vaibhav-garad-24b211374"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn profile"
            >
              <span>in</span>
            </a>

            <a
              href="https://github.com/vaibhavgarad95-creator"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub profile"
            >
              <span>GH</span>
            </a>
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{
                  opacity: 0,
                  rotate: -45,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 45,
                  scale: 0.7,
                }}
                transition={{ duration: 0.15 }}
                className="mobile-menu-icon"
              >
                {menuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <MobileMenu
                key="mobile-menu"
                onClose={() => setMenuOpen(false)}
              />
            )}
          </AnimatePresence>
        </nav>

        <div id="top" />

        {/* 01 — PROFILE */}

        <Reveal>
          <About />
        </Reveal>

        {/* 02 — CAPABILITIES */}

        <Reveal>
          <section
            className="capabilities-section"
            id="capabilities"
          >
            <div className="dashboard-heading">
              <span className="section-eyebrow">
                02 / TECHNICAL INTELLIGENCE
              </span>

              <h2>
                Engineering{" "}
                <span className="gradient-text">
                  Capabilities.
                </span>
              </h2>

              <p>
                A multidisciplinary foundation across software engineering,
                intelligent systems and modern application development.
              </p>
            </div>

            <div className="capability-grid">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    className="capability-card"
                    key={item.name}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <div className="capability-icon">
                      <Icon size={23} />
                    </div>

                    <h3>{item.name}</h3>
                    <p>{item.tools}</p>
                  </motion.article>
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* 03 — SKILLS */}

        <Reveal>
          <section className="skills-section" id="skills">
            <div className="dashboard-heading">
              <span className="section-eyebrow">
                03 / TECHNICAL SKILLSET
              </span>

              <h2>
                My Technical{" "}
                <span className="gradient-text">Arsenal.</span>
              </h2>

              <p>
                Technologies and tools I use to build modern applications,
                solve problems and explore emerging technologies.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;

                return (
                  <motion.article
                    className="skill-card"
                    key={group.category}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.09,
                    }}
                    whileHover={{ y: -7 }}
                  >
                    <div className="skill-card-top">
                      <div className="skill-category-icon">
                        <Icon size={23} />
                      </div>

                      <span className="skill-index">
                        {group.number}
                      </span>
                    </div>

                    <h3>{group.category}</h3>

                    <p className="skill-card-description">
                      {group.description}
                    </p>

                    <div className="skill-tags">
                      {group.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          initial={{
                            opacity: 0,
                            scale: 0.85,
                          }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            delay: index * 0.08 + skillIndex * 0.04,
                          }}
                          whileHover={{ scale: 1.06 }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* 04 — AI VISUALISATION */}

        <Reveal>
          <section className="ai-lab-section" id="ai-lab">
            <div className="ai-lab-copy">
              <span className="section-eyebrow">
                04 / COMPUTATIONAL SYSTEMS
              </span>

              <h2>
                Intelligence in{" "}
                <span className="gradient-text">Motion.</span>
              </h2>

              <p>
                Exploring the intersection of software engineering,
                computational thinking and artificial intelligence.
              </p>

              <span className="ai-lab-status">
                <span className="status-dot" />
                INTERACTIVE 3D VISUALIZATION
              </span>
            </div>

            <div className="core-container">
              <AICore />
            </div>
          </section>
        </Reveal>

        {/* 05 — PROJECTS */}

        <Reveal>
          <Projects />
        </Reveal>

        {/* 06 — EXPERIENCE */}

        <Reveal>
          <section
            className="experience-section"
            id="experience"
          >
            <div className="dashboard-heading">
              <span className="section-eyebrow">
                06 / PROFESSIONAL DEVELOPMENT
              </span>

              <h2>
                Experience &{" "}
                <span className="gradient-text">Education.</span>
              </h2>

              <p>
                Academic foundations complemented by practical development
                experience and continuous technical learning.
              </p>
            </div>

            <div className="experience-grid">
              <article className="experience-card">
                <div className="experience-icon">
                  <BriefcaseBusiness size={22} />
                </div>

                <span className="experience-date">
                  NOV 2026 — PRESENT
                </span>

                <h3>Python with AI Intern</h3>
                <h4>EWB Edu Tech Private Limited</h4>

                <p>
                  Developing practical exposure to Python programming
                  and AI-oriented technologies through a virtual internship.
                </p>
              </article>

              <article className="experience-card">
                <div className="experience-icon">
                  <Code2 size={22} />
                </div>

                <span className="experience-date">
                  OCT 2026 — DEC 2026
                </span>

                <h3>Python Full Stack Intern</h3>
                <h4>AICTE — EduSkills</h4>

                <p>
                  Building foundational full-stack development experience
                  through a structured virtual internship.
                </p>
              </article>

              <article className="experience-card education-card">
                <div className="experience-icon">
                  <GraduationCap size={22} />
                </div>

                <span className="experience-date">
                  THIRD YEAR
                </span>

                <h3>B.Tech — Computer Science</h3>
                <h4>PES Modern College of Engineering, Pune</h4>

                <p>
                  CGPA: 8.9. Building a strong foundation in programming,
                  software development and computer science.
                </p>
              </article>
            </div>
          </section>
        </Reveal>

        {/* FOOTER */}

        <Reveal>
          <footer className="portfolio-footer">
            <span>VAIBHAV.OS © 2026</span>

            <span>
              SOFTWARE ENGINEERING · AI · COMPUTATIONAL THINKING
            </span>

            <a href="#top">BACK TO TOP ↑</a>
          </footer>
        </Reveal>
      </main>
    </>
  );
}

export default App;
