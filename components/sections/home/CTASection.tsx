"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import styles from "./CTASection.module.css";

export default function CTASection() {
  return (
    <section className={styles.cta}>
      <div className="concrete-overlay" />
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.04 }} />

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.span 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            LET&apos;S BUILD YOUR LEGACY
          </motion.span>
          
          <motion.h2 
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Ready to Plan Your Next <br />
            Premium Construction Project?
          </motion.h2>
          
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Contact Chennai&apos;s most reliable, transparent, and engineering-focused builders today. We offer clear detailed cost sheets, design advisory, and site assessment.
          </motion.p>

          <motion.div 
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <MagneticButton>
              <Link href="/contact" className={styles.primaryBtn}>
                <span>Get a Cost Estimate</span>
                <ArrowRight size={18} />
              </Link>
            </MagneticButton>
            
            <a 
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`} 
              className={styles.secondaryBtn}
              data-hover="magnetic"
            >
              <Phone size={16} />
              <span>Call: {CONTACT_INFO.phone}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
