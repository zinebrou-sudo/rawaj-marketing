"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const mockData = [
  { day: "Mon", received: 45, delivered: 32, refused: 8 },
  { day: "Tue", received: 52, delivered: 38, refused: 10 },
  { day: "Wed", received: 38, delivered: 28, refused: 7 },
  { day: "Thu", received: 67, delivered: 51, refused: 12 },
  { day: "Fri", received: 78, delivered: 60, refused: 14 },
  { day: "Sat", received: 92, delivered: 72, refused: 16 },
  { day: "Sun", received: 55, delivered: 42, refused: 9 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0f0f1a] p-3 shadow-xl text-xs">
        <p className="text-slate-400 mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.dataKey} className="flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full" style={{ background: entry.fill }} />
            <span className="text-slate-400 capitalize">{entry.dataKey}:</span>
            <span className="text-white font-medium">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function OrdersChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={mockData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={8} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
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
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
        <Bar dataKey="received" fill="rgba(124, 58, 237, 0.5)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="delivered" fill="#10b981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="refused" fill="rgba(244, 63, 94, 0.6)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
