"use client";

import { motion } from "framer-motion";
import { ElementType } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  el?: ElementType;
  delay?: number;
}

export default function AnimatedText({ text, className, el = "p", delay = 0 }: AnimatedTextProps) {
  const Element = el as any;
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delay },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    hidden: {
      opacity: 0,
      y: 30,
    },
  };

  return (
    <Element className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        variants={container as any}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        style={{ display: "inline-flex", flexWrap: "wrap" }}
      >
        {words.map((word, index) => (
          <span key={index} style={{ overflow: "hidden", display: "inline-block", marginRight: "0.25em" }}>
            <motion.span variants={child as any} style={{ display: "inline-block" }}>
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Element>
  );
}
