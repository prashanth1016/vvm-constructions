"use client";

import { useState, useRef, MouseEvent, TouchEvent } from "react";
import styles from "./BeforeAfterSlider.module.css";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "CONSTRUCTION SHELL",
  afterLabel = "COMPLETED LUXURY",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    
    // Constrain position between 0% and 100%
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    
    setSliderPosition(position);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (e.buttons === 1) { // Left click held down
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div 
      ref={containerRef} 
      className={styles.container}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={(e) => handleMove(e.clientX)}
    >
      {/* After Image (Background) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={afterImage} 
        alt="Finished project" 
        className={styles.image}
      />
      <div className={`${styles.label} ${styles.labelRight}`}>{afterLabel}</div>

      {/* Before Image (Clip Path Overlay) */}
      <div 
        className={styles.beforeWrapper}
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={beforeImage} 
          alt="Under construction" 
          className={styles.image}
        />
        <div className={`${styles.label} ${styles.labelLeft}`}>{beforeLabel}</div>
      </div>

      {/* Slider Bar Handle */}
      <div 
        className={styles.handle}
        style={{ left: `${sliderPosition}%` }}
      >
        <div className={styles.handleLine} />
        <div className={styles.handleButton}>
          <span className={styles.arrows}>&larr;&nbsp;&rarr;</span>
        </div>
        <div className={styles.handleLine} />
      </div>
    </div>
  );
}
