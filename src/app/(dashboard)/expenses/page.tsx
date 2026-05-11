"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Plus, Receipt, Home, Wifi, Users, Zap, Monitor, Megaphone, Truck, Package, MoreHorizontal, Trash2, Edit2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatCurrency } from "@/lib/utils";
import { EXPENSE_TYPES } from "@/lib/constants";
import { motion } from "framer-motion";
import type { ExpenseCategory, ExpenseType } from "@/types";
import { toast } from "sonner";

const mockExpenses = [
  { id: "1", name: "Loyer Bureau", category: "fixed" as ExpenseCategory, type: "rent" as ExpenseType, amount: 3500, date: "2026-05-01", recurring: true },
  { id: "2", name: "Internet & Téléphone", category: "fixed" as ExpenseCategory, type: "internet" as ExpenseType, amount: 450, date: "2026-05-01", recurring: true },
  { id: "3", name: "Salaires", category: "fixed" as ExpenseCategory, type: "salaries" as ExpenseType, amount: 12000, date: "2026-05-01", recurring: true },
  { id: "4", name: "Électricité", category: "fixed" as ExpenseCategory, type: "electricity" as ExpenseType, amount: 800, date: "2026-05-01", recurring: true },
  { id: "5", name: "Outils SaaS", category: "fixed" as ExpenseCategory, type: "software" as ExpenseType, amount: 650, date: "2026-05-01", recurring: true },
  { id: "6", name: "Publicité Facebook", category: "variable" as ExpenseCategory, type: "advertising" as ExpenseType, amount: 18500, date: "2026-05-11", recurring: false },
  { id: "7", name: "Livraison", category: "variable" as ExpenseCategory, type: "delivery" as ExpenseType, amount: 6200, date: "2026-05-11", recurring: false },
  { id: "8", name: "Emballage", category: "variable" as ExpenseCategory, type: "packaging" as ExpenseType, amount: 1800, date: "2026-05-11", recurring: false },
];

const typeIcons: Record<ExpenseType, React.ReactNode> = {
  rent: <Home className="h-3.5 w-3.5" />,
  internet: <Wifi className="h-3.5 w-3.5" />,
  salaries: <Users className="h-3.5 w-3.5" />,
  electricity: <Zap className="h-3.5 w-3.5" />,
  software: <Monitor className="h-3.5 w-3.5" />,
  advertising: <Megaphone className="h-3.5 w-3.5" />,
  delivery: <Truck className="h-3.5 w-3.5" />,
  packaging: <Package className="h-3.5 w-3.5" />,
  other: <Receipt className="h-3.5 w-3.5" />,
};

const PIE_COLORS = ["#7c3aed", "#10b981", "#f59e0b", "#f43f5e", "#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4"];

function ExpenseForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    name: "", category: "fixed" as ExpenseCategory, type: "rent" as ExpenseType,
    amount: "", date: new Date().toISOString().split("T")[0], recurring: false,
  });

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader><DialogTitle>Add Expense</DialogTitle></DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Expense added!"); onClose(); }} className="space-y-3 mt-2">
          <div className="space-y-1.5">
            <Label>Name</Label>
            <Input placeholder="e.g. Loyer Bureau" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as ExpenseCategory })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">Fixed</SelectItem>
                  <SelectItem value="variable">Variable</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as ExpenseType })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {EXPENSE_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Amount (MAD)</Label>
              <Input type="number" placeholder="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
            <Label className="text-slate-300 cursor-pointer">Recurring Monthly</Label>
            <Switch checked={form.recurring} onCheckedChange={(v) => setForm({ ...form, recurring: v })} />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add Expense</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function ExpensesPage() {
  const [addOpen, setAddOpen] = useState(false);

  const fixed = mockExpenses.filter((e) => e.category === "fixed");
  const variable = mockExpenses.filter((e) => e.category === "variable");
  const totalFixed = fixed.reduce((s, e) => s + e.amount, 0);
  const totalVariable = variable.reduce((s, e) => s + e.amount, 0);
  const totalExpenses = totalFixed + totalVariable;

  const pieData = mockExpenses.map((e) => ({ name: e.name, value: e.amount }));

  const renderRow = (expense: typeof mockExpenses[0]) => (
    <div key={expense.id} className="flex items-center justify-between px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
          {typeIcons[expense.type]}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{expense.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-[10px] rounded border px-1.5 py-0.5 font-medium ${
              expense.category === "fixed"
                ? "text-blue-400 bg-blue-400/10 border-blue-400/20"
                : "text-orange-400 bg-orange-400/10 border-orange-400/20"
            }`}>{expense.category}</span>
            {expense.recurring && (
              <span className="text-[10px] text-slate-600">↻ monthly</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-white">{formatCurrency(expense.amount)}</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem><Edit2 className="h-4 w-4" /> Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-rose-400"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col">
      <TopBar title="Expenses" />
      <div className="p-6 space-y-5">
        <PageHeader title="Expenses" description="Track fixed and variable costs. All expenses feed into profit calculations.">
          <Button onClick={() => setAddOpen(true)}><Plus className="h-4 w-4" /> Add Expense</Button>
        </PageHeader>

        {/* KPI Row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Expenses", value: formatCurrency(totalExpenses), sub: "This month", color: "text-white" },
            { label: "Fixed Costs", value: formatCurrency(totalFixed), sub: `${fixed.length} recurring items`, color: "text-blue-400" },
            { label: "Variable Costs", value: formatCurrency(totalVariable), sub: `${variable.length} items`, color: "text-orange-400" },
          ].map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{m.label}</p>
              <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
              <p className="text-xs text-slate-600 mt-0.5">{m.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* List */}
          <div className="col-span-2">
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All ({mockExpenses.length})</TabsTrigger>
                <TabsTrigger value="fixed">Fixed ({fixed.length})</TabsTrigger>
                <TabsTrigger value="variable">Variable ({variable.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] overflow-hidden">
                  {mockExpenses.map(renderRow)}
                </div>
              </TabsContent>
              <TabsContent value="fixed">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] overflow-hidden">
                  {fixed.map(renderRow)}
                </div>
              </TabsContent>
              <TabsContent value="variable">
                <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] overflow-hidden">
                  {variable.map(renderRow)}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Pie Chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="45%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [formatCurrency(value), "Amount"]}
                    contentStyle={{ background: "#0f0f1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" }}
                    labelStyle={{ color: "#94a3b8" }}
                    itemStyle={{ color: "#e2e8f0" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 border-t border-white/[0.06] pt-3 flex items-center justify-between">
                <div className="text-center">
                  <p className="text-xs text-slate-500">Fixed</p>
                  <p className="text-sm font-semibold text-blue-400">{Math.round((totalFixed / totalExpenses) * 100)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500">Variable</p>
                  <p className="text-sm font-semibold text-orange-400">{Math.round((totalVariable / totalExpenses) * 100)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <ExpenseForm open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
