"use client";

import { motion } from "framer-motion";
import styles from "./VisionSection.module.css";

export default function VisionSection() {
  return (
    <section className={styles.vision}>
      {/* Background parallax image container */}
      <div className={styles.bgWrapper}>
        <div className="concrete-overlay" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=80" 
          alt="Premium architectural design lines" 
          className={styles.bgImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.p 
            className={styles.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
          >
            OUR BRAND VISION
          </motion.p>
          
          <motion.h2 
            className={styles.statement}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            &ldquo;Building is not just laying concrete. It is the art of sculpting spaces where life thrives, legacies are formed, and engineering stands the test of time.&rdquo;
          </motion.h2>
          
          <motion.div 
            className={styles.separator}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
          />
          
          <motion.p 
            className={styles.author}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.7 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            THE VVM COMMITMENT TO CHENNAI
          </motion.p>
        </div>
      </div>
    </section>
  );
}
