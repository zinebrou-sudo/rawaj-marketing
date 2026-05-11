"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "@/lib/utils";

const mockData = [
  { day: "1", revenue: 4200, profit: 1400, adSpend: 800 },
  { day: "3", revenue: 3800, profit: 1100, adSpend: 750 },
  { day: "5", revenue: 5600, profit: 1900, adSpend: 1000 },
  { day: "7", revenue: 4900, profit: 1600, adSpend: 850 },
  { day: "9", revenue: 6800, profit: 2400, adSpend: 1200 },
  { day: "11", revenue: 7200, profit: 2700, adSpend: 1300 },
  { day: "13", revenue: 5400, profit: 1800, adSpend: 900 },
  { day: "15", revenue: 8100, profit: 3100, adSpend: 1500 },
  { day: "17", revenue: 7600, profit: 2900, adSpend: 1400 },
  { day: "19", revenue: 9200, profit: 3600, adSpend: 1700 },
  { day: "21", revenue: 8700, profit: 3300, adSpend: 1600 },
  { day: "23", revenue: 10400, profit: 4100, adSpend: 1900 },
  { day: "25", revenue: 9800, profit: 3800, adSpend: 1800 },
  { day: "27", revenue: 11200, profit: 4500, adSpend: 2000 },
  { day: "29", revenue: 10600, profit: 4200, adSpend: 1900 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0f0f1a] p-3 shadow-xl text-xs">
        <p className="text-slate-400 mb-2">Day {label}</p>
        {payload.map((entry: any) => (
          <div key={entry.dataKey} className="flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-slate-400 capitalize">{entry.dataKey}:</span>
            <span className="text-white font-medium">{formatCurrency(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={mockData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis
          dataKey="day"
          tick={{ fill: "#475569", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#475569", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#7c3aed"
          strokeWidth={2}
          fill="url(#revenueGrad)"
          dot={false}
          activeDot={{ r: 4, fill: "#7c3aed", strokeWidth: 0 }}
        />
        <Area
          type="monotone"
          dataKey="profit"
          stroke="#10b981"
          strokeWidth={2}
          fill="url(#profitGrad)"
          dot={false}
          activeDot={{ r: 4, fill: "#10b981", strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
