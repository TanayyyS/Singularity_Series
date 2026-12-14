import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, BadgeCheck, Radio, ScanLine, Sparkles, Trophy } from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { SingularityLogo } from "@/components/ui/SingularityLogo";
import { PixelSprite, PixelStar } from "@/components/arcade/PixelSprite";
import { STAGE_META } from "@/lib/constants";
import { getTrack } from "@/lib/tracks";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

interface ShortlistRevealScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
}

const CONFETTI_COLORS = ["#F5C451", "#E855A3", "#67E8F9", "#34D399", "#F4F7FB"];

function PixelBurst() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute top-0 block"
          style={{
            left: `${3 + ((index * 37) % 94)}%`,
            width: index % 3 === 0 ? 6 : 4,
            height: index % 3 === 0 ? 6 : 4,
            backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
          }}
          initial={{ y: -16, opacity: 0, rotate: 0 }}
          animate={{
            y: 260 + (index % 4) * 40,
            opacity: [0, 1, 1, 0],
            rotate: index % 2 === 0 ? 180 : -180,
          }}
          transition={{
            duration: 1.8 + (index % 5) * 0.15,
            delay: 0.15 + (index % 7) * 0.06,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

export function ShortlistRevealScreen({
  state,
  dispatch,
}: ShortlistRevealScreenProps) {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();
  const sound = useUiSound();
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName.trim();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setRevealed(true),
      reduceMotion ? 220 : 1150,
    );
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (revealed) sound.play("reveal");
    // Only announce once when the reveal mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed]);

  if (!revealed) {
    return (
      <div className="content-column flex min-h-[54svh] items-center justify-center">
        <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-[#2C445C] bg-[#07101C] px-5 py-12 text-center">
          <span className="scan-sweep scan-sweep-fast" aria-hidden="true" />
          <div className="relative">
            <ScanLine
              size={24}
              className="mx-auto animate-pulse text-[#67E8F9]"
              aria-hidden="true"
            />
            <p className="mt-5 font-pixel text-[10px] leading-[1.9] text-[#E8F8FF] sm:text-xs">
              DECRYPTING
              <br />
              SHORTLIST...
            </p>
            <p className="mt-4 font-mono text-[8px] tracking-[0.2em] text-[#5E7C94]">
              {STAGE_META.shortlistReveal.code} · AUTHORISED REVEAL
            </p>
            <div className="mx-auto mt-5 h-1 max-w-[220px] overflow-hidden rounded bg-[#0C2A3A]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#22D3EE] to-[#F5C451]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: reduceMotion ? 0.2 : 1.05, ease: "easeInOut" }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="content-column">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        <PixelBurst />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-[#6F859B]">EPISODE 04 // THE EXPERIENCE</span>
          <StatusPill tone="green" dot>
            OFFICIAL STATUS
          </StatusPill>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-xl border border-[#3B4A3B] bg-[radial-gradient(60%_120%_at_50%_0%,rgba(245,196,81,0.12),transparent_65%),linear-gradient(180deg,#0A1421,#07101B)] px-4 pb-5 pt-6 sm:px-7 sm:pb-7 sm:pt-8">
          <span
            className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 select-none font-pixel text-[9rem] leading-none text-[#F5C451]/[0.045] sm:text-[13rem]"
            aria-hidden="true"
          >
            50
          </span>

          <div className="relative flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-[#F5C451]"
            >
              <SingularityLogo className="mx-auto w-full max-w-[27rem] drop-shadow-[0_0_18px_rgba(245,196,81,0.16)]" />
            </motion.div>
            <div className="mt-3 flex items-center gap-2 font-mono text-[8px] tracking-[0.24em] text-[#C8B37F]">
              <PixelStar size={8} />
              OFFICIAL SHORTLIST REVEAL
              <PixelStar size={8} />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.28, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="panel-cyan arcade-notch relative mt-5 overflow-hidden px-4 py-6 sm:px-7 sm:py-8"
          >
            <PixelSprite
              name="captain"
              size={28}
              className="absolute left-3 top-3 opacity-30 sm:left-5 sm:top-5"
            />
            <PixelSprite
              name="orb"
              size={28}
              className="absolute bottom-3 right-3 opacity-30 sm:bottom-5 sm:right-5"
            />
            <div className="panel-cyan-content relative text-center">
              <div className="flex items-center justify-center gap-2">
                <BadgeCheck size={15} className="text-[#0A6B55]" aria-hidden="true" />
                <p className="font-mono text-[8px] tracking-[0.2em] text-[#0B5167]">
                  QUALIFICATION TRANSMISSION
                </p>
              </div>

              <h1 className="headline-pixel text-shadow-pixel mx-auto mt-3 max-w-2xl text-[clamp(1.05rem,4.8vw,2.05rem)] leading-[1.6] text-[#062031]">
                YOUR TEAM HAS
                <br />
                BEEN SHORTLISTED.
              </h1>

              <div className="mx-auto mt-5 max-w-md">
                <div className="flex items-center justify-center gap-2 border-y border-[#062031]/20 py-2.5">
                  <Trophy size={15} className="text-[#8A5D17]" aria-hidden="true" />
                  <p className="font-display text-[clamp(0.95rem,3.3vw,1.25rem)] font-bold tracking-tight text-[#062031]">
                    TOP 50 TEAMS — SINGULARITY 2.0
                  </p>
                  <Trophy size={15} className="text-[#8A5D17]" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[#2A5B69]">
                <span className="font-mono text-[8px] tracking-[0.14em]">
                  {projectName}
                </span>
                <span className="h-3 w-px bg-[#062031]/20" aria-hidden="true" />
                <span className="font-mono text-[8px] tracking-[0.1em]">
                  {track?.shortTitle.toUpperCase() ?? "AI-ENABLED HARDWARE"}
                </span>
                <span className="h-3 w-px bg-[#062031]/20" aria-hidden="true" />
                <span className="font-mono text-[8px] tracking-[0.1em]">
                  4/4 PLAYERS
                </span>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 rounded border border-[#0A6B55]/30 bg-[#0C7A57]/10 px-2.5 py-1.5 font-mono text-[7.5px] tracking-[0.12em] text-[#0A6B55]">
                <Sparkles size={10} aria-hidden="true" />
                SHORTLIST VERIFIED BY SYSTEM
              </div>
            </div>
          </motion.div>

          <div className="relative mt-5 flex flex-col items-center gap-2">
            <ArcadeButton
              variant="amber"
              size="lg"
              onClick={() => dispatch({ type: "OPEN_PAYMENT" })}
              iconRight={<ArrowRight size={16} aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              Continue to confirmation
            </ArcadeButton>
            <p className="flex items-center gap-1.5 font-mono text-[7px] tracking-[0.14em] text-[#5E758C]">
              <Radio size={9} aria-hidden="true" />
              NEXT TRANSMISSION · TEAM CONFIRMATION
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
