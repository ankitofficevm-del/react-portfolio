
import {
  ArrowUpRight,
  Download,
  MapPin,
  Languages,
  BriefcaseBusiness,
  Sparkles,
  Code2
} from "lucide-react";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const facts = [
  {
    icon: MapPin,
    label: "BASED IN",
    value: "Rishikesh, India"
  },
  {
    icon: Languages,
    label: "LANGUAGES",
    value: "Hindi & English"
  },
  {
    icon: BriefcaseBusiness,
    label: "AVAILABILITY",
    value: "Open to opportunities"
  }
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">

        <SectionHeading
          eyebrow="A LITTLE INTRODUCTION"
          title={
            <>
              Design-aware. Detail-driven.
              <br />
              <span className="text-accent">Always curious.</span>
            </>
          }
          text="I enjoy bringing ideas to life through clean layouts, thoughtful interactions and practical development."
        />

        <div className="about-grid">

          {/* Profile Visual */}
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-photo-placeholder">

              <div className="about-image-glow" />

              <img
                src="./projects/ankit-profile.jpg"
                alt="Ankit Chauhan - Web Designer"
                className="about-profile-image"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="about-image-overlay">
                <span className="photo-initial">
                  A<span>.</span>
                </span>

                <span className="photo-caption">
                  CREATIVE MIND
                  <br />
                  PIXEL PERFECT EXECUTION
                </span>
              </div>

              <div className="about-image-tag">
                <Sparkles size={15} />
                Creative Developer
              </div>

            </div>

            <motion.div
              className="about-sticker"
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span>3+</span>
              <small>
                YEARS
                <br />
                EXPERIENCE
              </small>
            </motion.div>

            <div className="about-code-tag">
              <Code2 size={16} />
              <span>Design meets development</span>
            </div>

          </motion.div>

          {/* About Content */}
          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mini-label">WHO I AM</span>

            <h3>
              Hi, I'm Ankit — a web designer who loves turning ideas into
              engaging digital experiences.
            </h3>

            <p>
              With over 3 years of hands-on experience, I work across
              responsive front-end design and WordPress development. From
              translating Figma or PSD designs into web pages to building
              flexible WordPress layouts, I care about the details that
              make a website feel polished and easy to use.
            </p>

            <p>
              My approach combines visual thinking with practical
              implementation: clear structure, consistent spacing,
              responsive behaviour and maintainable code.
            </p>

            <div className="about-facts">
              {facts.map((fact, index) => {
                const Icon = fact.icon;

                return (
                  <motion.div
                    key={fact.label}
                    className="about-fact"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                  >
                    <div className="fact-icon">
                      <Icon size={19} />
                    </div>

                    <span>
                      <small>{fact.label}</small>
                      {fact.value}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="about-actions">
              <a
                className="text-link"
                href="mailto:ankitofficevm@gmail.com"
              >
                Let's discuss a project
                <ArrowUpRight size={18} />
              </a>

              <a
                className="resume-link"
                href="/resume.pdf"
                download
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
