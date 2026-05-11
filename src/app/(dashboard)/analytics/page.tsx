"use client";

import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { BusinessScore } from "@/components/dashboard/BusinessScore";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { Sparkles, TrendingUp, TrendingDown, DollarSign, Target, BarChart3 } from "lucide-react";
import { formatCurrency, formatPercent, calculateROAS } from "@/lib/utils";
import { motion } from "framer-motion";

const monthlyData = [
  { month: "Jan", revenue: 145000, expenses: 58000, profit: 87000, orders: 312 },
  { month: "Feb", revenue: 162000, expenses: 62000, profit: 100000, orders: 358 },
  { month: "Mar", revenue: 189000, expenses: 71000, profit: 118000, orders: 421 },
  { month: "Apr", revenue: 203000, expenses: 78000, profit: 125000, orders: 445 },
  { month: "May", revenue: 287500, expenses: 84000, profit: 203500, orders: 578 },
];

const productPerfData = [
  { name: "Sac Cuir", revenue: 54200, profit: 16800, roas: 3.2, orders: 143 },
  { name: "Montre Pro", revenue: 38700, profit: 12400, roas: 2.8, orders: 97 },
  { name: "Ceinture", revenue: 21500, profit: 7200, roas: 1.9, orders: 82 },
  { name: "Portefeuille", revenue: 15600, profit: 4900, roas: 2.1, orders: 61 },
  { name: "Chapeau", revenue: 8800, profit: 2400, roas: 1.5, orders: 32 },
];

const deliveryTrendData = [
  { week: "W1", rate: 68.4 }, { week: "W2", rate: 72.1 }, { week: "W3", rate: 69.8 },
  { week: "W4", rate: 75.3 }, { week: "W5", rate: 73.1 }, { week: "W6", rate: 77.2 },
  { week: "W7", rate: 74.6 }, { week: "W8", rate: 78.9 },
];

const platformROASData = [
  { platform: "Facebook", roas: 2.8, spend: 18500 },
  { platform: "TikTok", roas: 3.2, spend: 8200 },
  { platform: "Google", roas: 2.1, spend: 5400 },
  { platform: "Instagram", roas: 1.6, spend: 3200 },
];

const PIE_COLORS = ["#7c3aed", "#10b981", "#3b82f6", "#f59e0b", "#f43f5e"];

const totalRevenue = monthlyData[monthlyData.length - 1].revenue;
const totalExpenses = monthlyData[monthlyData.length - 1].expenses;
const totalProfit = totalRevenue - totalExpenses;
const profitMargin = (totalProfit / totalRevenue) * 100;

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col">
      <TopBar title="Analytics" />
      <div className="p-6 space-y-5">
        <PageHeader title="Analytics Engine" description="Deep business intelligence. Every metric calculated automatically." />

        {/* Top KPIs */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Monthly Revenue", value: formatCurrency(totalRevenue), change: "+12.4%", positive: true, icon: <DollarSign className="h-4 w-4" /> },
            { label: "Net Profit", value: formatCurrency(totalProfit), change: "+18.7%", positive: true, icon: <TrendingUp className="h-4 w-4" /> },
            { label: "Profit Margin", value: formatPercent(profitMargin), change: "+2.1%", positive: true, icon: <Target className="h-4 w-4" /> },
            { label: "Total Ad Spend", value: formatCurrency(35300), change: "+8.2%", positive: false, icon: <BarChart3 className="h-4 w-4" /> },
          ].map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500 uppercase tracking-wider">{m.label}</p>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
                  {m.icon}
                </div>
              </div>
              <p className="text-xl font-bold text-white">{m.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {m.positive ? <TrendingUp className="h-3 w-3 text-emerald-400" /> : <TrendingDown className="h-3 w-3 text-rose-400" />}
                <span className={`text-xs font-medium ${m.positive ? "text-emerald-400" : "text-rose-400"}`}>{m.change}</span>
                <span className="text-xs text-slate-600">vs last month</span>
              </div>
            </motion.div>
          ))}
        </div>

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="advertising">Advertising</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-3 gap-4">
              {/* Revenue vs Expenses */}
              <Card className="col-span-2">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">Revenue vs Expenses vs Profit</CardTitle>
                    <div className="flex gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-violet-500" />Revenue</span>
                      <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500" />Expenses</span>
                      <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" />Profit</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="expG" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="proG" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                      <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }} labelStyle={{ color: "#94a3b8" }} itemStyle={{ color: "#e2e8f0" }} />
                      <Area type="monotone" dataKey="revenue" stroke="#7c3aed" strokeWidth={2} fill="url(#revG)" dot={false} />
                      <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expG)" dot={false} />
                      <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#proG)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Business Score */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Business Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <BusinessScore
                    score={71}
                    metrics={{ profitMargin: 23.7, deliveryRate: 73.1, roas: 2.8, stockHealth: 82 }}
                  />
                </CardContent>
              </Card>

              {/* Delivery Rate Trend */}
              <Card className="col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Delivery Rate Trend (8 Weeks)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={160}>
                    <LineChart data={deliveryTrendData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="week" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[60, 85]} tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                      <Tooltip formatter={(v: number) => [`${v}%`, "Delivery Rate"]} contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }} labelStyle={{ color: "#94a3b8" }} itemStyle={{ color: "#10b981" }} />
                      <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: "#10b981", strokeWidth: 0 }} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Orders */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Monthly Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={160}>
                    <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }} barSize={16}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                      <XAxis dataKey="month" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }} labelStyle={{ color: "#94a3b8" }} itemStyle={{ color: "#8b5cf6" }} />
                      <Bar dataKey="orders" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Revenue by Product</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={productPerfData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 0 }} barSize={12}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                      <XAxis type="number" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                      <YAxis type="category" dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} width={75} />
                      <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }} labelStyle={{ color: "#94a3b8" }} itemStyle={{ color: "#e2e8f0" }} />
                      <Bar dataKey="revenue" fill="#7c3aed" radius={[0, 6, 6, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Product ROAS Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mt-2">
                    {productPerfData.map((p) => (
                      <div key={p.name}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-slate-300">{p.name}</span>
                          <span className={`text-sm font-bold ${p.roas >= 2.5 ? "text-emerald-400" : p.roas >= 2 ? "text-amber-400" : "text-rose-400"}`}>
                            {p.roas}x
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${(p.roas / 4) * 100}%`,
                              background: p.roas >= 2.5 ? "#10b981" : p.roas >= 2 ? "#f59e0b" : "#f43f5e"
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                    <p className="text-xs text-slate-500 mb-0.5">Best Performer</p>
                    <p className="text-sm font-semibold text-emerald-400">Sac Cuir Noir — 3.2x ROAS</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Advertising Tab */}
          <TabsContent value="advertising">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">ROAS by Platform</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mt-2">
                    {platformROASData.map((p) => (
                      <div key={p.platform}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm text-slate-300">{p.platform}</span>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span>Spend: {formatCurrency(p.spend)}</span>
                            <span className={`font-bold text-sm ${p.roas >= 2.5 ? "text-emerald-400" : p.roas >= 2 ? "text-amber-400" : "text-rose-400"}`}>
                              {p.roas}x
                            </span>
                          </div>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${(p.roas / 4) * 100}%`,
                              background: p.roas >= 2.5 ? "#10b981" : p.roas >= 2 ? "#f59e0b" : "#f43f5e"
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Spend Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={platformROASData} cx="50%" cy="45%" outerRadius={75} paddingAngle={3} dataKey="spend">
                        {platformROASData.map((_, index) => (
                          <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: number) => [formatCurrency(v), "Spend"]} contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }} labelStyle={{ color: "#94a3b8" }} itemStyle={{ color: "#e2e8f0" }} />
                      <Legend wrapperStyle={{ fontSize: "11px", color: "#64748b" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="insights">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-violet-400" />
                    <CardTitle className="text-sm">AI Business Insights</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <AIInsights />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Business Health Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <BusinessScore
                    score={71}
                    metrics={{ profitMargin: 23.7, deliveryRate: 73.1, roas: 2.8, stockHealth: 82 }}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
