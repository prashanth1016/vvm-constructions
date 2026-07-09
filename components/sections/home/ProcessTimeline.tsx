"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Compass, PenTool, FileText, LayoutGrid, HardHat, Key } from "lucide-react";
import styles from "./ProcessTimeline.module.css";

const steps = [
  {
    id: 1,
    icon: Compass,
    title: "Planning & Architecture",
    description: "Collaborative zoning plans, Vastu compliance integration, and preliminary architectural elevations.",
  },
  {
    id: 2,
    icon: PenTool,
    title: "Structural Design",
    description: "Engineering load plans, foundation dimensions, and high-performance material specifications.",
  },
  {
    id: 3,
    icon: FileText,
    title: "Approvals & Budgeting",
    description: "Obtaining required corporation permissions and finalization of transparent billing plans.",
  },
  {
    id: 4,
    icon: LayoutGrid,
    title: "Foundation & Plinth",
    description: "Precision steel anchoring, high-durability column casting, and anti-termite ground treatment.",
  },
  {
    id: 5,
    icon: HardHat,
    title: "Superstructure Execution",
    description: "Quality brickwork, slab casting, and electrical / plumbing conduits integration.",
  },
  {
    id: 6,
    icon: Key,
    title: "Finishing & Handover",
    description: "Exquisite tiling, painting finishing touch, thorough safety checks, and formal handover.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className={styles.process}>
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.03 }} />

      <div className={styles.container}>
        <SectionHeading
          subtitle="HOW WE WORK"
          title="Our Construction Process Journey"
          description="A structured, transparent roadmap from first meeting to the handover of keys, ensuring quality inspections at every milestone."
          align="center"
        />

        <div className={styles.timelineWrapper}>
          <div className={styles.timelineLine} />

          <div className={styles.stepsContainer}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  className={styles.stepItem}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className={styles.iconNode}>
                    <div className={styles.pulseBg} />
                    <Icon size={22} className={styles.icon} />
                    <span className={styles.stepNumber}>{step.id}</span>
                  </div>

                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
