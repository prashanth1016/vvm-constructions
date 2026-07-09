"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlassCard from "@/components/ui/GlassCard";
import { 
  Compass, 
  PenTool, 
  Coins, 
  FileCheck, 
  Grid3X3, 
  Hammer, 
  ClipboardCheck, 
  Key, 
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import styles from "./ProcessPage.module.css";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const phases = [
  {
    id: 1,
    title: "Planning & Briefing",
    icon: Compass,
    duration: "Week 1 - 2",
    details: "Site measurement, Vastu compliance alignment analysis, client programmatic requirements collection, and design briefs configuration.",
    image: "https://images.unsplash.com/photo-1503387762-592ded58c454?auto=format&fit=crop&w=800&q=80",
    specs: ["Zoning assessment", "Vastu feasibility study", "Detailed requirements brief"]
  },
  {
    id: 2,
    title: "Architectural & Structural Design",
    icon: PenTool,
    duration: "Week 3 - 6",
    details: "Detailed floor layout drawings, 3D front elevations, framing plans, steel schedules calculations, and soil load calculations.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    specs: ["AutoCAD blueprints", "3D structural modeling", "Soil-load specifications"]
  },
  {
    id: 3,
    title: "Budget Finalization",
    icon: Coins,
    duration: "Week 7",
    details: "Developing detailed Bill of Quantities (BOQ), raw material specifications list, final estimations, and transparent payment stages.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    specs: ["Detailed BOQ estimation", "Materials procurement sheet", "Flexible milestone schedules"]
  },
  {
    id: 4,
    title: "Corporation Approvals",
    icon: FileCheck,
    duration: "Week 8 - 10",
    details: "Submitting drawings to the Chennai Corporation or local town planning bodies for structural permits and zoning compliance check.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    specs: ["Zoning permit verification", "Chennai Corporation approval", "Structural compliance check"]
  },
  {
    id: 5,
    title: "Foundation & Plinth Construction",
    icon: Grid3X3,
    duration: "Week 11 - 14",
    details: "Earthwork excavation, laying structural footing mats, casting column starters, laying grade beams, and plinth concrete pouring.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
    specs: ["Column starters footing", "Plinth concrete validation", "Termite prevention treatment"]
  },
  {
    id: 6,
    title: "Superstructure Execution",
    icon: Hammer,
    duration: "Week 15 - 28",
    details: "RCC column casting, brick masonry works, lintel construction, electrical/plumbing conduits laying, and main roof slab casting.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    specs: ["RCC column casting", "Lintel level validation", "Wiring pipeline layout"]
  },
  {
    id: 7,
    title: "Quality Inspections & Finishing",
    icon: ClipboardCheck,
    duration: "Week 29 - 36",
    details: "Plastering check sheets, premium flooring tiling, modular fixtures alignment, painting coats application, and electrical verification.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    specs: ["Concrete cube testing", "Marble installation audit", "Painting surface inspection"]
  },
  {
    id: 8,
    title: "Project Handover",
    icon: Key,
    duration: "Week 37 - 38",
    details: "Formal cleaning checklist run, key handing ceremony, delivery documents signing, and folder containing all drawings/warranties handed over.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    specs: ["Thorough clean sweep", "Keys handover ceremony", "Drawings archive collection"]
  },
  {
    id: 9,
    title: "After-Sales Service Support",
    icon: ShieldAlert,
    duration: "1 Year Standard",
    details: "Direct communication line for electrical/plumbing tweaks, structural alignment validation, and seasonal moisture inspections.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    specs: ["Seasonal inspection run", "Plumbing/wiring tweak audits", "Structural validation warranty"]
  },
];

export default function ProcessPage() {
  const [activePhase, setActivePhase] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (typeof window === "undefined") return;

    ScrollTrigger.create({
      id: "process-storytelling",
      trigger: `.${styles.timelineSection}`,
      start: "top top",
      end: "+=4500", // Length of pinning scroll sequence
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        // Divide progress into 9 segments evenly
        const idx = Math.min(8, Math.max(0, Math.floor(progress * 9)));
        setActivePhase(idx);
      }
    });

    return () => {
      ScrollTrigger.getById("process-storytelling")?.kill();
    };
  }, { scope: containerRef });

  const current = phases[activePhase];
  const CurrentIcon = current.icon;

  return (
    <div ref={containerRef} className={styles.processPage}>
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
            OUR BLUEPRINT
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            The 9-Phase <span className={styles.gold}>Construction Process</span>
          </motion.h1>
        </div>
      </section>

      {/* Interactive Storytelling Pinned Viewport Section */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          
          <div className={styles.interactiveGrid}>
            
            {/* Left Side: Fixed details panel with active phase crossfades */}
            <div className={styles.leftCol}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={styles.detailsBlock}
                >
                  {/* Progress Indicator */}
                  <div className={styles.progressHeader}>
                    <span className={styles.phaseLabel}>PHASE {current.id} OF 9</span>
                    <div className={styles.progressBarWrapper}>
                      <div 
                        className={styles.progressBar} 
                        style={{ width: `${((activePhase + 1) / 9) * 100}%` }} 
                      />
                    </div>
                  </div>

                  {/* Header Title */}
                  <div className={styles.titleRow}>
                    <div className={styles.iconNode}>
                      <CurrentIcon size={24} />
                    </div>
                    <span className={styles.durationTag}>{current.duration}</span>
                  </div>

                  <h2 className={styles.phaseTitle}>{current.title}</h2>
                  <p className={styles.phaseDesc}>{current.details}</p>

                  {/* Technical Specs List */}
                  <div className={styles.specsBlock}>
                    <h4 className={styles.specsTitle}>Critical Benchmarks:</h4>
                    <ul className={styles.specsList}>
                      {current.specs.map((spec, sIdx) => (
                        <li key={sIdx} className={styles.specItem}>
                          <span className={styles.bullet}>&bull;</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Side: Visual graphics stack */}
            <div className={styles.rightCol}>
              <div className={styles.visualFrame}>
                {/* Subtle blueprint grid overlay inside the visual frame */}
                <div className={styles.blueprintGrid} />

                {phases.map((phase, idx) => {
                  const isActive = activePhase === idx;
                  return (
                    <div
                      key={phase.id}
                      className={`${styles.imageWrapper} ${isActive ? styles.activeImage : ""}`}
                      style={{
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? "scale(1)" : "scale(1.06)",
                        filter: isActive ? "blur(0px)" : "blur(8px)",
                        zIndex: isActive ? 5 : 1,
                        transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={phase.image} 
                        alt={phase.title} 
                        className={styles.phaseImg}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
