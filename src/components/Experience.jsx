
import {
  GraduationCap,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight
} from "lucide-react";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { education, experience } from "../data";

function Timeline({ items, type }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <motion.article
          className="timeline-item"
          key={item.title + item.date}
          initial={{ opacity: 0, x: type === "experience" ? -25 : 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: i * 0.12 }}
        >
          <span className="timeline-dot" />

          <div className="timeline-date">
            <CalendarDays size={14} />
            {item.date}
          </div>

          <div className="timeline-card">
            <div className="timeline-card-top">
              <span className="timeline-index">
                {String(i + 1).padStart(2, "0")}
              </span>

              <ArrowUpRight size={18} className="timeline-arrow" />
            </div>

            <h3>{item.title}</h3>

            <h4>
              <MapPin size={14} />
              {item.place}
            </h4>

            <p>{item.text}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">

        <SectionHeading
          eyebrow="THE JOURNEY SO FAR"
          title={
            <>
              Learning, building
              <br />
              <span className="text-accent">and growing.</span>
            </>
          }
          text="A snapshot of my academic foundation and professional journey in web design."
        />

        <div className="journey-grid">

          {/* Professional Experience */}
          <motion.div
            className="journey-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="journey-title">
              <span>
                <BriefcaseBusiness size={23} />
              </span>

              <div>
                <small>CAREER PATH</small>
                <h3>Experience</h3>
              </div>
            </div>

            <Timeline items={experience} type="experience" />
          </motion.div>

          {/* Education */}
          <motion.div
            className="journey-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="journey-title">
              <span>
                <GraduationCap size={25} />
              </span>

              <div>
                <small>ACADEMIC BACKGROUND</small>
                <h3>Education</h3>
              </div>
            </div>

            <Timeline items={education} type="education" />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
