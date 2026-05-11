import type { ProductStatus, CampaignPlatform, ExpenseType } from "@/types";

export const APP_NAME = "RAWAJ";
export const APP_DESCRIPTION = "Marketing Intelligence Platform";

export const PRODUCT_STATUSES: { value: ProductStatus; label: string; color: string }[] = [
  { value: "idea", label: "Idea", color: "text-slate-400 bg-slate-400/10 border-slate-400/20" },
  { value: "testing", label: "Testing", color: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
  { value: "winning", label: "Winning", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  { value: "scaling", label: "Scaling", color: "text-violet-400 bg-violet-400/10 border-violet-400/20" },
  { value: "dead", label: "Dead", color: "text-rose-400 bg-rose-400/10 border-rose-400/20" },
];

export const CAMPAIGN_PLATFORMS: { value: CampaignPlatform; label: string; icon: string }[] = [
  { value: "facebook", label: "Facebook", icon: "📘" },
  { value: "tiktok", label: "TikTok", icon: "🎵" },
  { value: "instagram", label: "Instagram", icon: "📸" },
  { value: "google", label: "Google", icon: "🔍" },
  { value: "snapchat", label: "Snapchat", icon: "👻" },
  { value: "other", label: "Other", icon: "📡" },
];

export const EXPENSE_TYPES: { value: ExpenseType; label: string; category: "fixed" | "variable" }[] = [
  { value: "rent", label: "Rent", category: "fixed" },
  { value: "internet", label: "Internet", category: "fixed" },
  { value: "salaries", label: "Salaries", category: "fixed" },
  { value: "electricity", label: "Electricity", category: "fixed" },
  { value: "software", label: "Software", category: "fixed" },
  { value: "advertising", label: "Advertising", category: "variable" },
  { value: "delivery", label: "Delivery", category: "variable" },
  { value: "packaging", label: "Packaging", category: "variable" },
  { value: "other", label: "Other", category: "variable" },
];

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/products", label: "Products", icon: "Package" },
  { href: "/advertising", label: "Advertising", icon: "Megaphone" },
  { href: "/orders", label: "Orders", icon: "ShoppingCart" },
  { href: "/stock", label: "Stock", icon: "Warehouse" },
  { href: "/expenses", label: "Expenses", icon: "Receipt" },
  { href: "/employees", label: "Employees", icon: "Users" },
  { href: "/analytics", label: "Analytics", icon: "BarChart3" },
];

export const LOW_STOCK_THRESHOLD = 10;
export const ROAS_BREAK_EVEN = 1.5;
export const PROFITABLE_ROAS = 2.5;
export const GOOD_DELIVERY_RATE = 70;
export const EXCELLENT_DELIVERY_RATE = 80;
