"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./IntroSection.module.css";

export default function IntroSection() {
  return (
    <section className={styles.intro}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Text Content */}
          <div className={styles.textCol}>
            <SectionHeading
              subtitle="WHO WE ARE"
              title="Forging Chennai's Luxury Landmarks"
              description="Sri VVM Construction stands for engineering excellence, transparency, and timely project handovers. Based in Madipakkam, Chennai, we've built a reputation as the most reliable builders for custom independent homes, residential complexes, and modern commercial offices."
            />
            
            <div className={styles.strengths}>
              <motion.div 
                className={styles.strengthItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className={styles.number}>01</div>
                <div className={styles.details}>
                  <h4 className={styles.strengthTitle}>Engineering Integrity</h4>
                  <p className={styles.strengthDesc}>We use top-grade concrete mixtures, heavy-duty reinforcing steel, and strict soil analysis validation.</p>
                </div>
              </motion.div>

              <motion.div 
                className={styles.strengthItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <div className={styles.number}>02</div>
                <div className={styles.details}>
                  <h4 className={styles.strengthTitle}>Absolute Transparency</h4>
                  <p className={styles.strengthDesc}>Fixed budgets, weekly site progress logs, and itemized material schedules with no hidden costs.</p>
                </div>
              </motion.div>

              <motion.div 
                className={styles.strengthItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className={styles.number}>03</div>
                <div className={styles.details}>
                  <h4 className={styles.strengthTitle}>Timely Delivery</h4>
                  <p className={styles.strengthDesc}>Our rigorous schedule tracking guarantees that we hand over keys on or ahead of the contract date.</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Visual Showcase (Parallax Image Frame) */}
          <div className={styles.visualCol}>
            <motion.div 
              className={styles.imageFrame}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8 }}
            >
              {/* Overlay with subtle grid */}
              <div className={styles.gridOverlay} />
              
              {/* Image from Unsplash representing premium execution */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
                alt="Sri VVM Construction site execution" 
                className={styles.image}
              />
              
              <div className={styles.captionCard}>
                <p className={styles.captionValue}>100%</p>
                <p className={styles.captionText}>Success Rate in Approvals & Delivery</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
