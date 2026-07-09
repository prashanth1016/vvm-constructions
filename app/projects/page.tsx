"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { projectsData, Project } from "@/lib/data/projects";
import { MapPin, ArrowRight, X } from "lucide-react";
import styles from "./ProjectsPage.module.css";

const categories = [
  "All",
  "Luxury Houses",
  "Independent Villas",
  "Commercial Buildings",
  "Apartment Projects",
  "Completed",
  "Ongoing"
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Completed") return project.status === "Completed";
    if (activeCategory === "Ongoing") return project.status === "Ongoing";
    return project.category === activeCategory;
  });

  return (
    <div className={styles.projectsPage}>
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
            OUR WORKS
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Luxury Landmarks & <span className={styles.gold}>Bespoke Villas</span>
          </motion.h1>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className={styles.gridSection}>
        <div className={styles.container}>
          {/* Category Tabs */}
          <div className={styles.tabsContainer}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`${styles.tab} ${activeCategory === cat ? styles.activeTab : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <motion.div 
            layout
            className={styles.grid}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  id={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={styles.projectCard}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className={styles.imageWrapper}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={project.image} alt={project.title} className={styles.image} />
                    <div className={styles.overlay} />
                    <span className={styles.categoryTag}>{project.category}</span>
                  </div>

                  <div className={styles.info}>
                    <div className={styles.cardHeader}>
                      <h3 className={styles.cardTitle}>{project.title}</h3>
                      <span className={styles.location}>
                        <MapPin size={12} />
                        {project.location}
                      </span>
                    </div>
                    <p className={styles.desc}>{project.description}</p>
                    <div className={styles.cardAction}>
                      <span className={styles.detailsBtn}>
                        <span>Explore Specs</span>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              className={styles.modalContent}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className={styles.closeBtn}
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className={styles.modalGrid}>
                <div className={styles.modalImageWrapper}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={selectedProject.image} alt={selectedProject.title} className={styles.modalImage} />
                </div>
                
                <div className={styles.modalDetails}>
                  <span className={styles.modalSub}>{selectedProject.category}</span>
                  <h2 className={styles.modalTitle}>{selectedProject.title}</h2>
                  
                  <div className={styles.modalLocation}>
                    <MapPin size={16} />
                    <span>{selectedProject.location}</span>
                  </div>

                  <p className={styles.modalDesc}>{selectedProject.description}</p>

                  <div className={styles.modalSpecs}>
                    <h4 className={styles.specsHeading}>Technical Parameters</h4>
                    <div className={styles.specsGrid}>
                      {selectedProject.stats.map((stat, idx) => (
                        <div key={idx} className={styles.specBox}>
                          <span className={styles.specLabel}>{stat.label}</span>
                          <span className={styles.specVal}>{stat.value}</span>
                        </div>
                      ))}
                      <div className={styles.specBox}>
                        <span className={styles.specLabel}>Status</span>
                        <span className={styles.specVal}>{selectedProject.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
