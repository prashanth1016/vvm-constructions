"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import styles from "./StatsSection.module.css";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
}

function StatCounter({ value, suffix, label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = value;
          if (start === end) return;

          const duration = 2000; // 2 seconds
          const increment = Math.ceil(end / (duration / 16)); // ~60fps
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className={styles.statBox}>
      <h3 className={styles.value}>
        {count}
        <span className={styles.suffix}>{suffix}</span>
      </h3>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className={styles.stats}>
      <div className={styles.bgWrapper}>
        <div className="concrete-overlay" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80" 
          alt="Architectural structure foundation" 
          className={styles.bgImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          <StatCounter value={12} suffix="+" label="Years of Engineering Practice" />
          <StatCounter value={180} suffix="+" label="Premium Villas & Houses Built" />
          <StatCounter value={320} suffix="K+" label="Sq.Ft. Structured Area Delivered" />
          <StatCounter value={100} suffix="%" label="On-Time Handover Guarantee" />
        </div>
      </div>
    </section>
  );
}
