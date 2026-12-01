
import {
  ArrowUpRight,
  ArrowUp,
  Linkedin,
  Instagram,
  Github,
  Mail
} from "lucide-react";

import { motion } from "framer-motion";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="container">

        {/* FOOTER CTA */}
        <motion.div
          className="footer-cta"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-cta-content">
            <span className="footer-eyebrow">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's build something
              <span> great together.</span>
            </h2>

            <p>
              Have an idea or opportunity? Let's connect and create
              something meaningful.
            </p>
          </div>

          <a href="#contact" className="footer-cta-button">
            Let's Talk
            <ArrowUpRight size={19} />
          </a>
        </motion.div>

        {/* MAIN FOOTER */}
        <div className="footer-main">

          <div className="footer-brand-area">

            <a className="brand footer-brand" href="#home">
              <span className="brand-mark">
                A<span>.</span>
              </span>

              <span className="brand-name">
                ANKIT CHAUHAN
                <small>WEB DESIGNER</small>
              </span>
            </a>

            <p className="footer-description">
              Designing and developing modern digital experiences
              with creativity, clean code and attention to detail.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href="mailto:ankitofficevm@gmail.com"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="footer-nav-area">
            <h4>QUICK LINKS</h4>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact-area">
            <h4>GET IN TOUCH</h4>

            <p>Have a project or collaboration in mind?</p>

            <a
              className="footer-email"
              href="mailto:ankitofficevm@gmail.com"
            >
              ankitofficevm@gmail.com
              <ArrowUpRight size={16} />
            </a>

            <span className="footer-location">
              Rishikesh, India
            </span>

            <a className="back-top" href="#home">
              BACK TO TOP
              <span>
                <ArrowUp size={16} />
              </span>
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">

          <span>
            © {currentYear} Ankit Chauhan. All rights reserved.
          </span>

          <span className="footer-made">
            DESIGNED & BUILT WITH <span>♥</span>
          </span>

          <a href="#home">
            BACK TO HOME
            <ArrowUpRight size={14} />
          </a>

        </div>

      </div>
    </footer>
  );
}
