
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Lightbulb,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import "./About.css";

const strengths = [
  {
    number: "01",
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive web applications with modern frontend technologies, backend systems, APIs, and databases.",
    tags: ["React", "TypeScript", "Node.js"],
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI & Emerging Technology",
    description:
      "Exploring practical AI applications and integrating intelligent tools into useful software experiences.",
    tags: ["AI Tools", "Python", "Prompt Engineering"],
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Strengthening programming fundamentals through data structures, algorithms, and hands-on project development.",
    tags: ["C++", "DSA", "Analytical Thinking"],
  },
];

const stats = [
  { value: "8.9", label: "CGPA", detail: "Academic performance" },
  { value: "03", label: "YEAR", detail: "Computer Science" },
  { value: "02", label: "INTERNSHIPS", detail: "Technical experience" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-background-orb about-orb-one" />
      <div className="about-background-orb about-orb-two" />

      <div className="about-container">
        <motion.div
          className="about-main-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          <div className="about-content">
            <motion.div className="about-eyebrow" variants={itemVariants}>
              <span className="about-eyebrow-line" />
              <span>01 / PROFILE & BACKGROUND</span>
              <span className="about-eyebrow-status">
                <span />
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="about-pre-heading">Hello, I'm</p>

              <h1 className="about-heading">
                Vaibhav
                <span> Arun Garad.</span>
              </h1>
            </motion.div>

            <motion.h2 className="about-role" variants={itemVariants}>
              Computer Science Student
              <span className="about-role-divider">/</span>
              Software Developer
            </motion.h2>

            <motion.p className="about-description" variants={itemVariants}>
              I’m a third-year Computer Science student at PES Modern College
              of Engineering, Pune, passionate about building meaningful
              software and solving real-world problems through technology.
            </motion.p>

            <motion.p
              className="about-description about-description-secondary"
              variants={itemVariants}
            >
              My interests include full-stack development, frontend
              engineering, backend systems, and emerging AI technologies.
              I enjoy turning ideas into practical applications while
              continuously improving my programming and problem-solving
              skills.
            </motion.p>

            <motion.div className="about-education-line" variants={itemVariants}>
              <GraduationCap size={19} />
              <span>
                B.Tech Computer Science
                <span className="about-education-separator">·</span>
                PES Modern College of Engineering, Pune
              </span>
            </motion.div>

            <motion.div className="about-actions" variants={itemVariants}>
              <a href="#projects" className="about-primary-link">
                Explore my projects
                <ArrowUpRight size={18} />
              </a>

              <a href="#experience" className="about-secondary-link">
                My journey
                <ArrowDownRight size={17} />
              </a>
            </motion.div>

            <motion.div className="about-stats" variants={itemVariants}>
              {stats.map((stat) => (
                <div className="about-stat" key={stat.label}>
                  <div className="about-stat-top">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                  <p>{stat.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="about-profile-visual"
            variants={itemVariants}
          >
            <div className="about-profile-glow" />

            <div className="about-profile-topline">
              <span>DEVELOPER PROFILE</span>
              <span className="about-profile-live">
                <span />
                ONLINE
              </span>
            </div>

            <div className="about-photo-stage">
              <div className="about-photo-orbit about-photo-orbit-one" />
              <div className="about-photo-orbit about-photo-orbit-two" />

              <div className="about-photo-wrap">
                <img
                  className="about-photo"
                  src="/vaibhav-profile.jpg"
                  alt="Vaibhav Arun Garad"
                  loading="eager"
                />
              </div>

              <div className="about-photo-corner about-corner-top" />
              <div className="about-photo-corner about-corner-bottom" />

              <div className="about-floating-tag about-tag-top">
                <Code2 size={15} />
                <span>BUILDING WITH CODE</span>
              </div>

              <div className="about-floating-tag about-tag-bottom">
                <Sparkles size={15} />
                <span>ALWAYS LEARNING</span>
              </div>
            </div>

            <div className="about-profile-bottom">
              <div>
                <span className="about-profile-caption">FOCUS AREA</span>
                <strong>Software Engineering</strong>
              </div>

              <div className="about-profile-index">VG / 2026</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="about-strengths"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          <motion.div className="about-strengths-heading" variants={itemVariants}>
            <div>
              <span className="about-section-kicker">WHAT I BRING</span>
              <h2>
                Turning ideas into
                <span> real solutions.</span>
              </h2>
            </div>

            <p>
              A combination of technical knowledge, curiosity, and a
              practical approach to building software.
            </p>
          </motion.div>

          <div className="about-strength-grid">
            {strengths.map((strength) => {
              const Icon = strength.icon;

              return (
                <motion.article
                  className="about-strength-card"
                  key={strength.number}
                  variants={itemVariants}
                  whileHover={{ y: -7 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="about-card-top">
                    <div className="about-strength-icon">
                      <Icon size={23} />
                    </div>
                    <span>{strength.number}</span>
                  </div>

                  <h3>{strength.title}</h3>
                  <p>{strength.description}</p>

                  <div className="about-strength-tags">
                    {strength.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="about-card-bottom-line" />
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
