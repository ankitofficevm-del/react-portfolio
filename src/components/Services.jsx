
import {
  ArrowUpRight,
  Monitor,
  PanelsTopLeft,
  Figma,
  Smartphone,
  Sparkles
} from "lucide-react";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { services } from "../data";

const serviceIcons = [
  Monitor,
  PanelsTopLeft,
  Figma,
  Smartphone
];

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">

        <SectionHeading
          eyebrow="WHAT I CAN DO"
          title={
            <>
              Good design meets
              <br />
              <span className="text-accent">thoughtful execution.</span>
            </>
          }
          text="From the first layout to the final responsive details, I can help shape your next web experience."
        />

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] || Monitor;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12
                }}
                whileHover={{ y: -9 }}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="service-icon">
                  <Icon size={28} strokeWidth={1.7} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.text}</p>

                <div className="tag-list">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="service-card-bottom">
                  <span>
                    <Sparkles size={14} />
                    MY EXPERTISE
                  </span>

                  <span className="service-bottom-line" />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>Let's create something meaningful together.</h3>
          </div>

          <a href="#contact">
            Start a Project
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
