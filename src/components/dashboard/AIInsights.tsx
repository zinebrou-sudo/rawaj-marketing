"use client";

import { Sparkles, TrendingUp, AlertTriangle, XCircle, Info } from "lucide-react";
import { motion } from "framer-motion";
import type { AIInsight } from "@/types";

const mockInsights: AIInsight[] = [
  {
    type: "success",
    title: "Scale Winning Product",
    description: "Product 'Sac Cuir Noir' has 78% delivery rate & 3.2x ROAS. Ready to scale budget 2x.",
    action: "Scale Now",
  },
  {
    type: "warning",
    title: "Campaign Losing Money",
    description: "Facebook campaign #4 has ROAS 0.8x — spending 1,200 MAD with negative returns.",
    action: "Review",
  },
  {
    type: "danger",
    title: "Low Stock Alert",
    description: "2 products have less than 5 units left. Risk of missed orders this week.",
    action: "Restock",
  },
  {
    type: "info",
    title: "Delivery Rate Drop",
    description: "This week's delivery rate dropped 8% vs last week. Check delivery partner performance.",
  },
];

const icons = {
  success: TrendingUp,
  warning: AlertTriangle,
  danger: XCircle,
  info: Info,
};

const styles = {
  success: {
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/8",
    icon: "text-emerald-400 bg-emerald-500/15",
    dot: "bg-emerald-400",
    action: "text-emerald-400 hover:text-emerald-300",
  },
  warning: {
    border: "border-amber-500/20",
    bg: "bg-amber-500/8",
    icon: "text-amber-400 bg-amber-500/15",
    dot: "bg-amber-400",
    action: "text-amber-400 hover:text-amber-300",
  },
  danger: {
    border: "border-rose-500/20",
    bg: "bg-rose-500/8",
    icon: "text-rose-400 bg-rose-500/15",
    dot: "bg-rose-400",
    action: "text-rose-400 hover:text-rose-300",
  },
  info: {
    border: "border-blue-500/20",
    bg: "bg-blue-500/8",
    icon: "text-blue-400 bg-blue-500/15",
    dot: "bg-blue-400",
    action: "text-blue-400 hover:text-blue-300",
  },
};

export function AIInsights() {
  return (
    <div className="space-y-2.5">
      {mockInsights.map((insight, i) => {
        const Icon = icons[insight.type];
        const style = styles[insight.type];

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.3 }}
            className={`flex items-start gap-3 rounded-xl border ${style.border} ${style.bg} p-3`}
          >
            <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${style.icon}`}>
              <Icon className="h-3.5 w-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white leading-none mb-1">{insight.title}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{insight.description}</p>
            </div>
            {insight.action && (
              <button className={`shrink-0 text-xs font-medium underline underline-offset-2 transition-colors ${style.action}`}>
                {insight.action}
              </button>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
