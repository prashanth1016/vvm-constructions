"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { servicesData, iconMap } from "@/lib/data/services";
import { ArrowRight } from "lucide-react";
import styles from "./ExcellenceSection.module.css";

export default function ExcellenceSection() {
  // Show first 4 key services on home page
  const featuredServices = servicesData.slice(0, 4);

  return (
    <section className={styles.excellence}>
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.02 }} />
      
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <SectionHeading
            subtitle="OUR CAPABILITIES"
            title="Premium Building Services"
            description="From luxury independent villas in Chennai to high-rise commercial structures, we execute with precision craftsmanship and engineering rigor."
          />
          <div className={styles.headerAction}>
            <MagneticButton>
              <Link href="/services" className={styles.allServicesBtn}>
                <span>All 10 Services</span>
                <ArrowRight size={16} />
              </Link>
            </MagneticButton>
          </div>
        </div>

        <div className={styles.grid}>
          {featuredServices.map((service, index) => {
            const IconComponent = iconMap[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className={styles.card} glow>
                  <div className={styles.iconWrapper}>
                    {IconComponent && <IconComponent className={styles.icon} size={28} />}
                  </div>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDesc}>{service.description}</p>
                  <ul className={styles.featureList}>
                    {service.features.slice(0, 2).map((feat, fIndex) => (
                      <li key={fIndex} className={styles.featureItem}>
                        <span className={styles.bullet}>&bull;</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services#${service.id}`} className={styles.learnMoreLink}>
                    <span>Service Details</span>
                    <ArrowRight size={14} className={styles.arrow} />
                  </Link>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
