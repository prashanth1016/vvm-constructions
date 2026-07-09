"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { Compass, Eye, Shield, Milestone, CheckCircle2 } from "lucide-react";
import styles from "./AboutPage.module.css";

const values = [
  {
    icon: Compass,
    title: "Engineering Precision",
    desc: "Every column, beam, and slab is calculated to exceed Indian Standard Code guidelines.",
  },
  {
    icon: Eye,
    title: "Vastu & Space Flow",
    desc: "Blending ancient spatial wisdom with contemporary architectural layouts.",
  },
  {
    icon: Shield,
    title: "Uncompromising Quality",
    desc: "Rigorous cement quality testing, steel grade verification, and cube-strength audits.",
  },
  {
    icon: Milestone,
    title: "On-Time Handover",
    desc: "Meticulous milestones scheduling ensures key handover is always punctual.",
  },
];

const timelineEvents = [
  { year: "2014", title: "Foundation In Chennai", desc: "Started VVM Construction in Chennai with a small team of engineers dedicated to residential build quality." },
  { year: "2017", title: "Milestone Villa Projects", desc: "Designed and built our first premium 10-villa custom gated layout in Madipakkam." },
  { year: "2020", title: "Commercial Venture Expansion", desc: "Completed our first corporate office building complex in Tambaram, featuring structural steel framing." },
  { year: "2023", title: "Green Building Adoption", desc: "Integrated solar heating designs, rainwater harvesting, and eco-friendly hollow brick systems as defaults." },
  { year: "2026", title: "Chennai's Premium Brand", desc: "Renowned for premium independent bungalow creations with 100% successful deliveries." },
];

export default function AboutPage() {
  return (
    <div className={styles.aboutPage}>
      <div className="concrete-overlay" />
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.02 }} />

      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.span 
            className={styles.sub}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            OUR LEGACY
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Crafting Spaces with <span className={styles.gold}>Absolute Integrity</span>
          </motion.h1>
        </div>
      </section>

      {/* Founder Message Section */}
      <section className={styles.founder}>
        <div className={styles.container}>
          <div className={styles.founderGrid}>
            <div className={styles.founderText}>
              <SectionHeading
                subtitle="FOUNDER'S MESSAGE"
                title="Engineering Trust, Layer by Layer"
              />
              <p className={styles.quote}>
                &ldquo;In construction, quality is not a parameter you add at the end of the project. It is structural integrity poured with the very first foundation layer. Our mission at Sri VVM Construction is simple: deliver high-performance architecture with complete financial clarity.&rdquo;
              </p>
              <div className={styles.founderMeta}>
                <h4 className={styles.founderName}>Er. V. Vignesh Kumar, M.E.</h4>
                <p className={styles.founderRole}>Founder & Principal Structural Consultant</p>
              </div>
            </div>
            <div className={styles.founderVisual}>
              <div className={styles.imageFrame}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" 
                  alt="Founder of Sri VVM Construction" 
                  className={styles.founderImage}
                />
                <div className={styles.goldBorder} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={styles.values}>
        <div className={styles.container}>
          <SectionHeading
            subtitle="OUR BELIEFS"
            title="Values That Shape Our Architecture"
            description="Our day-to-day operations are guided by engineering standards, financial transparency, and client satisfaction."
            align="center"
          />
          <div className={styles.valuesGrid}>
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <GlassCard key={idx} className={styles.valueCard} glow>
                  <div className={styles.valueIcon}>
                    <Icon size={24} />
                  </div>
                  <h3 className={styles.valueTitle}>{val.title}</h3>
                  <p className={styles.valueDesc}>{val.desc}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className={styles.timeline}>
        <div className={styles.container}>
          <SectionHeading
            subtitle="JOURNEY"
            title="Our Evolution Timeline"
            align="center"
          />
          
          <div className={styles.timelineWrapper}>
            <div className={styles.line} />
            {timelineEvents.map((ev, idx) => (
              <motion.div 
                key={idx} 
                className={`${styles.timelineNode} ${idx % 2 === 0 ? styles.leftNode : styles.rightNode}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className={styles.nodeBox}>
                  <div className={styles.nodeYear}>{ev.year}</div>
                  <h4 className={styles.nodeTitle}>{ev.title}</h4>
                  <p className={styles.nodeDesc}>{ev.desc}</p>
                </div>
                <div className={styles.nodeDot} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Philosophy */}
      <section className={styles.philosophy}>
        <div className={styles.container}>
          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyVisual}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1503387762-592ded58c454?auto=format&fit=crop&w=800&q=80" 
                alt="Architectural details" 
                className={styles.philosophyImage}
              />
            </div>
            <div className={styles.philosophyText}>
              <SectionHeading
                subtitle="PHILOSOPHY"
                title="Bespoke Design, Standardized Engineering"
              />
              <p className={styles.philDesc}>
                We believe that every luxury independent house or villa should express its owner&apos;s personality. That is why our layouts are customized from scratch. However, our engineering practices are strictly standardized. We enforce rigid checksheets for formwork stability, concrete cubes strength testing, and premium steel placements, giving you a home that is both beautiful and structurally indestructible.
              </p>
              <div className={styles.checklist}>
                <div className={styles.checkItem}>
                  <CheckCircle2 className={styles.goldCheck} size={18} />
                  <span>3-level concrete quality checks</span>
                </div>
                <div className={styles.checkItem}>
                  <CheckCircle2 className={styles.goldCheck} size={18} />
                  <span>Seismic calculation alignment</span>
                </div>
                <div className={styles.checkItem}>
                  <CheckCircle2 className={styles.goldCheck} size={18} />
                  <span>Vastu alignment certified planners</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
