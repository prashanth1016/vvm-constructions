"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { servicesData, iconMap } from "@/lib/data/services";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./ServicesPage.module.css";

export default function ServicesPage() {
  return (
    <div className={styles.servicesPage}>
      <div className="concrete-overlay" />
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.02 }} />

      {/* Header Banner */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.span 
            className={styles.sub}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            OUR CAPABILITIES
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Bespoke Solutions, <span className={styles.gold}>Rigorous Standards</span>
          </motion.h1>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className={styles.gridSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.iconName];
              return (
                <div 
                  key={service.id} 
                  id={service.id} 
                  className={styles.serviceAnchor}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
                  >
                    <GlassCard className={styles.card} glow>
                      <div className={styles.cardHeader}>
                        <div className={styles.iconNode}>
                          {Icon && <Icon size={24} />}
                        </div>
                        <span className={styles.stepNum}>0{index + 1}</span>
                      </div>
                      
                      <h3 className={styles.cardTitle}>{service.title}</h3>
                      <p className={styles.cardDesc}>{service.description}</p>
                      
                      <div className={styles.featureBlock}>
                        <h4 className={styles.featureHeading}>Milestone Specs Included:</h4>
                        <ul className={styles.features}>
                          {service.features.map((feature, fIdx) => (
                            <li key={fIdx} className={styles.featureItem}>
                              <CheckCircle2 size={16} className={styles.checkIcon} />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Advisory Callout */}
      <section className={styles.advisory}>
        <div className={styles.container}>
          <GlassCard className={styles.advisoryCard}>
            <div className={styles.advisoryGrid}>
              <div>
                <h3 className={styles.advisoryTitle}>Need a custom structural consult or Vastu plan?</h3>
                <p className={styles.advisoryDesc}>
                  Our Principal Structural Consultant provides detailed load-bearing calculations and feasibility layouts aligned to Madipakkam zoning and Chennai Corporation bylaws.
                </p>
              </div>
              <div className={styles.advisoryAction}>
                <a href="/contact" className={styles.estimateBtn}>
                  <span>Schedule Consultation</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
