import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "cyan" | "green" | "amber" | "violet" | "pink" | "muted";

const TONE_CLASS: Record<Tone, string> = {
  cyan: "status-cyan",
  green: "status-green",
  amber: "status-amber",
  violet: "status-violet",
  pink: "status-pink",
  muted: "status-muted",
};

export function StatusPill({
  tone = "cyan",
  children,
  dot = false,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("status-pill", TONE_CLASS[tone], className)}>
      {dot && <span className="status-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
