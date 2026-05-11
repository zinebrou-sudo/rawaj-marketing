import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07070f]">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-60 -left-60 h-[500px] w-[500px] rounded-full bg-violet-600/[0.05] blur-[120px]" />
        <div className="absolute top-1/2 -right-40 h-80 w-80 rounded-full bg-purple-600/[0.04] blur-[100px]" />
      </div>

      <Sidebar />

      <main className="relative z-10 ml-60 min-h-screen">
        {children}
      </main>
    </div>
  );
}
