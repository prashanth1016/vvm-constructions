"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./LoadingScreen.module.css";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Disable scrolling when loading
    document.documentElement.classList.add("lenis-stopped");

    const timer = setTimeout(() => {
      setLoading(false);
      document.documentElement.classList.remove("lenis-stopped");
    }, 2200);

    return () => {
      clearTimeout(timer);
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Subtle architectural grid pattern */}
          <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.15 }} />
          
          <div className={styles.centerContent}>
            <div className={styles.logoWrapper}>
              <motion.div
                className={styles.logoText}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className={styles.gold}>VVM</span>
                <span className={styles.white}>CONSTRUCTION</span>
              </motion.div>
            </div>
            
            <div className={styles.loaderLineContainer}>
              <motion.div
                className={styles.loaderLine}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              />
            </div>
            
            <motion.p
              className={styles.tagline}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              CRAFTING BESPOKE ARCHITECTURE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
