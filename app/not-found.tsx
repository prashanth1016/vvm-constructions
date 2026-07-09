"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { Hammer } from "lucide-react";

export default function NotFound() {
  return (
    <div 
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "var(--color-bg-dark)",
        color: "var(--color-text-light)",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
        padding: "2rem"
      }}
    >
      <div className="concrete-overlay" />
      <div className="architectural-grid" style={{ position: "absolute", inset: 0, opacity: 0.05 }} />

      <div style={{ zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "mirror" }}
          style={{ color: "var(--color-primary)" }}
        >
          <Hammer size={60} />
        </motion.div>

        <h1 
          style={{ 
            fontFamily: "var(--font-playfair)", 
            fontSize: "clamp(4rem, 10vw, 8rem)", 
            lineHeight: 1,
            color: "var(--color-primary)",
            fontWeight: 300
          }}
        >
          404
        </h1>

        <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "1.8rem", fontWeight: 400 }}>
          Blueprint Not Found
        </h2>

        <p style={{ color: "var(--color-text-muted)", maxWidth: "500px", lineHeight: 1.6 }}>
          The page layout structure you are trying to render does not exist in our architectural records. It may have been relocated or deleted.
        </p>

        <MagneticButton>
          <Link 
            href="/" 
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "var(--color-primary)",
              color: "var(--color-bg-dark)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              padding: "1rem 2rem",
              borderRadius: "4px",
              fontWeight: 600,
              boxShadow: "0 10px 25px rgba(200, 164, 92, 0.3)"
            }}
          >
            Return to Headquarters
          </Link>
        </MagneticButton>
      </div>
    </div>
  );
}
