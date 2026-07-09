"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight } from "lucide-react";
import styles from "./HeroSection.module.css";

// Dynamic import for client-only 3D rendering
const BuildingWireframe = dynamic(
  () => import("@/components/cinematic/BuildingWireframe"),
  { 
    ssr: false,
    loading: () => (
      <div className={styles.loaderPlaceholder}>
        <div className={styles.spinner} />
      </div>
    )
  }
);

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Background pattern */}
      <div className="concrete-overlay" />
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.05 }} />

      <div className={styles.container}>
        {/* Left Side: Brand Story & CTA */}
        <div className={styles.contentCol}>
          <motion.span
            className={styles.tagline}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            CHENNAI&apos;S PREMIER ARCHITECTURAL BUILDERS
          </motion.span>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Engineering <span className={styles.gold}>Excellence</span>. <br />
            Crafting Premium <br />
            <span className={styles.italic}>Landmarks</span>.
          </motion.h1>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            We transform vision into concrete realities. Discover luxury custom villas, independent residences, and high-performance commercial buildings crafted with absolute transparency.
          </motion.p>

          <motion.div
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <MagneticButton>
              <Link href="/projects" className={styles.primaryBtn}>
                <span>Explore Projects</span>
                <ArrowRight size={18} />
              </Link>
            </MagneticButton>
            <Link href="/contact" className={styles.secondaryBtn} data-hover="magnetic">
              Get an Estimate
            </Link>
          </motion.div>
        </div>

        {/* Right Side: 3D Wireframe Scene */}
        <motion.div
          className={styles.threeCol}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className={styles.wireframeWrapper}>
            <BuildingWireframe />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
