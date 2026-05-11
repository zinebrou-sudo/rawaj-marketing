"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { CampaignStatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Plus, Search, Megaphone, TrendingUp, DollarSign, Target,
  Edit2, Trash2, MoreHorizontal, Facebook
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatCurrency, calculateROAS, calculateCPA } from "@/lib/utils";
import { CAMPAIGN_PLATFORMS } from "@/lib/constants";
import { motion } from "framer-motion";
import type { CampaignPlatform } from "@/types";
import { toast } from "sonner";

interface MockCampaign {
  id: string;
  name: string;
  product: string;
  platform: CampaignPlatform;
  budget: number;
  amount_spent: number;
  revenue_generated: number;
  orders_generated: number;
  status: "active" | "paused" | "ended";
}

const mockCampaigns: MockCampaign[] = [
  { id: "1", name: "Sac Cuir — Scale Test", product: "Sac Cuir Noir", platform: "facebook", budget: 5000, amount_spent: 3200, revenue_generated: 11800, orders_generated: 89, status: "active" },
  { id: "2", name: "Montre Sport TikTok", product: "Montre Sport Pro", platform: "tiktok", budget: 3000, amount_spent: 2800, revenue_generated: 8400, orders_generated: 52, status: "active" },
  { id: "3", name: "Ceinture IG Stories", product: "Ceinture Marron", platform: "instagram", budget: 1500, amount_spent: 1500, revenue_generated: 2100, orders_generated: 28, status: "ended" },
  { id: "4", name: "Portefeuille FB Broad", product: "Portefeuille Slim", platform: "facebook", budget: 2000, amount_spent: 1800, revenue_generated: 1200, orders_generated: 18, status: "paused" },
  { id: "5", name: "Sac Google Shopping", product: "Sac Cuir Noir", platform: "google", budget: 2500, amount_spent: 1100, revenue_generated: 4200, orders_generated: 38, status: "active" },
];

const spendTrendData = [
  { day: "1", spend: 320, revenue: 980 },
  { day: "5", spend: 480, revenue: 1400 },
  { day: "10", spend: 560, revenue: 1800 },
  { day: "15", spend: 620, revenue: 2200 },
  { day: "20", spend: 740, revenue: 2600 },
  { day: "25", spend: 820, revenue: 3100 },
  { day: "30", spend: 950, revenue: 3600 },
];

const platformIcons: Record<CampaignPlatform, string> = {
  facebook: "📘",
  tiktok: "🎵",
  instagram: "📸",
  google: "🔍",
  snapchat: "👻",
  other: "📡",
};

const platformColors: Record<CampaignPlatform, string> = {
  facebook: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  tiktok: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  instagram: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  google: "text-green-400 bg-green-400/10 border-green-400/20",
  snapchat: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  other: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

function CampaignForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    name: "", product: "", platform: "facebook" as CampaignPlatform,
    budget: "", amount_spent: "", revenue_generated: "", orders_generated: "",
  });

  const roas = calculateROAS(parseFloat(form.revenue_generated || "0"), parseFloat(form.amount_spent || "0"));
  const cpa = calculateCPA(parseFloat(form.amount_spent || "0"), parseFloat(form.orders_generated || "0"));
  const profit = parseFloat(form.revenue_generated || "0") - parseFloat(form.amount_spent || "0");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Campaign</DialogTitle>
        </DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Campaign added!"); onClose(); }} className="space-y-3 mt-2">
          <div className="space-y-1.5">
            <Label>Campaign Name</Label>
            <Input placeholder="e.g. Sac Cuir Scale Test" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Platform</Label>
              <Select value={form.platform} onValueChange={(v) => setForm({ ...form, platform: v as CampaignPlatform })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CAMPAIGN_PLATFORMS.map((p) => (
                    <SelectItem key={p.value} value={p.value}>{p.icon} {p.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Budget (MAD)</Label>
              <Input type="number" placeholder="0" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Amount Spent</Label>
              <Input type="number" placeholder="0" value={form.amount_spent} onChange={(e) => setForm({ ...form, amount_spent: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Revenue Generated</Label>
              <Input type="number" placeholder="0" value={form.revenue_generated} onChange={(e) => setForm({ ...form, revenue_generated: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Orders Generated</Label>
              <Input type="number" placeholder="0" value={form.orders_generated} onChange={(e) => setForm({ ...form, orders_generated: e.target.value })} />
            </div>
          </div>

          {form.amount_spent && form.revenue_generated && (
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 grid grid-cols-3 gap-3 text-center text-xs">
              <div>
                <p className="text-slate-500 mb-0.5">ROAS</p>
                <p className={roas >= 2 ? "font-bold text-emerald-400" : "font-bold text-rose-400"}>{roas}x</p>
              </div>
              <div>
                <p className="text-slate-500 mb-0.5">CPA</p>
                <p className="font-bold text-white">{formatCurrency(cpa)}</p>
              </div>
              <div>
                <p className="text-slate-500 mb-0.5">Profit</p>
                <p className={profit >= 0 ? "font-bold text-emerald-400" : "font-bold text-rose-400"}>{formatCurrency(profit)}</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add Campaign</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function AdvertisingPage() {
  const [addOpen, setAddOpen] = useState(false);
  const [search, setSearch] = useState("");

  const enriched = mockCampaigns.map((c) => ({
    ...c,
    roas: calculateROAS(c.revenue_generated, c.amount_spent),
    cpa: calculateCPA(c.amount_spent, c.orders_generated),
    profit: c.revenue_generated - c.amount_spent,
    isProfit: c.revenue_generated > c.amount_spent * 1.5,
  }));

  const totalSpend = enriched.reduce((s, c) => s + c.amount_spent, 0);
  const totalRevenue = enriched.reduce((s, c) => s + c.revenue_generated, 0);
  const totalOrders = enriched.reduce((s, c) => s + c.orders_generated, 0);
  const avgROAS = calculateROAS(totalRevenue, totalSpend);
  const avgCPA = calculateCPA(totalSpend, totalOrders);

  const filtered = enriched.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <TopBar title="Advertising" />
      <div className="p-6 space-y-5">
        <PageHeader title="Advertising" description="Track all campaigns, ROAS, and ad performance.">
          <Button onClick={() => setAddOpen(true)}>
            <Plus className="h-4 w-4" /> Add Campaign
          </Button>
        </PageHeader>

        {/* Summary KPIs */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total Ad Spend", value: formatCurrency(totalSpend), accent: "rose" },
            { label: "Revenue Generated", value: formatCurrency(totalRevenue), accent: "emerald" },
            { label: "Average ROAS", value: `${avgROAS}x`, accent: avgROAS >= 2 ? "emerald" : "rose" },
            { label: "Average CPA", value: formatCurrency(avgCPA), accent: "violet" },
          ].map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4"
            >
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">{m.label}</p>
              <p className={`text-xl font-bold ${m.accent === "emerald" ? "text-emerald-400" : m.accent === "rose" ? "text-rose-400" : "text-white"}`}>
                {m.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Spend vs Revenue Chart */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Ad Spend vs Revenue (This Month)</CardTitle>
              <div className="flex gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500" />Spend</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-violet-500" />Revenue</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={spendTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip />
                <Area type="monotone" dataKey="spend" stroke="#f43f5e" strokeWidth={2} fill="url(#spendGrad)" dot={false} />
                <Area type="monotone" dataKey="revenue" stroke="#7c3aed" strokeWidth={2} fill="url(#revGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <Input placeholder="Search campaigns..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>

        {/* Campaigns Table */}
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] overflow-hidden">
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_auto] gap-4 px-4 py-2.5 border-b border-white/[0.06]">
            {["Campaign", "Platform", "Spend", "Revenue", "ROAS", "Status", ""].map((h) => (
              <span key={h} className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">{h}</span>
            ))}
          </div>
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr_auto] gap-4 px-4 py-3.5 border-b border-white/[0.04] hover:bg-white/[0.025] transition-colors items-center"
            >
              <div>
                <p className="text-sm font-medium text-white">{c.name}</p>
                <p className="text-xs text-slate-500">{c.product}</p>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-0.5 text-xs font-medium w-fit ${platformColors[c.platform]}`}>
                {platformIcons[c.platform]} {c.platform}
              </span>
              <span className="text-sm text-rose-400 font-medium">{formatCurrency(c.amount_spent)}</span>
              <span className="text-sm text-emerald-400 font-medium">{formatCurrency(c.revenue_generated)}</span>
              <span className={`text-sm font-bold ${c.roas >= 2 ? "text-emerald-400" : c.roas >= 1.5 ? "text-amber-400" : "text-rose-400"}`}>
                {c.roas}x
              </span>
              <CampaignStatusBadge isProfit={c.isProfit} roas={c.roas} />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Edit2 className="h-4 w-4" /> Edit</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-rose-400"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          ))}
        </div>
      </div>
      <CampaignForm open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
