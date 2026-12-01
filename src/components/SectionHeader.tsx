import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Text alignment; centered headers also center their description. */
  align?: "left" | "center";
  /** "dark" for headers placed on slate-900 backgrounds. */
  tone?: "light" | "dark";
  /** Eyebrow color on light backgrounds. */
  accent?: "orange" | "blue";
  /** "sm" for secondary sections (e.g. compliance strip). */
  size?: "md" | "sm";
  /** id for the <h2>, to label the section with aria-labelledby. */
  titleId?: string;
  /** Wrapper classes: width, margins and reveal animation come from the section. */
  className?: string;
}

/** The single source of truth for section heading typography. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  accent = "orange",
  size = "md",
  titleId,
  className = "",
}: SectionHeaderProps) {
  const isDark = tone === "dark";
  const eyebrowColor = isDark
    ? "text-brand-orange"
    : accent === "blue"
      ? "text-brand-blue-ink"
      : "text-brand-orange-ink";

  return (
    <div className={`space-y-3 ${align === "center" ? "text-center" : ""} ${className}`}>
      <p className={`text-sm font-medium ${eyebrowColor}`}>{eyebrow}</p>
      <h2
        id={titleId}
        className={`font-semibold leading-[1.15] ${isDark ? "text-white" : "text-slate-900"} ${
          size === "sm" ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl lg:text-[2.5rem]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed max-w-[65ch] ${
            isDark ? "text-slate-300" : "text-slate-600"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
