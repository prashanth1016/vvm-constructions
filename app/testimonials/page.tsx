"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { testimonialsData } from "@/lib/data/testimonials";
import { Star, Quote, ArrowUpRight } from "lucide-react";
import styles from "./TestimonialsPage.module.css";

export default function TestimonialsPage() {
  return (
    <div className={styles.testimonialsPage}>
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
            TRUST
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Client Stories & <span className={styles.gold}>Before/After Reveals</span>
          </motion.h1>
        </div>
      </section>

      {/* Before / After Slider Section */}
      <section className={styles.sliderSection}>
        <div className={styles.container}>
          <div className={styles.sliderGrid}>
            <div className={styles.sliderText}>
              <SectionHeading
                subtitle="TRANSFORMATION"
                title="Concrete Structures to Finished Masterpieces"
                description="Use the slider to compare raw structural columns shell execution against completed luxury finishes for our private residential villa client."
              />
              <div className={styles.specifications}>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>Villa Location</span>
                  <span className={styles.specVal}>ECR Coastal Road, Chennai</span>
                </div>
                <div className={styles.specItem}>
                  <span className={styles.specLabel}>Execution Speed</span>
                  <span className={styles.specVal}>Completed in 14 Months</span>
                </div>
              </div>
            </div>
            
            <div className={styles.sliderWrapper}>
              <BeforeAfterSlider 
                beforeImage="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
                afterImage="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
                beforeLabel="STRUCTURE SHELL"
                afterLabel="VVM INTERIOR FINISH"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Review Cards Grid */}
      <section className={styles.cardsSection}>
        <div className={styles.container}>
          <SectionHeading
            subtitle="CLIENT REVIEWS"
            title="Complete Engineering Verification"
            description="Verified reviews from independent residential projects, commercial structures, and luxury villa layouts built across Chennai."
            align="center"
          />

          <div className={styles.grid}>
            {testimonialsData.map((test, index) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <GlassCard className={styles.card} glow>
                  <Quote className={styles.quoteIcon} size={40} />
                  
                  <div className={styles.rating}>
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="var(--color-primary)" color="var(--color-primary)" />
                    ))}
                  </div>

                  <p className={styles.content}>&ldquo;{test.content}&rdquo;</p>

                  <div className={styles.profileRow}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={test.image} alt={test.name} className={styles.avatar} />
                    <div className={styles.meta}>
                      <h4 className={styles.name}>{test.name}</h4>
                      <p className={styles.role}>{test.role}</p>
                      <p className={styles.project}>{test.project}</p>
                    </div>
                  </div>

                  <div className={styles.resultBadge}>
                    <span className={styles.resultLabel}>Key Result:</span>
                    <span className={styles.resultVal}>{test.successMetric}</span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
