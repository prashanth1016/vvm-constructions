"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
        <div style={{ color: "var(--color-primary)" }}>
          <ShieldAlert size={60} />
        </div>

        <h1 
          style={{ 
            fontFamily: "var(--font-playfair)", 
            fontSize: "clamp(2rem, 5vw, 3.5rem)", 
            lineHeight: 1.2,
            fontWeight: 400
          }}
        >
          Structural Deviation Detected
        </h1>

        <p style={{ color: "var(--color-text-muted)", maxWidth: "500px", lineHeight: 1.6 }}>
          A temporary rendering error has occurred on this layouts frame. Our engineering logs have been notified.
        </p>

        <div style={{ display: "flex", gap: "1.5rem", marginTop: "1rem" }}>
          <MagneticButton>
            <button 
              onClick={() => reset()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "var(--color-primary)",
                color: "var(--color-bg-dark)",
                border: "none",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                padding: "1rem 2rem",
                borderRadius: "4px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 10px 25px rgba(200, 164, 92, 0.3)"
              }}
            >
              Reconstruct Page
            </button>
          </MagneticButton>

          <Link 
            href="/" 
            style={{
              display: "inline-flex",
              alignItems: "center",
              border: "1px solid var(--color-glass-border)",
              background: "var(--color-glass)",
              color: "var(--color-text-light)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              padding: "1rem 2rem",
              borderRadius: "4px",
              fontWeight: 600,
            }}
          >
            Home Base
          </Link>
        </div>
      </div>
    </div>
  );
}
