import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "MAD"): string {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("MAD", "")
    .trim() + " MAD";
}

export function formatNumber(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function calculateROAS(revenue: number, adSpend: number): number {
  if (adSpend === 0) return 0;
  return parseFloat((revenue / adSpend).toFixed(2));
}

export function calculateCPA(adSpend: number, orders: number): number {
  if (orders === 0) return 0;
  return parseFloat((adSpend / orders).toFixed(2));
}

export function calculateProfitMargin(profit: number, revenue: number): number {
  if (revenue === 0) return 0;
  return parseFloat(((profit / revenue) * 100).toFixed(1));
}

export function calculateDeliveryRate(delivered: number, received: number): number {
  if (received === 0) return 0;
  return parseFloat(((delivered / received) * 100).toFixed(1));
}

export function calculateBusinessScore(params: {
  profitMargin: number;
  deliveryRate: number;
  roas: number;
  stockHealth: number;
}): number {
  const { profitMargin, deliveryRate, roas, stockHealth } = params;
  const marginScore = Math.min(profitMargin / 30, 1) * 25;
  const deliveryScore = Math.min(deliveryRate / 80, 1) * 30;
  const roasScore = Math.min(roas / 3, 1) * 25;
  const stockScore = Math.min(stockHealth / 100, 1) * 20;
  return Math.round(marginScore + deliveryScore + roasScore + stockScore);
}

export function getScoreColor(score: number): string {
  if (score >= 75) return "text-emerald-400";
  if (score >= 50) return "text-violet-400";
  if (score >= 25) return "text-amber-400";
  return "text-rose-400";
}

export function getScoreLabel(score: number): string {
  if (score >= 75) return "Excellent";
  if (score >= 50) return "Good";
  if (score >= 25) return "At Risk";
  return "Critical";
}

export function getTrendIcon(value: number): "up" | "down" | "flat" {
  if (value > 2) return "up";
  if (value < -2) return "down";
  return "flat";
}

export function getDaysInMonth(date = new Date()): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-MA", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

export function thisMonthRange(): { start: string; end: string } {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    .toISOString()
    .split("T")[0];
  return { start, end };
}
