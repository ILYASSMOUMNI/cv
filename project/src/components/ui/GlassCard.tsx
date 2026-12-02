import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  hover = true,
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      className={cn(
        "relative rounded-2xl border border-dm-border bg-dm-card/80 backdrop-blur-md",
        "transition-colors duration-300",
        hover && "hover:border-dm-border-bright hover:bg-dm-card/90",
        onClick && "cursor-pointer",
        className
      )}
      whileHover={hover ? { y: -4, scale: 1.005 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "glass";
  size?: "sm" | "md";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  size = "sm",
  className = "",
}) => {
  const variants = {
    default: "bg-dm-surface text-dm-text-dim border-dm-border",
    primary: "bg-dm-accent/10 text-dm-accent border-dm-accent/30",
    success: "bg-emerald-950/60 text-dm-emerald border-emerald-700/40",
    warning: "bg-amber-950/60 text-amber-400 border-amber-700/40",
    danger:  "bg-red-950/60 text-red-400 border-red-700/40",
    glass:   "bg-dm-surface/60 text-dm-text-dim border-dm-border",
  };

  const sizes = {
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
};

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  tag,
  title,
  subtitle,
  centered = true,
}) => (
  <div className={cn("mb-16", centered && "text-center")}>
    {tag && <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-dm-accent">{tag}</p>}
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dm-text mb-4 leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-dm-text-dim max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);
