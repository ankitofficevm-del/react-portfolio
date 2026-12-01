
import { ArrowDown, ArrowUpRight, Sparkles, Code2, Palette } from "lucide-react";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function Hero() {
  return (
    <section className="hero-section dark-section" id="home">
      <div className="hero-grid container">

        <motion.div
          className="hero-copy"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={item} className="hero-availability">
            <span className="status-dot" />
            AVAILABLE FOR NEW OPPORTUNITIES
          </motion.div>

          <motion.p variants={item} className="hero-kicker">
            Hello, I'm <span>Ankit Chauhan</span>
            <Sparkles size={19} />
          </motion.p>

          <motion.h1 variants={item}>
            I design & build
            <br />
            <span className="gradient-text">digital experiences</span>
            <br />
            that make an impact<span className="accent-dot">.</span>
          </motion.h1>

          <motion.p variants={item} className="hero-description">
            I'm a Web Designer with 3+ years of experience creating
            modern, responsive and user-friendly websites using
            WordPress, HTML, CSS and modern front-end technologies.
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore My Work
              <ArrowUpRight size={19} />
            </a>

            <a className="button button-ghost" href="#contact">
              Let's Talk
            </a>
          </motion.div>

          <motion.div variants={item} className="hero-meta">
            <div>
              <strong>3<span>+</span></strong>
              <span>Years Experience</span>
            </div>

            <div>
              <strong>100<span>+</span></strong>
              <span>Projects Worked On</span>
            </div>

            <div>
              <strong>UI/UX</strong>
              <span>Design Focused</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <motion.div
            className="hero-glow"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.5, 0.9, 0.5]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <motion.div
            className="orbit orbit-one"
            animate={{ rotate: 335 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear"
            }}
          />

          <motion.div
            className="orbit orbit-two"
            animate={{ rotate: -308 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear"
            }}
          />

          <motion.div
            className="hero-card-main"
            animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="card-topline">
              <span>CREATIVE / DIGITAL</span>
              <span>INDIA · 2026</span>
            </div>

            <div className="monogram">
              A<span>.</span>
            </div>

            <div className="hero-card-bottom">
              <span>
                ANKIT
                <br />
                CHAUHAN
              </span>

              <span className="card-role">
                WEB DESIGNER
                <br />
                & DEVELOPER
              </span>
            </div>
          </motion.div>

          <motion.div
            className="floating-chip chip-code"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Code2 size={19} />
            Clean Code
          </motion.div>

          <motion.div
            className="floating-chip chip-ui"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Palette size={19} />
            Creative UI
          </motion.div>

          <div className="vertical-note">
            DESIGN · BUILD · REFINE
          </div>
        </motion.div>
      </div>

      <motion.a
        className="scroll-cue"
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown size={17} />
        SCROLL TO EXPLORE
      </motion.a>

      <div className="hero-bottom-line" />
    </section>
  );
}
