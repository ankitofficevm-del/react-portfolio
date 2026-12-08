
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Send,
  MapPin,
  MessageCircle
} from "lucide-react";

import SectionHeading from "./SectionHeading";

const contactMethods = [
  {
    icon: Mail,
    label: "EMAIL ME",
    value: "ankitofficevm@gmail.com",
    href: "mailto:ankitofficevm@gmail.com"
  },
  {
    icon: Phone,
    label: "CALL ME",
    value: "+91 70176 96376",
    href: "tel:+917017696376"
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "Rishikesh, India"
  }
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    topic: "",
    message: ""
  });

  const [isSending, setIsSending] = useState(false);

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();

    setIsSending(true);

    const text = `Hi Ankit,

I'm ${form.name}.

Project / Topic: ${form.topic}

Message:
${form.message}`;

    const whatsappURL = `https://wa.me/917017696376?text=${encodeURIComponent(text)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    setIsSending(false);
  };

  return (
    <section className="section contact-section dark-section" id="contact">
      <div className="container contact-container">

        <SectionHeading
          dark
          eyebrow="HAVE A PROJECT IN MIND?"
          title={
            <>
              Let's create something
              <br />
              <span className="gradient-text">remarkable together.</span>
            </>
          }
          text="Have an idea, a role or a project you'd like to discuss? Let's connect and turn your vision into a great digital experience."
        />

        <div className="contact-grid">

          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            className="contact-details"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="contact-availability">
              <span className="status-dot"></span>
              OPEN TO NEW OPPORTUNITIES
            </div>

            <h3 className="contact-side-title">
              Let's talk about
              <span> your next big idea.</span>
            </h3>

            <p className="contact-side-text">
              Whether you need a modern website, WordPress development
              or a creative web designer for your team, I'm just a message away.
            </p>

            <div className="contact-methods">
              {contactMethods.map((item, index) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <span className="contact-method-icon">
                      <Icon size={21} />
                    </span>

                    <div className="contact-method-content">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </div>

                    {item.href && (
                      <ArrowUpRight className="contact-method-arrow" size={19} />
                    )}
                  </>
                );

                return item.href ? (
                  <a
                    key={index}
                    className="contact-method"
                    href={item.href}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index} className="contact-method">
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="contact-social-area">
              <span className="social-label">FOLLOW MY JOURNEY</span>

              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/ankit-chauhan-332aa6286"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                  <span>Instagram</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

          </motion.div>

          {/* RIGHT CONTACT FORM */}
          <motion.form
            className="contact-form"
            onSubmit={sendWhatsApp}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="form-heading">
              <span className="form-step">01 / SAY HELLO</span>

              <h3>
                Tell me about
                <br />
                your project.
              </h3>

              <p>
                Fill in the details below. I'll get back to you soon.
              </p>
            </div>

            <label>
              YOUR NAME

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={update}
                placeholder="e.g. Rahul Sharma"
                required
              />
            </label>

            <label>
              PROJECT / TOPIC

              <input
                type="text"
                name="topic"
                value={form.topic}
                onChange={update}
                placeholder="Website design, WordPress..."
                required
              />
            </label>

            <label>
              YOUR MESSAGE

              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Tell me a little about what you have in mind..."
                rows={4}
                required
              />
            </label>

            <button
              className="button button-primary form-submit"
              type="submit"
              disabled={isSending}
            >
              <span>Send via WhatsApp</span>
              <Send size={17} />
            </button>

            <div className="form-note">
              <MessageCircle size={15} />
              <span>Opens WhatsApp with your message ready to send.</span>
            </div>

          </motion.form>

        </div>

        <div className="contact-bottom-line">
          <span>HAVE A GREAT IDEA?</span>
          <span>LET'S BUILD IT TOGETHER.</span>
        </div>

      </div>
    </section>
  );
}
