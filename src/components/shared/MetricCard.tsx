"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MetricCardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  accent?: "violet" | "emerald" | "rose" | "amber" | "blue";
  className?: string;
  delay?: number;
}

const accentStyles = {
  violet: {
    icon: "bg-violet-500/15 text-violet-400",
    glow: "hover:shadow-[0_0_25px_rgba(124,58,237,0.12)]",
    border: "hover:border-violet-500/20",
  },
  emerald: {
    icon: "bg-emerald-500/15 text-emerald-400",
    glow: "hover:shadow-[0_0_25px_rgba(16,185,129,0.12)]",
    border: "hover:border-emerald-500/20",
  },
  rose: {
    icon: "bg-rose-500/15 text-rose-400",
    glow: "hover:shadow-[0_0_25px_rgba(244,63,94,0.12)]",
    border: "hover:border-rose-500/20",
  },
  amber: {
    icon: "bg-amber-500/15 text-amber-400",
    glow: "hover:shadow-[0_0_25px_rgba(245,158,11,0.12)]",
    border: "hover:border-amber-500/20",
  },
  blue: {
    icon: "bg-blue-500/15 text-blue-400",
    glow: "hover:shadow-[0_0_25px_rgba(59,130,246,0.12)]",
    border: "hover:border-blue-500/20",
  },
};

export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  accent = "violet",
  className,
  delay = 0,
}: MetricCardProps) {
  const styles = accentStyles[accent];
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className={cn(
        "group rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5 transition-all duration-200",
        styles.glow,
        styles.border,
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            {title}
          </p>
          <p className="text-2xl font-bold text-white tracking-tight leading-none">
            {value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1.5 mt-2">
              {isPositive ? (
                <TrendingUp className="h-3 w-3 text-emerald-400" />
              ) : isNegative ? (
                <TrendingDown className="h-3 w-3 text-rose-400" />
              ) : (
                <Minus className="h-3 w-3 text-slate-500" />
              )}
              <span
                className={cn(
                  "text-xs font-medium",
                  isPositive ? "text-emerald-400" : isNegative ? "text-rose-400" : "text-slate-500"
                )}
              >
                {isPositive ? "+" : ""}{change}%
              </span>
              {changeLabel && (
                <span className="text-xs text-slate-600">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        {icon && (
          <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", styles.icon)}>
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
