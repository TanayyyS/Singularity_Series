import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label: string;
  className?: string;
  showValue?: boolean;
  tone?: "cyan" | "amber" | "pink" | "green";
}

const toneStyles: Record<
  NonNullable<ProgressBarProps["tone"]>,
  { track: string; fill: string }
> = {
  cyan: {
    track: "bg-[#0a1625] border-[#23364d]",
    fill: "bg-gradient-to-r from-[#0e91a7] via-[#22d3ee] to-[#67e8f9] shadow-[0_0_10px_rgba(34,211,238,0.55)]",
  },
  amber: {
    track: "bg-[#1d1609] border-[#4a3818]",
    fill: "bg-gradient-to-r from-[#b07a1e] via-[#f5c451] to-[#ffe49b] shadow-[0_0_10px_rgba(245,196,81,0.45)]",
  },
  pink: {
    track: "bg-[#210b17] border-[#4a1c33]",
    fill: "bg-gradient-to-r from-[#a92f6b] via-[#e855a3] to-[#ff9ccc] shadow-[0_0_10px_rgba(232,85,163,0.45)]",
  },
  green: {
    track: "bg-[#071912] border-[#1e4939]",
    fill: "bg-gradient-to-r from-[#0e8f66] via-[#34d399] to-[#a7f3d0] shadow-[0_0_10px_rgba(52,211,153,0.45)]",
  },
};

export function ProgressBar({
  value,
  label,
  className,
  showValue = true,
  tone = "cyan",
}: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)));
  const styles = toneStyles[tone];

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="mono-label text-[#8fa6bf]">{label}</span>
        {showValue && (
          <span className="font-mono text-[9px] tabular-nums tracking-[0.12em] text-[#c8d8e9]">
            {safeValue.toString().padStart(3, "0")}%
          </span>
        )}
      </div>
      <div
        className={cn(
          "h-1.5 w-full overflow-hidden rounded-sm border",
          styles.track,
        )}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeValue}
      >
        <div
          className={cn("h-full rounded-sm transition-[width] duration-300 ease-out", styles.fill)}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
