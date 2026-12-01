
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const interval = 20;
    const increment = (100 / duration) * interval;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      <div className="preloader-content">

        <motion.div
          className="preloader-logo"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <span>A</span>
          <span className="logo-dot">.</span>
        </motion.div>

        <motion.div
          className="preloader-name"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          ANKIT CHAUHAN
        </motion.div>

        <p className="preloader-subtitle">
          WEB DESIGNER & DEVELOPER
        </p>

        <div className="preloader-progress">
          <motion.div
            className="preloader-progress-fill"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <div className="preloader-bottom">
          <span>CRAFTING DIGITAL EXPERIENCES</span>
          <span>{Math.round(progress)}%</span>
        </div>

      </div>
    </motion.div>
  );
}
