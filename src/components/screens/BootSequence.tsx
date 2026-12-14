import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { PixelSprite } from "@/components/arcade/PixelSprite";
import { StatusPill } from "@/components/ui/StatusPill";

interface BootSequenceProps {
  stage: "connecting" | "verifying";
}

const LOG_LINES: Record<BootSequenceProps["stage"], string[]> = {
  connecting: [
    "HANDSHAKE / 0x1A-09",
    "SEARCHING FOR OPERATOR...",
    "UNREGISTERED DEVICE ACCEPTED",
    "SIGNAL STRENGTH ███░",
  ],
  verifying: [
    "PLAYER ID / UNRESOLVED",
    "FALLBACK PROFILE / PLAYER 01",
    "ACCESS QUEUE / 01",
    "CHALLENGE SET / SEALED",
  ],
};

export function BootSequence({ stage }: BootSequenceProps) {
  const [progress, setProgress] = useState(stage === "connecting" ? 6 : 4);
  const isVerifying = stage === "verifying";
  const target = isVerifying ? 96 : 74;

  useEffect(() => {
    setProgress(isVerifying ? 4 : 6);
    const id = window.setInterval(() => {
      setProgress((value) => {
        if (value >= target) return value;
        return Math.min(target, value + (isVerifying ? 4 : 3));
      });
    }, 110);
    return () => window.clearInterval(id);
  }, [isVerifying, target]);

  return (
    <div className="content-column flex min-h-[58svh] flex-col justify-center md:min-h-[62vh]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <StatusPill tone="amber" dot>
          SIGNAL 00
        </StatusPill>
        <span className="eyebrow text-[#5f7690]">LOCAL NODE / SECURE</span>
      </div>

      <motion.div
        key={stage}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="crt-flicker relative overflow-hidden rounded-xl border border-[#263D56] bg-[#07101C] shadow-[inset_0_0_70px_rgba(0,0,0,.8)]"
      >
        <span className="scan-sweep scan-sweep-fast" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(103,232,249,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        <PixelSprite
          name="orb"
          size={34}
          className="float-slow absolute right-4 top-5 opacity-40 sm:right-8 sm:top-8"
        />
        <PixelSprite
          name="spark"
          size={24}
          className="float-slower absolute bottom-6 left-4 opacity-50 sm:left-8"
        />

        <div className="relative px-5 py-10 sm:px-10 sm:py-14">
          <div className="mb-8 flex items-center gap-2 font-mono text-[8px] tracking-[0.22em] text-[#5f88a0]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#67E8F9]" />
            SYSTEM WAKE SEQUENCE
          </div>

          <div aria-live="polite" className="min-h-[86px]">
            <h2 className="headline-pixel text-[clamp(1rem,4.6vw,1.9rem)] text-[#E8F8FF]">
              {isVerifying ? "VERIFYING PLAYER..." : "CONNECTING..."}
            </h2>
            <p className="mt-4 max-w-md font-mono text-[10px] leading-[1.9] tracking-[0.08em] text-[#7E9AB3] sm:text-[11px]">
              {isVerifying
                ? "PROFILE UNKNOWN. THE SYSTEM IS REACHING FOR A NAME."
                : "AN UNKNOWN CHANNEL HAS OPENED. HOLD POSITION."}
            </p>
          </div>

          <div className="mt-8 max-w-xl">
            <div className="mb-2 flex items-center justify-between font-mono text-[8px] tracking-[0.18em] text-[#6D8EA7]">
              <span>{isVerifying ? "IDENTITY RESOLUTION" : "UP-LINK"}</span>
              <span className="tabular-nums text-[#B9ECF7]">
                {progress.toString().padStart(3, "0")}%
              </span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-[1px] border border-[#1F4358] bg-[#04101A]"
              role="progressbar"
              aria-label={
                isVerifying ? "Verifying player" : "Establishing connection"
              }
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[#0E7C91] via-[#22D3EE] to-[#A5F3FC] shadow-[0_0_12px_rgba(34,211,238,.55)]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.14, ease: "linear" }}
              />
            </div>
            <div className="mt-2 flex gap-1" aria-hidden="true">
              {Array.from({ length: 28 }).map((_, index) => (
                <span
                  key={index}
                  className="h-[2px] flex-1"
                  style={{
                    backgroundColor:
                      index / 28 < progress / 100
                        ? "rgba(103,232,249,.55)"
                        : "rgba(103,232,249,.08)",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-1.5 border-t border-[#163247] pt-5 sm:grid-cols-2">
            {LOG_LINES[stage].map((line, index) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18 + index * 0.16, duration: 0.3 }}
                className="font-mono text-[8.5px] tracking-[0.1em] text-[#5F7D95] sm:text-[9px]"
              >
                <span className="mr-2 text-[#1E6C80]">›</span>
                {line}
              </motion.p>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="font-mono text-[8px] tracking-[0.18em] text-[#4E647C]">
          DO NOT DISCONNECT
        </p>
        <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.18em] text-[#4E647C]">
          <span className="h-1 w-1 rounded-full bg-[#67E8F9] blink" />
          SIGNAL ACTIVE
        </span>
      </div>
    </div>
  );
}
