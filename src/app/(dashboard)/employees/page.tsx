"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Users, DollarSign, Shield, UserCheck, MoreHorizontal, Edit2, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";
import type { UserRole } from "@/types";
import { toast } from "sonner";

const mockEmployees = [
  { id: "1", full_name: "Youssef Benali", role: "admin" as UserRole, salary: 8000, start_date: "2024-01-01", status: "active" as const },
  { id: "2", full_name: "Sara Alami", role: "manager" as UserRole, salary: 5500, start_date: "2024-03-15", status: "active" as const },
  { id: "3", full_name: "Karim Tahiri", role: "employee" as UserRole, salary: 3500, start_date: "2024-06-01", status: "active" as const },
  { id: "4", full_name: "Nadia Fassi", role: "employee" as UserRole, salary: 3200, start_date: "2025-01-10", status: "active" as const },
];

const roleConfig: Record<UserRole, { label: string; color: string; icon: React.ReactNode }> = {
  admin: { label: "Admin", color: "text-violet-400 bg-violet-400/10 border-violet-400/20", icon: <Shield className="h-3.5 w-3.5" /> },
  manager: { label: "Manager", color: "text-blue-400 bg-blue-400/10 border-blue-400/20", icon: <UserCheck className="h-3.5 w-3.5" /> },
  employee: { label: "Employee", color: "text-slate-400 bg-slate-400/10 border-slate-400/20", icon: <Users className="h-3.5 w-3.5" /> },
};

const rolePermissions: Record<UserRole, string[]> = {
  admin: ["Full access", "All modules", "User management", "Financial data"],
  manager: ["Business data", "Products", "Advertising", "Orders", "Stock", "Expenses"],
  employee: ["Dashboard view", "Orders", "Stock view"],
};

function EmployeeForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    full_name: "", role: "employee" as UserRole, salary: "", start_date: "", email: "",
  });

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader><DialogTitle>Add Employee</DialogTitle></DialogHeader>
        <form onSubmit={(e) => { e.preventDefault(); toast.success("Employee added!"); onClose(); }} className="space-y-3 mt-2">
          <div className="space-y-1.5">
            <Label>Full Name</Label>
            <Input placeholder="Youssef Benali" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
          </div>
          <div className="space-y-1.5">
            <Label>Email (for platform access)</Label>
            <Input type="email" placeholder="youssef@rawaj.ma" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Select value={form.role} onValueChange={(v) => setForm({ ...form, role: v as UserRole })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="employee">Employee</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Monthly Salary (MAD)</Label>
              <Input type="number" placeholder="0" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Start Date</Label>
            <Input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
          </div>

          {/* Permissions preview */}
          {form.role && (
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
              <p className="text-xs text-slate-500 mb-2">Permissions for {form.role}</p>
              <div className="flex flex-wrap gap-1.5">
                {rolePermissions[form.role].map((p) => (
                  <span key={p} className="text-[10px] rounded border border-white/10 bg-white/5 px-2 py-0.5 text-slate-400">{p}</span>
                ))}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add Employee</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function EmployeesPage() {
  const [addOpen, setAddOpen] = useState(false);
  const totalSalaries = mockEmployees.reduce((s, e) => s + e.salary, 0);

  return (
    <div className="flex flex-col">
      <TopBar title="Employees" />
      <div className="p-6 space-y-5">
        <PageHeader title="Employees" description="Manage team members, roles, and salaries. Salaries auto-feed into expense calculations.">
          <Button onClick={() => setAddOpen(true)}><Plus className="h-4 w-4" /> Add Employee</Button>
        </PageHeader>

        {/* KPIs */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Employees", value: mockEmployees.length, color: "text-white" },
            { label: "Monthly Payroll", value: formatCurrency(totalSalaries), color: "text-violet-400" },
            { label: "Active", value: mockEmployees.filter((e) => e.status === "active").length, color: "text-emerald-400" },
          ].map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{m.label}</p>
              <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Employee Cards */}
        <div className="grid grid-cols-2 gap-4">
          {mockEmployees.map((emp, i) => {
            const role = roleConfig[emp.role];
            const initials = emp.full_name.split(" ").map((n) => n[0]).join("").slice(0, 2);

            return (
              <motion.div key={emp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 hover:border-violet-500/20 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="text-sm font-semibold">{initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-white text-sm">{emp.full_name}</p>
                      <p className="text-xs text-slate-500">Since {emp.start_date.slice(0, 7)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-medium ${role.color}`}>
                      {role.icon} {role.label}
                    </span>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><Edit2 className="h-4 w-4" /> Edit</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-rose-400"><Trash2 className="h-4 w-4" /> Remove</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <div>
                    <p className="text-xs text-slate-500">Monthly Salary</p>
                    <p className="text-sm font-bold text-white">{formatCurrency(emp.salary)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 text-right mb-1">Permissions</p>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {rolePermissions[emp.role].slice(0, 2).map((p) => (
                        <span key={p} className="text-[10px] rounded border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 text-slate-500">{p}</span>
                      ))}
                      {rolePermissions[emp.role].length > 2 && (
                        <span className="text-[10px] text-slate-600">+{rolePermissions[emp.role].length - 2}</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Payroll Summary */}
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
          <h3 className="text-sm font-semibold text-white mb-3">Payroll Summary</h3>
          <div className="space-y-2.5">
            {mockEmployees.map((emp) => (
              <div key={emp.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-[10px]">
                      {emp.full_name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-slate-300">{emp.full_name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] rounded border px-1.5 py-0.5 ${roleConfig[emp.role].color}`}>
                    {roleConfig[emp.role].label}
                  </span>
                  <span className="text-sm font-semibold text-white">{formatCurrency(emp.salary)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Total Payroll</span>
            <span className="text-base font-bold text-violet-400">{formatCurrency(totalSalaries)}</span>
          </div>
        </div>
      </div>
      <EmployeeForm open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
