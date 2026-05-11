"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, Package, Plus, ArrowDown, ArrowUp, RefreshCw, Search } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const mockStock = [
  { id: "1", name: "Sac Cuir Noir", sku: "SCN-001", stock: 45, maxStock: 100, status: "scaling" },
  { id: "2", name: "Montre Sport Pro", sku: "MSP-002", stock: 12, maxStock: 50, status: "winning" },
  { id: "3", name: "Ceinture Marron", sku: "CM-003", stock: 88, maxStock: 150, status: "testing" },
  { id: "4", name: "Portefeuille Slim", sku: "PS-004", stock: 4, maxStock: 50, status: "winning" },
  { id: "5", name: "Lunettes Aviator", sku: "LA-005", stock: 0, maxStock: 30, status: "dead" },
  { id: "6", name: "Chapeau Fedora", sku: "CF-006", stock: 30, maxStock: 60, status: "idea" },
];

const mockMovements = [
  { id: "1", product: "Sac Cuir Noir", type: "out" as const, qty: 5, reason: "Orders delivered", date: "2026-05-11" },
  { id: "2", product: "Montre Sport Pro", type: "in" as const, qty: 20, reason: "Restock received", date: "2026-05-10" },
  { id: "3", product: "Portefeuille Slim", type: "out" as const, qty: 3, reason: "Orders delivered", date: "2026-05-10" },
  { id: "4", product: "Ceinture Marron", type: "adjustment" as const, qty: -2, reason: "Damaged goods", date: "2026-05-09" },
  { id: "5", product: "Sac Cuir Noir", type: "in" as const, qty: 50, reason: "New stock", date: "2026-05-08" },
];

function StockAdjustForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ product_id: "", type: "in", quantity: "", reason: "" });
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Stock Movement</DialogTitle>
        </DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Stock updated!"); onClose(); }} className="space-y-3 mt-2">
          <div className="space-y-1.5">
            <Label>Product</Label>
            <Select value={form.product_id} onValueChange={(v) => setForm({ ...form, product_id: v })}>
              <SelectTrigger><SelectValue placeholder="Select product" /></SelectTrigger>
              <SelectContent>
                {mockStock.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="in">Stock In</SelectItem>
                  <SelectItem value="out">Stock Out</SelectItem>
                  <SelectItem value="adjustment">Adjustment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Quantity</Label>
              <Input type="number" placeholder="0" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Reason</Label>
            <Input placeholder="e.g. New restock" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Movement</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function StockPage() {
  const [adjOpen, setAdjOpen] = useState(false);
  const [search, setSearch] = useState("");

  const lowStock = mockStock.filter((s) => s.stock <= 5 && s.stock > 0);
  const outOfStock = mockStock.filter((s) => s.stock === 0);

  const filtered = mockStock.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.sku.toLowerCase().includes(search.toLowerCase())
  );

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: "Out", color: "text-rose-400 bg-rose-400/10 border-rose-400/20" };
    if (stock <= 5) return { label: "Critical", color: "text-rose-400 bg-rose-400/10 border-rose-400/20" };
    if (stock <= 15) return { label: "Low", color: "text-amber-400 bg-amber-400/10 border-amber-400/20" };
    return { label: "OK", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" };
  };

  return (
    <div className="flex flex-col">
      <TopBar title="Stock" />
      <div className="p-6 space-y-5">
        <PageHeader title="Stock Management" description="Monitor inventory levels and track movements.">
          <Button onClick={() => setAdjOpen(true)}>
            <RefreshCw className="h-4 w-4" /> Adjust Stock
          </Button>
        </PageHeader>

        {/* Alerts */}
        {(lowStock.length > 0 || outOfStock.length > 0) && (
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-semibold text-amber-400">Stock Alerts</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {outOfStock.map((s) => (
                <span key={s.id} className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-400">
                  {s.name} — OUT OF STOCK
                </span>
              ))}
              {lowStock.map((s) => (
                <span key={s.id} className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400">
                  {s.name} — {s.stock} left
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Total Products", value: mockStock.length, color: "text-white" },
            { label: "In Stock", value: mockStock.filter((s) => s.stock > 15).length, color: "text-emerald-400" },
            { label: "Low Stock", value: lowStock.length, color: "text-amber-400" },
            { label: "Out of Stock", value: outOfStock.length, color: "text-rose-400" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 text-center"
            >
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-slate-500 mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>

        {/* Stock Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item, i) => {
            const pct = Math.round((item.stock / item.maxStock) * 100);
            const status = getStockStatus(item.stock);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                    <p className="text-xs text-slate-600">{item.sku}</p>
                  </div>
                  <span className={`text-[10px] font-medium rounded border px-2 py-0.5 ${status.color}`}>
                    {status.label}
                  </span>
                </div>
                <div className="mb-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-slate-500">Stock Level</span>
                    <span className="text-sm font-bold text-white">{item.stock} <span className="text-xs text-slate-600">/ {item.maxStock}</span></span>
                  </div>
                  <Progress value={pct} className={item.stock === 0 ? "[&>div]:bg-rose-500" : item.stock <= 5 ? "[&>div]:bg-amber-500" : ""} />
                </div>
                <p className="text-xs text-slate-600">{pct}% capacity</p>
              </motion.div>
            );
          })}
        </div>

        {/* Movement History */}
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white">Recent Movements</h3>
          </div>
          {mockMovements.map((m) => (
            <div key={m.id} className="flex items-center justify-between px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center gap-3">
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                  m.type === "in" ? "bg-emerald-500/15 text-emerald-400" :
                  m.type === "out" ? "bg-rose-500/15 text-rose-400" :
                  "bg-amber-500/15 text-amber-400"
                }`}>
                  {m.type === "in" ? <ArrowDown className="h-3.5 w-3.5" /> :
                   m.type === "out" ? <ArrowUp className="h-3.5 w-3.5" /> :
                   <RefreshCw className="h-3.5 w-3.5" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{m.product}</p>
                  <p className="text-xs text-slate-500">{m.reason}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${m.type === "in" ? "text-emerald-400" : m.type === "out" ? "text-rose-400" : "text-amber-400"}`}>
                  {m.type === "in" ? "+" : m.type === "out" ? "-" : ""}{Math.abs(m.qty)} units
                </p>
                <p className="text-xs text-slate-600">{m.date.slice(5)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <StockAdjustForm open={adjOpen} onClose={() => setAdjOpen(false)} />
    </div>
  );
}
