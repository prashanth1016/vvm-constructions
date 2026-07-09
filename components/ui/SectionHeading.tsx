import AnimatedText from "./AnimatedText";
import styles from "./SectionHeading.module.css";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(styles.wrapper, styles[align], className)}>
      {subtitle && (
        <span className={styles.subtitle}>
          {subtitle}
        </span>
      )}
      
      <AnimatedText
        el="h2"
        text={title}
        className={styles.title}
      />
      
      {description && (
        <p className={styles.description}>
          {description}
        </p>
      )}
    </div>
  );
}
