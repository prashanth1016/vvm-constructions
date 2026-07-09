import { ReactNode } from "react";
import styles from "./GlassCard.module.css";
import { cn } from "@/utils/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export default function GlassCard({ children, className, glow = false }: GlassCardProps) {
  return (
    <div className={cn("glass-panel", styles.card, glow && styles.glow, className)}>
      {children}
    </div>
  );
}
