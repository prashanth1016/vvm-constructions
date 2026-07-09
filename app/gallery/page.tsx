"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { X, ZoomIn } from "lucide-react";
import styles from "./GalleryPage.module.css";

const galleryItems = [
  {
    id: 1,
    category: "Finished",
    title: "Luxury ECR Bungalow",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    category: "Construction",
    title: "Slab Casting, Madipakkam",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    category: "Drone",
    title: "Horizon Commercial Center",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    category: "Finished",
    title: "Double-Height Entrance lobby",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    category: "Construction",
    title: "TMT Fe550 Reinforcement Columns",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    category: "Drone",
    title: "Madipakkam Luxury Gated Villas",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
];

const categories = ["All", "Finished", "Construction", "Drone"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className={styles.galleryPage}>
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
            MEDIA
          </motion.span>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Site Photos & <span className={styles.gold}>Drone Photography</span>
          </motion.h1>
        </div>
      </section>

      {/* Grid Section */}
      <section className={styles.gridSection}>
        <div className={styles.container}>
          {/* Filters */}
          <div className={styles.filters}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Masonry/Grid */}
          <motion.div layout className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4 }}
                  className={styles.gridItem}
                  onClick={() => setLightboxImage(item.image)}
                >
                  <div className={styles.imageWrapper}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.title} className={styles.image} />
                    <div className={styles.overlay} />
                    
                    <div className={styles.zoomIcon}>
                      <ZoomIn size={24} />
                    </div>

                    <div className={styles.meta}>
                      <span className={styles.category}>{item.category}</span>
                      <h4 className={styles.itemTitle}>{item.title}</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
          >
            <button 
              className={styles.closeBtn} 
              onClick={() => setLightboxImage(null)}
              aria-label="Close viewer"
            >
              <X size={24} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              src={lightboxImage}
              alt="Project detail"
              className={styles.lightboxImg}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
