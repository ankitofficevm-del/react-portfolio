
import {
  Code2,
  Layers3,
  PanelsTopLeft,
  Braces,
  Figma,
  MonitorSmartphone,
  Palette,
  Blocks,
  Sparkles
} from "lucide-react";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "../data";

const iconMap = {
  code: Code2,
  layers: Layers3,
  wordpress: PanelsTopLeft,
  blocks: Blocks,
  braces: Braces,
  figma: Figma,
  monitor: MonitorSmartphone,
  palette: Palette
};

const skillLevels = [92, 88, 90, 86, 65, 84, 92, 78];

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.09,
      ease: "easeOut"
    }
  })
};

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">

        <SectionHeading
          eyebrow="TOOLS & TECHNOLOGY"
          title={
            <>
              The toolkit behind
              <br />
              <span className="text-accent">the work.</span>
            </>
          }
          text="A practical mix of front-end technologies, CMS platforms and design-to-development skills."
        />

        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || Code2;

            return (
              <motion.div
                className="skill-card"
                key={skill.name}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -8, scale: 1.015 }}
              >
                <div className="skill-card-top">
                  <span className="skill-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="skill-card-arrow">
                    <Sparkles size={15} />
                  </span>
                </div>

                <div className="skill-icon">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3>{skill.name}</h3>
                <p>{skill.level}</p>

                <div className="skill-progress-info">
                  <span>Proficiency</span>
                  <span>{skillLevels[i]}%</span>
                </div>

                <div className="skill-line">
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skillLevels[i]}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: 0.25 + i * 0.08,
                      ease: "easeOut"
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="tool-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="tool-strip-heading">
            <Sparkles size={17} />
            <span>ALSO FAMILIAR WITH</span>
          </div>

          <div className="tool-tags">
            {[
              "GSAP",
              "AOS",
              "jQuery",
              "Canva",
              "CSS Grid",
              "Flexbox",
              "Responsive UI"
            ].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
