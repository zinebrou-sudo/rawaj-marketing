"use client";

import { TopBar } from "@/components/layout/TopBar";
import { MetricCard } from "@/components/shared/MetricCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { OrdersChart } from "@/components/dashboard/OrdersChart";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { BusinessScore } from "@/components/dashboard/BusinessScore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Package,
  Megaphone,
  Truck,
  XCircle,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { motion } from "framer-motion";

// Mock data — replace with real Supabase queries
const mockKPIs = {
  revenueToday: 12400,
  revenueMonth: 287500,
  netProfit: 68200,
  totalExpenses: 42300,
  adSpend: 31500,
  cpa: 48,
  roas: 2.8,
  totalOrders: 427,
  deliveredOrders: 312,
  refusedOrders: 68,
  cancelledOrders: 24,
  deliveryRate: 73.1,
  profitMargin: 23.7,
  businessScore: 71,
};

const topProducts = [
  { name: "Sac Cuir Noir", revenue: 54200, profit: 16800, status: "scaling", orders: 143 },
  { name: "Montre Sport Pro", revenue: 38700, profit: 12400, status: "winning", orders: 97 },
  { name: "Ceinture Marron", revenue: 21500, profit: 7200, status: "testing", orders: 82 },
  { name: "Portefeuille Slim", revenue: 15600, profit: 4900, status: "winning", orders: 61 },
];

const statusColors: Record<string, string> = {
  scaling: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  winning: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  testing: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  dead: "text-rose-400 bg-rose-400/10 border-rose-400/20",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col">
      <TopBar title="Dashboard" />

      <div className="p-6 space-y-6">

        {/* KPI Grid */}
        <section>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard
              title="Revenue Today"
              value={formatCurrency(mockKPIs.revenueToday)}
              change={12.4}
              changeLabel="vs yesterday"
              icon={<DollarSign className="h-5 w-5" />}
              accent="violet"
              delay={0}
            />
            <MetricCard
              title="Monthly Revenue"
              value={formatCurrency(mockKPIs.revenueMonth)}
              change={8.2}
              changeLabel="vs last month"
              icon={<TrendingUp className="h-5 w-5" />}
              accent="violet"
              delay={0.05}
            />
            <MetricCard
              title="Net Profit"
              value={formatCurrency(mockKPIs.netProfit)}
              change={5.1}
              changeLabel="vs last month"
              icon={<ArrowUpRight className="h-5 w-5" />}
              accent="emerald"
              delay={0.1}
            />
            <MetricCard
              title="Profit Margin"
              value={formatPercent(mockKPIs.profitMargin)}
              change={1.3}
              changeLabel="vs last month"
              icon={<TrendingUp className="h-5 w-5" />}
              accent="emerald"
              delay={0.15}
            />
            <MetricCard
              title="Total Orders"
              value={mockKPIs.totalOrders.toString()}
              change={6.8}
              changeLabel="vs last month"
              icon={<ShoppingCart className="h-5 w-5" />}
              accent="violet"
              delay={0.2}
            />
            <MetricCard
              title="Delivery Rate"
              value={formatPercent(mockKPIs.deliveryRate)}
              change={-2.1}
              changeLabel="vs last week"
              icon={<Truck className="h-5 w-5" />}
              accent="amber"
              delay={0.25}
            />
            <MetricCard
              title="ROAS"
              value={`${mockKPIs.roas}x`}
              change={4.5}
              changeLabel="vs last month"
              icon={<Megaphone className="h-5 w-5" />}
              accent="violet"
              delay={0.3}
            />
            <MetricCard
              title="CPA"
              value={formatCurrency(mockKPIs.cpa)}
              change={-3.2}
              changeLabel="vs last month"
              icon={<Package className="h-5 w-5" />}
              accent="blue"
              delay={0.35}
            />
          </div>
        </section>

        {/* Order funnel strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-4 gap-3"
        >
          {[
            { label: "Received", value: mockKPIs.totalOrders, color: "text-slate-300" },
            { label: "Delivered", value: mockKPIs.deliveredOrders, color: "text-emerald-400" },
            { label: "Refused", value: mockKPIs.refusedOrders, color: "text-rose-400" },
            { label: "Cancelled", value: mockKPIs.cancelledOrders, color: "text-amber-400" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 text-center"
            >
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-slate-500 mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Charts row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="col-span-2"
          >
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-white">Revenue & Profit</CardTitle>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-violet-500" />
                      Revenue
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Profit
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <RevenueChart />
              </CardContent>
            </Card>
          </motion.div>

          {/* Business Score */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-white">Business Score</CardTitle>
              </CardHeader>
              <CardContent>
                <BusinessScore
                  score={mockKPIs.businessScore}
                  metrics={{
                    profitMargin: mockKPIs.profitMargin,
                    deliveryRate: mockKPIs.deliveryRate,
                    roas: mockKPIs.roas,
                    stockHealth: 82,
                  }}
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Orders Chart */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="col-span-1"
          >
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-white">Weekly Orders</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <OrdersChart />
                <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-violet-500/60" />Received</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" />Delivered</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500/70" />Refused</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Top Products */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-white">Top Products</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-0">
                {topProducts.map((product, i) => (
                  <div key={product.name}>
                    <div className="flex items-center justify-between py-2.5">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-600 w-4">{i + 1}</span>
                        <div>
                          <p className="text-sm font-medium text-white leading-none">{product.name}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{product.orders} orders</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-white">{formatCurrency(product.revenue)}</p>
                        <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-medium ${statusColors[product.status]}`}>
                          {product.status}
                        </span>
                      </div>
                    </div>
                    {i < topProducts.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-violet-400" />
                  <CardTitle className="text-sm font-semibold text-white">AI Insights</CardTitle>
                  <Badge variant="default" className="ml-auto text-[10px] px-1.5 py-0">4 alerts</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <AIInsights />
              </CardContent>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
