"use client";

import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  Package,
  TrendingUp,
  DollarSign,
  Filter,
  MoreHorizontal,
  Edit2,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { motion } from "framer-motion";
import type { Product, ProductStatus } from "@/types";
import { PRODUCT_STATUSES } from "@/lib/constants";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mockProducts: Product[] = [
  { id: "1", name: "Sac Cuir Noir", image_url: null, sku: "SCN-001", total_cost: 120, selling_price: 380, stock_quantity: 45, status: "scaling", created_at: "", updated_at: "" },
  { id: "2", name: "Montre Sport Pro", image_url: null, sku: "MSP-002", total_cost: 280, selling_price: 750, stock_quantity: 12, status: "winning", created_at: "", updated_at: "" },
  { id: "3", name: "Ceinture Marron", image_url: null, sku: "CM-003", total_cost: 45, selling_price: 130, stock_quantity: 88, status: "testing", created_at: "", updated_at: "" },
  { id: "4", name: "Portefeuille Slim", image_url: null, sku: "PS-004", total_cost: 60, selling_price: 180, stock_quantity: 4, status: "winning", created_at: "", updated_at: "" },
  { id: "5", name: "Lunettes Aviator", image_url: null, sku: "LA-005", total_cost: 35, selling_price: 95, stock_quantity: 0, status: "dead", created_at: "", updated_at: "" },
  { id: "6", name: "Chapeau Fedora", image_url: null, sku: "CF-006", total_cost: 80, selling_price: 220, stock_quantity: 30, status: "idea", created_at: "", updated_at: "" },
];

const statusFilterItems: { value: ProductStatus | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  ...PRODUCT_STATUSES.map((s) => ({ value: s.value, label: s.label })),
];

function ProductForm({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product?: Product;
}) {
  const [form, setForm] = useState({
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    total_cost: product?.total_cost?.toString() ?? "",
    selling_price: product?.selling_price?.toString() ?? "",
    stock_quantity: product?.stock_quantity?.toString() ?? "",
    status: product?.status ?? "idea" as ProductStatus,
  });

  const profit = parseFloat(form.selling_price || "0") - parseFloat(form.total_cost || "0");
  const margin = form.selling_price ? (profit / parseFloat(form.selling_price)) * 100 : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(product ? "Product updated!" : "Product created!");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Add New Product"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 space-y-1.5">
              <Label>Product Name</Label>
              <Input
                placeholder="e.g. Sac Cuir Noir"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label>SKU (optional)</Label>
              <Input
                placeholder="SCN-001"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => setForm({ ...form, status: v as ProductStatus })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRODUCT_STATUSES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Total Cost (MAD)</Label>
              <Input
                type="number"
                placeholder="0"
                value={form.total_cost}
                onChange={(e) => setForm({ ...form, total_cost: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label>Selling Price (MAD)</Label>
              <Input
                type="number"
                placeholder="0"
                value={form.selling_price}
                onChange={(e) => setForm({ ...form, selling_price: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label>Stock Quantity</Label>
              <Input
                type="number"
                placeholder="0"
                value={form.stock_quantity}
                onChange={(e) => setForm({ ...form, stock_quantity: e.target.value })}
              />
            </div>
          </div>

          {/* Live profit preview */}
          {form.total_cost && form.selling_price && (
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 flex items-center justify-between text-sm">
              <span className="text-slate-400">Expected Profit</span>
              <div className="flex items-center gap-3">
                <span className={profit >= 0 ? "text-emerald-400 font-semibold" : "text-rose-400 font-semibold"}>
                  {formatCurrency(profit)}
                </span>
                <span className="text-slate-500 text-xs">{formatPercent(margin)} margin</span>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 mt-2">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">{product ? "Save Changes" : "Add Product"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProductStatus | "all">("all");
  const [addOpen, setAddOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | undefined>();

  const filtered = mockProducts.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const summaryMetrics = [
    { label: "Total Products", value: mockProducts.length.toString(), icon: Package, accent: "violet" as const },
    { label: "Active (Testing+)", value: mockProducts.filter(p => ["testing","winning","scaling"].includes(p.status)).length.toString(), icon: TrendingUp, accent: "emerald" as const },
    { label: "Low Stock", value: mockProducts.filter(p => p.stock_quantity <= 5).length.toString(), icon: AlertTriangle, accent: "amber" as const },
    { label: "Avg. Margin", value: formatPercent(mockProducts.reduce((sum, p) => sum + ((p.selling_price - p.total_cost) / p.selling_price) * 100, 0) / mockProducts.length), icon: DollarSign, accent: "violet" as const },
  ];

  return (
    <div className="flex flex-col">
      <TopBar title="Products" />
      <div className="p-6 space-y-5">
        <PageHeader
          title="Products"
          description="Track your product catalog, profit margins, and status lifecycle."
        >
          <Button onClick={() => setAddOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </PageHeader>

        {/* Summary */}
        <div className="grid grid-cols-4 gap-3">
          {summaryMetrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{m.value}</p>
                  <p className="text-xs text-slate-500">{m.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-1.5">
            {statusFilterItems.map((item) => (
              <button
                key={item.value}
                onClick={() => setStatusFilter(item.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  statusFilter === item.value
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                    : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.05]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product, i) => {
            const profit = product.selling_price - product.total_cost;
            const margin = (profit / product.selling_price) * 100;
            const isLowStock = product.stock_quantity <= 5;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 hover:border-violet-500/20 hover:bg-white/[0.04] transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-white text-sm leading-none">{product.name}</h3>
                    {product.sku && <p className="text-xs text-slate-600 mt-1">{product.sku}</p>}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <StatusBadge status={product.status} />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setEditProduct(product)}>
                          <Edit2 className="h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-rose-400 focus:text-rose-300">
                          <Trash2 className="h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.04] p-2.5">
                    <p className="text-[10px] text-slate-600 mb-1">Cost → Price</p>
                    <p className="text-xs font-medium text-slate-300">
                      {formatCurrency(product.total_cost)} → {formatCurrency(product.selling_price)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.04] p-2.5">
                    <p className="text-[10px] text-slate-600 mb-1">Profit / Margin</p>
                    <p className="text-xs font-semibold text-emerald-400">
                      +{formatCurrency(profit)} · {formatPercent(margin)}
                    </p>
                  </div>
                </div>

                {/* Stock bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Package className="h-3.5 w-3.5 text-slate-600" />
                    <span className={`text-xs font-medium ${isLowStock ? "text-amber-400" : "text-slate-400"}`}>
                      {product.stock_quantity} units
                    </span>
                    {isLowStock && (
                      <span className="text-[10px] text-amber-500 border border-amber-500/30 bg-amber-500/10 rounded px-1">
                        LOW
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package className="h-10 w-10 text-slate-700 mb-3" />
            <p className="text-slate-400 font-medium">No products found</p>
            <p className="text-slate-600 text-sm mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>

      <ProductForm open={addOpen} onClose={() => setAddOpen(false)} />
      <ProductForm open={!!editProduct} onClose={() => setEditProduct(undefined)} product={editProduct} />
    </div>
  );
}
