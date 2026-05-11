import { cn } from "@/lib/utils";
import { PRODUCT_STATUSES } from "@/lib/constants";
import type { ProductStatus } from "@/types";

interface StatusBadgeProps {
  status: ProductStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = PRODUCT_STATUSES.find((s) => s.value === status);
  if (!config) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-medium",
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  );
}

interface CampaignStatusBadgeProps {
  isProfit: boolean;
  roas: number;
  className?: string;
}

export function CampaignStatusBadge({ isProfit, roas, className }: CampaignStatusBadgeProps) {
  if (isProfit) {
    return (
      <span className={cn("inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400", className)}>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Profitable · {roas}x
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-400", className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
      Losing · {roas}x
    </span>
  );
}
