"use client";

import { motion } from "framer-motion";
import { getScoreColor, getScoreLabel } from "@/lib/utils";

interface BusinessScoreProps {
  score: number;
  metrics: {
    profitMargin: number;
    deliveryRate: number;
    roas: number;
    stockHealth: number;
  };
}

export function BusinessScore({ score, metrics }: BusinessScoreProps) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const scoreColor =
    score >= 75 ? "#10b981" : score >= 50 ? "#8b5cf6" : score >= 25 ? "#f59e0b" : "#f43f5e";

  const bars = [
    { label: "Profit Margin", value: metrics.profitMargin, max: 30, color: "#8b5cf6" },
    { label: "Delivery Rate", value: metrics.deliveryRate, max: 100, color: "#10b981" },
    { label: "ROAS", value: Math.min(metrics.roas * 33.3, 100), max: 100, color: "#3b82f6" },
    { label: "Stock Health", value: metrics.stockHealth, max: 100, color: "#f59e0b" },
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Ring */}
      <div className="relative flex items-center justify-center">
        <svg width="120" height="120" className="-rotate-90">
          <circle
            cx="60" cy="60" r="45"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
          />
          <motion.circle
            cx="60" cy="60" r="45"
            fill="none"
            stroke={scoreColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            style={{ filter: `drop-shadow(0 0 8px ${scoreColor}60)` }}
          />
        </svg>
        <div className="absolute text-center">
          <motion.span
            className={`text-3xl font-bold ${color}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {score}
          </motion.span>
          <p className="text-[10px] text-slate-500 leading-none mt-0.5">{label}</p>
        </div>
      </div>

      {/* Metric bars */}
      <div className="w-full space-y-2.5">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-slate-500">{bar.label}</span>
              <span className="text-xs font-medium text-slate-300">
                {bar.label === "ROAS"
                  ? `${metrics.roas}x`
                  : `${Math.round(bar.value)}%`}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: bar.color }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((bar.value / bar.max) * 100, 100)}%` }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
