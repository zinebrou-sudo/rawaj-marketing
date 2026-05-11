export type UserRole = "admin" | "manager" | "employee";

export type ProductStatus = "idea" | "testing" | "winning" | "scaling" | "dead";

export type CampaignPlatform = "facebook" | "tiktok" | "google" | "instagram" | "snapchat" | "other";

export type CampaignStatus = "active" | "paused" | "ended";

export type ExpenseCategory = "fixed" | "variable";

export type ExpenseType =
  | "rent"
  | "internet"
  | "salaries"
  | "electricity"
  | "software"
  | "advertising"
  | "delivery"
  | "packaging"
  | "other";

export type StockMovementType = "in" | "out" | "adjustment";

export interface Profile {
  id: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  image_url: string | null;
  sku: string | null;
  total_cost: number;
  selling_price: number;
  stock_quantity: number;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
}

export interface DailyOrders {
  id: string;
  date: string;
  orders_received: number;
  orders_confirmed: number;
  orders_delivered: number;
  orders_refused: number;
  orders_cancelled: number;
  product_id: string | null;
  notes: string | null;
  created_at: string;
}

export interface Campaign {
  id: string;
  name: string;
  product_id: string | null;
  platform: CampaignPlatform;
  budget: number;
  amount_spent: number;
  revenue_generated: number;
  orders_generated: number;
  start_date: string;
  end_date: string | null;
  status: CampaignStatus;
  created_at: string;
  product?: Product;
}

export interface Expense {
  id: string;
  name: string;
  category: ExpenseCategory;
  type: ExpenseType;
  amount: number;
  date: string;
  recurring: boolean;
  recurring_period: "monthly" | "weekly" | null;
  notes: string | null;
  created_at: string;
}

export interface Employee {
  id: string;
  user_id: string | null;
  full_name: string;
  role: UserRole;
  salary: number;
  start_date: string;
  status: "active" | "inactive";
  created_at: string;
}

export interface StockMovement {
  id: string;
  product_id: string;
  type: StockMovementType;
  quantity: number;
  reason: string | null;
  date: string;
  created_at: string;
  product?: Product;
}

// Computed / Analytics types
export interface DashboardKPIs {
  revenueToday: number;
  revenueThisMonth: number;
  netProfit: number;
  totalExpenses: number;
  adSpend: number;
  cpa: number;
  roas: number;
  totalOrders: number;
  deliveredOrders: number;
  refusedOrders: number;
  deliveryRate: number;
  profitMargin: number;
  businessScore: number;
}

export interface ProductMetrics extends Product {
  totalSales: number;
  totalProfit: number;
  totalOrders: number;
  profitMargin: number;
}

export interface CampaignMetrics extends Campaign {
  cpa: number;
  roas: number;
  profit: number;
  isProfit: boolean;
}

export interface AIInsight {
  type: "success" | "warning" | "danger" | "info";
  title: string;
  description: string;
  action?: string;
}
