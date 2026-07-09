"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { testimonialsData } from "@/lib/data/testimonials";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";
import styles from "./TestimonialsSection.module.css";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[activeIndex];

  return (
    <section className={styles.testimonials}>
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.02 }} />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Heading Column */}
          <div className={styles.headingCol}>
            <SectionHeading
              subtitle="REVIEWS"
              title="What Our Clients Say About VVM"
              description="Real stories of timely handover, premium construction material validation, and absolute financial clarity from house owners across Chennai."
            />

            {/* Carousel Navigation */}
            <div className={styles.navButtons}>
              <button 
                onClick={handlePrev} 
                className={styles.navBtn} 
                aria-label="Previous review"
                data-hover="magnetic"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={handleNext} 
                className={styles.navBtn} 
                aria-label="Next review"
                data-hover="magnetic"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Testimonial Card Column */}
          <div className={styles.sliderCol}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={styles.cardContainer}
              >
                <GlassCard className={styles.card} glow>
                  <Quote className={styles.quoteIcon} size={48} />
                  
                  {/* Rating */}
                  <div className={styles.rating}>
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="var(--color-primary)" color="var(--color-primary)" />
                    ))}
                  </div>

                  <p className={styles.content}>&ldquo;{current.content}&rdquo;</p>

                  {/* Profile block */}
                  <div className={styles.profileRow}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={current.image} 
                      alt={current.name} 
                      className={styles.avatar}
                    />
                    <div className={styles.profileMeta}>
                      <h4 className={styles.name}>{current.name}</h4>
                      <p className={styles.role}>{current.role}</p>
                      <p className={styles.project}>{current.project}</p>
                    </div>
                  </div>

                  {/* Success tag */}
                  <div className={styles.successBadge}>
                    <span className={styles.badgeLabel}>Milestone Result:</span>
                    <span className={styles.badgeValue}>{current.successMetric}</span>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
