"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { projectsData } from "@/lib/data/projects";
import { ArrowRight, MapPin, Maximize2 } from "lucide-react";
import styles from "./ProjectsShowcase.module.css";

export default function ProjectsShowcase() {
  // Show first 3 projects on home page
  const featuredProjects = projectsData.slice(0, 3);

  return (
    <section className={styles.showcase}>
      <div className="concrete-overlay" />
      
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <SectionHeading
            subtitle="PORTFOLIO"
            title="Premium Projects Portfolio"
            description="Explore our curated collection of luxury houses, independent villas, commercial spaces, and residential layouts built in Chennai."
          />
          <div className={styles.headerAction}>
            <MagneticButton>
              <Link href="/projects" className={styles.allProjectsBtn}>
                <span>View Full Portfolio</span>
                <ArrowRight size={16} />
              </Link>
            </MagneticButton>
          </div>
        </div>

        <div className={styles.grid}>
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/projects#${project.id}`} className={styles.cardLink}>
                <div className={styles.imageWrapper}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className={styles.image}
                  />
                  <div className={styles.overlay} />
                  
                  {/* Hover icon */}
                  <div className={styles.hoverIcon}>
                    <Maximize2 size={20} />
                  </div>
                  
                  {/* Project info tags */}
                  <div className={styles.tagsContainer}>
                    <span className={styles.statusTag}>{project.status}</span>
                    <span className={styles.categoryTag}>{project.category}</span>
                  </div>
                </div>

                <div className={styles.info}>
                  <div className={styles.titleRow}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <span className={styles.location}>
                      <MapPin size={14} className={styles.locIcon} />
                      {project.location.split(",")[0]}
                    </span>
                  </div>
                  
                  <p className={styles.description}>{project.description}</p>
                  
                  <div className={styles.stats}>
                    {project.stats.map((stat, sIndex) => (
                      <div key={sIndex} className={styles.statItem}>
                        <span className={styles.statLabel}>{stat.label}</span>
                        <span className={styles.statValue}>{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
