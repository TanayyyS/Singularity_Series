import { cn } from "@/lib/utils";

interface SingularityLogoProps {
  className?: string;
}

/**
 * Official Singularity 2.0 wordmark supplied for the Episode 04 reveal.
 * The transparent PNG is derived pixel-for-pixel from the provided logo
 * artwork so the wordmark and sparkle cuts render exactly as supplied.
 */
export function SingularityLogo({ className }: SingularityLogoProps) {
  return (
    <img
      src="/singularity-2-logo.png"
      alt="Singularity 2.0"
      width={1562}
      height={253}
      draggable={false}
      className={cn(
        "block h-auto w-full select-none object-contain",
        className,
      )}
    />
  );
}
