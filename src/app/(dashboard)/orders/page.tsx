"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import { Plus, ShoppingCart, Truck, XCircle, RotateCcw, TrendingUp, TrendingDown } from "lucide-react";
import { formatCurrency, formatPercent, calculateDeliveryRate, todayISO } from "@/lib/utils";
import { motion } from "framer-motion";
import { toast } from "sonner";

const mockOrders = [
  { id: "1", date: "2026-05-11", orders_received: 92, orders_confirmed: 78, orders_delivered: 67, orders_refused: 16, orders_cancelled: 9 },
  { id: "2", date: "2026-05-10", orders_received: 78, orders_confirmed: 65, orders_delivered: 55, orders_refused: 14, orders_cancelled: 9 },
  { id: "3", date: "2026-05-09", orders_received: 65, orders_confirmed: 54, orders_delivered: 46, orders_refused: 10, orders_cancelled: 8 },
  { id: "4", date: "2026-05-08", orders_received: 88, orders_confirmed: 74, orders_delivered: 63, orders_refused: 15, orders_cancelled: 10 },
  { id: "5", date: "2026-05-07", orders_received: 103, orders_confirmed: 87, orders_delivered: 75, orders_refused: 18, orders_cancelled: 10 },
  { id: "6", date: "2026-05-06", orders_received: 94, orders_confirmed: 79, orders_delivered: 68, orders_refused: 16, orders_cancelled: 11 },
  { id: "7", date: "2026-05-05", orders_received: 71, orders_confirmed: 59, orders_delivered: 51, orders_refused: 12, orders_cancelled: 8 },
];

const trendData = mockOrders.slice().reverse().map((o) => ({
  date: o.date.slice(5),
  received: o.orders_received,
  delivered: o.orders_delivered,
  refused: o.orders_refused,
  deliveryRate: parseFloat(calculateDeliveryRate(o.orders_delivered, o.orders_received).toFixed(1)),
}));

function LogOrderForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    date: todayISO(),
    orders_received: "",
    orders_confirmed: "",
    orders_delivered: "",
    orders_refused: "",
    orders_cancelled: "",
    notes: "",
  });

  const deliveryRate = calculateDeliveryRate(
    parseFloat(form.orders_delivered || "0"),
    parseFloat(form.orders_received || "0")
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Log Daily Orders</DialogTitle>
        </DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Orders logged!"); onClose(); }} className="space-y-3 mt-2">
          <div className="space-y-1.5">
            <Label>Date</Label>
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: "orders_received", label: "Received" },
              { key: "orders_confirmed", label: "Confirmed" },
              { key: "orders_delivered", label: "Delivered" },
              { key: "orders_refused", label: "Refused" },
              { key: "orders_cancelled", label: "Cancelled" },
            ].map((field) => (
              <div key={field.key} className="space-y-1.5">
                <Label>{field.label}</Label>
                <Input
                  type="number"
                  placeholder="0"
                  min="0"
                  value={(form as any)[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                />
              </div>
            ))}
          </div>

          {form.orders_received && form.orders_delivered && (
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-center">
              <p className="text-xs text-slate-500 mb-0.5">Delivery Rate</p>
              <p className={`text-xl font-bold ${deliveryRate >= 70 ? "text-emerald-400" : "text-amber-400"}`}>
                {formatPercent(deliveryRate)}
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            <Label>Notes (optional)</Label>
            <Input placeholder="Any observations..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">Log Orders</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function OrdersPage() {
  const [logOpen, setLogOpen] = useState(false);
  const today = mockOrders[0];
  const todayDeliveryRate = calculateDeliveryRate(today.orders_delivered, today.orders_received);
  const todayRefusalRate = (today.orders_refused / today.orders_received) * 100;

  const totalThisWeek = {
    received: mockOrders.reduce((s, o) => s + o.orders_received, 0),
    delivered: mockOrders.reduce((s, o) => s + o.orders_delivered, 0),
    refused: mockOrders.reduce((s, o) => s + o.orders_refused, 0),
  };
  const weekDeliveryRate = calculateDeliveryRate(totalThisWeek.delivered, totalThisWeek.received);

  return (
    <div className="flex flex-col">
      <TopBar title="Daily Orders" />
      <div className="p-6 space-y-5">
        <PageHeader title="Daily Orders" description="Track order performance metrics without customer-level data.">
          <Button onClick={() => setLogOpen(true)}>
            <Plus className="h-4 w-4" /> Log Today
          </Button>
        </PageHeader>

        {/* Today's snapshot */}
        <div className="rounded-2xl border border-violet-500/15 bg-violet-500/[0.04] p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Today's Performance</p>
              <p className="text-sm font-medium text-white mt-0.5">May 11, 2026</p>
            </div>
            <div className="text-right">
              <p className={`text-2xl font-bold ${todayDeliveryRate >= 70 ? "text-emerald-400" : "text-amber-400"}`}>
                {formatPercent(todayDeliveryRate)}
              </p>
              <p className="text-xs text-slate-500">Delivery Rate</p>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {[
              { label: "Received", value: today.orders_received, color: "text-slate-200" },
              { label: "Confirmed", value: today.orders_confirmed, color: "text-blue-400" },
              { label: "Delivered", value: today.orders_delivered, color: "text-emerald-400" },
              { label: "Refused", value: today.orders_refused, color: "text-rose-400" },
              { label: "Cancelled", value: today.orders_cancelled, color: "text-amber-400" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/[0.03] border border-white/[0.04] p-3 text-center">
                <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
                <p className="text-[10px] text-slate-600 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly KPIs */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">This Week — Orders</p>
            <p className="text-2xl font-bold text-white">{totalThisWeek.received}</p>
            <div className="flex items-center gap-2 mt-1 text-xs">
              <span className="text-emerald-400">{totalThisWeek.delivered} delivered</span>
              <span className="text-slate-600">·</span>
              <span className="text-rose-400">{totalThisWeek.refused} refused</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Weekly Delivery Rate</p>
            <p className={`text-2xl font-bold ${weekDeliveryRate >= 70 ? "text-emerald-400" : "text-amber-400"}`}>
              {formatPercent(weekDeliveryRate)}
            </p>
            <div className="flex items-center gap-1 mt-1">
              {weekDeliveryRate >= 70 ? (
                <TrendingUp className="h-3 w-3 text-emerald-400" />
              ) : (
                <TrendingDown className="h-3 w-3 text-amber-400" />
              )}
              <span className="text-xs text-slate-500">Target: 75%</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Refusal Rate</p>
            <p className="text-2xl font-bold text-rose-400">{formatPercent(todayRefusalRate)}</p>
            <p className="text-xs text-slate-500 mt-1">Today vs 20% target</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Order Volume Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={trendData} barSize={10} barGap={2} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="received" fill="rgba(124,58,237,0.5)" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="delivered" fill="#10b981" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="refused" fill="rgba(244,63,94,0.6)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Delivery Rate Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="drGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[50, 100]} tick={{ fill: "#475569", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="deliveryRate" stroke="#10b981" strokeWidth={2} fill="url(#drGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* History Table */}
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white">Order History</h3>
          </div>
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-4 px-4 py-2 border-b border-white/[0.06]">
            {["Date", "Received", "Confirmed", "Delivered", "Refused", "Cancelled", "Rate"].map((h) => (
              <span key={h} className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">{h}</span>
            ))}
          </div>
          {mockOrders.map((o, i) => {
            const rate = calculateDeliveryRate(o.orders_delivered, o.orders_received);
            return (
              <div
                key={o.id}
                className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr_1fr] gap-4 px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors items-center text-sm"
              >
                <span className="text-slate-400">{o.date.slice(5)}</span>
                <span className="text-slate-300">{o.orders_received}</span>
                <span className="text-blue-400">{o.orders_confirmed}</span>
                <span className="text-emerald-400 font-medium">{o.orders_delivered}</span>
                <span className="text-rose-400">{o.orders_refused}</span>
                <span className="text-amber-400">{o.orders_cancelled}</span>
                <span className={`font-semibold ${rate >= 70 ? "text-emerald-400" : "text-amber-400"}`}>
                  {formatPercent(rate)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <LogOrderForm open={logOpen} onClose={() => setLogOpen(false)} />
    </div>
  );
}
