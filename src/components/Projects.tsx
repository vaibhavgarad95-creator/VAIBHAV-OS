
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Leaf,
  Sparkles,
  Users,
} from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    name: "CareerForge AI",
    category: "AI-POWERED CAREER PLATFORM",
    description:
      "An AI-powered career development platform designed to help students prepare for professional opportunities through resume analysis, career tools and intelligent job-readiness features.",
    status: "IN DEVELOPMENT",
    icon: Sparkles,
    color: "violet",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    live: "",
    github: "",
    note: "Currently building",
  },
  {
    number: "02",
    name: "GreenBnB",
    category: "SUSTAINABLE TRAVEL PLATFORM",
    description:
      "A sustainable accommodation discovery platform designed to make responsible travel easier. Developed with modern web technologies and database-backed functionality.",
    status: "LIVE PROJECT",
    icon: Leaf,
    color: "green",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Database APIs",
    ],
    live: "https://greenbnb-integrated.vercel.app/",
    github:
      "https://github.com/vaibhavgarad95-creator/greenbnb",
    note: "Explore the live experience",
  },
  {
    number: "03",
    name: "GrowTogether",
    category: "PRODUCTIVITY & PERSONAL GROWTH",
    description:
      "A shared productivity platform that helps friends stay consistent with technical learning, career preparation, health goals and daily progress through a collaborative digital workspace.",
    status: "LIVE PROJECT",
    icon: Users,
    color: "blue",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Authentication",
    ],
    live: "https://grow-together-iota-seven.vercel.app/",
    github:
      "https://github.com/vaibhavgarad95-creator/GrowTogether",
    note: "Explore the live experience",
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const project = projects[active];
  const Icon = project.icon;

  const next = () => {
    setActive((current) => (current + 1) % projects.length);
  };

  const previous = () => {
    setActive(
      (current) =>
        (current - 1 + projects.length) % projects.length
    );
  };

  // Automatically rotate projects every five seconds.
  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % projects.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="projects-section" id="projects">
      {/* Section heading */}
      <div className="projects-heading">
        <div className="projects-heading-copy">
          <span className="section-eyebrow">
            05 / SELECTED WORK
          </span>

          <h2>
            Project <span className="gradient-text">Archive.</span>
          </h2>

          <p>
            A collection of ideas transformed into digital
            experiences through software engineering,
            creativity and problem-solving.
          </p>
        </div>

        <div className="project-counter" aria-live="polite">
          <span>{String(active + 1).padStart(2, "0")}</span>
          <i>/</i>
          {String(projects.length).padStart(2, "0")}
        </div>
      </div>

      {/* Interactive project book */}
      <div
        className="project-book"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          const nextTarget = event.relatedTarget;

          if (
            !(nextTarget instanceof Node) ||
            !event.currentTarget.contains(nextTarget)
          ) {
            setPaused(false);
          }
        }}
      >
        <AnimatePresence mode="wait">
          <motion.article
            key={project.number}
            className={`project-page ${project.color}`}
            initial={{
              opacity: 0,
              rotateY: 70,
              x: 65,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              rotateY: 0,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              rotateY: -70,
              x: -65,
              scale: 0.96,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Page header */}
            <div className="project-page-top">
              <span>VAIBHAV.OS / PROJECT ARCHIVE</span>
              <span>
                PROJECT {project.number} — 0{projects.length}
              </span>
            </div>

            {/* Main project content */}
            <div className="project-content">
              <div className="project-main">
                <div className="project-icon">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-status">
                  <span className="status-dot" />
                  {project.status}
                </div>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-button primary"
                    >
                      Live Demo
                      <ArrowUpRight size={17} />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-button secondary"
                    >
                      <Code2 size={17} />
                      Source Code
                    </a>
                  )}

                  {!project.live && (
                    <span className="project-coming-soon">
                      <Sparkles size={16} />
                      {project.note}
                    </span>
                  )}
                </div>
              </div>

              {/* Project visual */}
              <div className="project-visual" aria-hidden="true">
                <div className="visual-grid" />

                <div className="visual-orbit orbit-one" />
                <div className="visual-orbit orbit-two" />
                <div className="visual-orbit orbit-three" />

                <div className="visual-core">
                  <Icon size={65} strokeWidth={1.2} />
                </div>

                <span className="visual-label">
                  DIGITAL EXPERIENCE
                </span>

                <span className="visual-index">
                  {project.number}
                </span>

                <span className="visual-coordinate coordinate-one">
                  V.OS / 2026
                </span>

                <span className="visual-coordinate coordinate-two">
                  SYSTEM ACTIVE
                </span>
              </div>
            </div>

            {/* Page footer */}
            <div className="project-page-bottom">
              <span>DESIGNED TO SOLVE REAL PROBLEMS</span>
              <span>ENGINEERING INTELLIGENCE</span>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Project navigation */}
      <div className="project-navigation">
        <button
          onClick={previous}
          aria-label="Previous project"
          type="button"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="project-progress">
          {projects.map((item, index) => (
            <button
              key={item.number}
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Go to ${item.name}`}
              aria-current={index === active ? "true" : undefined}
              type="button"
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next project"
          type="button"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <p className="project-hint">
        {paused
          ? "PRESENTATION PAUSED · INTERACT TO EXPLORE"
          : "AUTOMATIC PRESENTATION · 5 SECOND INTERVAL"}
      </p>
    </section>
  );
}
