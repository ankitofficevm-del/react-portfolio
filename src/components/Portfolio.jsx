
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  Monitor,
  Sparkles
} from "lucide-react";

import SectionHeading from "./SectionHeading";
import { projects } from "../data";

const filters = ["All Projects", "Web Designing", "WordPress"];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.2 }
  }
};

function ProjectCard({ project, index }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      className="project-card"
      variants={cardVariants}
      layout
      whileHover={{ y: -8 }}
    >
      <a
        className={`project-art tone-${project.tone || "blue"}`}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.name} website`}
      >
        {project.image && !imageError ? (
          <div className="project-image-wrap">
            <motion.img
              src={project.image}
              alt={`${project.name} website screenshot`}
              className="project-image"
              loading="lazy"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              onError={() => setImageError(true)}
            />
          </div>
        ) : (
          <div className="project-fallback">
            <span className="fallback-label">WEBSITE PROJECT</span>
            <strong>{project.initials}</strong>
            <span>{project.name}</span>
          </div>
        )}

        <span className="project-index">
          PROJECT / {String(index + 1).padStart(2, "0")}
        </span>

        <span className="project-open">
          <ExternalLink size={18} />
        </span>

        <span className="project-image-overlay">
          <span>Explore Website</span>
          <ArrowUpRight size={19} />
        </span>
      </a>

      <div className="project-info">
        <div className="project-details">
          <span className="project-type">
            {project.category}
          </span>

          <h3>{project.name}</h3>

          <p>{project.description}</p>

          <span className="project-tech">
            {project.type}
          </span>
        </div>

        <a
          className="project-visit"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} website`}
        >
          <ArrowUpRight size={21} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("All Projects");

  const visibleProjects = useMemo(() => {
    if (active === "All Projects") return projects;

    return projects.filter(
      (project) => project.category === active
    );
  }, [active]);

  return (
    <section className="section portfolio-section" id="work">
      <div className="container">

        <SectionHeading
          eyebrow="MY RECENT WORK"
          title={
            <>
              Selected projects.
              <br />
              <span className="text-accent">
                Real work. Real results.
              </span>
            </>
          }
          text="A collection of websites I've designed and developed, combining creative layouts, responsive interfaces and modern web technologies."
        />

        <div className="portfolio-toolbar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={active === filter ? "active" : ""}
                onClick={() => setActive(filter)}
                aria-pressed={active === filter}
              >
                {filter}
              </button>
            ))}
          </div>

          <span className="project-count">
            <Sparkles size={14} />
            {String(visibleProjects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="projects-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {visibleProjects.length === 0 && (
          <div className="portfolio-empty">
            <Monitor size={35} />
            <h3>No projects found</h3>
            <p>Try selecting another category.</p>
          </div>
        )}

        <div className="portfolio-bottom">
          <div>
            <Globe size={20} />
            <span>Explore my work</span>
          </div>

          <p>
            Select any project to visit its live website.
          </p>

          <a href="#contact">
            Have a project?
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
