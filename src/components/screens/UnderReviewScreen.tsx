import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Clock3,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite } from "@/components/arcade/PixelSprite";
import { SUBMISSION_REFERENCE } from "@/lib/constants";
import { formatTimestamp } from "@/lib/utils";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

interface UnderReviewScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
}

export function UnderReviewScreen({
  state,
  dispatch,
}: UnderReviewScreenProps) {
  const [syncing, setSyncing] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const sound = useUiSound();
  const projectName = state.idea.projectName.trim();

  useEffect(() => {
    if (!syncing) return;
    setProgress(4);
    const interval = window.setInterval(() => {
      setProgress((value) => Math.min(98, value + 4));
    }, 80);
    const timer = window.setTimeout(
      () => {
        dispatch({ type: "PUBLISH_RESULTS" });
      },
      reduceMotion ? 450 : 1900,
    );
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, [syncing, dispatch, reduceMotion]);

  function sync() {
    if (syncing) return;
    sound.play("select");
    setSyncing(true);
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">MISSION 03 // REVIEW WINDOW</span>
        <StatusPill tone="amber" dot>
          UNDER REVIEW
        </StatusPill>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="mb-5">
            <h1 className="screen-title text-[clamp(1.9rem,7.4vw,3rem)] text-[#F4F7FB]">
              SUBMISSION
              <br className="sm:hidden" /> UNDER REVIEW.
            </h1>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
              Your idea has entered the evaluation window. A few days pass while
              the review panel reads every submission.
            </p>
          </div>

          <section className="panel-cyan relative overflow-hidden px-5 py-6">
            <div className="pointer-events-none absolute -bottom-5 -right-3 opacity-[0.1]" aria-hidden="true">
              <PixelSprite name="rover" size={100} />
            </div>
            <div className="panel-cyan-content">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.18em] text-[#0B5167]">
                    PROJECT IN REVIEW
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold leading-none text-[#062031]">
                    {projectName}
                  </p>
                  <p className="mt-2 font-mono text-[8px] tracking-[0.1em] text-[#2A5B69]">
                    REF / {SUBMISSION_REFERENCE}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="status-pill border-[#8A6A28] bg-[#5A4318]/15 text-[#7A5B18]">
                    <span className="status-dot" />
                    REVIEWING
                  </span>
                  <span className="font-mono text-[7px] tracking-[0.1em] text-[#2A5B69]">
                    {formatTimestamp(state.idea.submittedAt)}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-2 sm:grid-cols-3">
                {[
                  { label: "RECEIVED", done: true },
                  { label: "PANEL REVIEW", done: false, active: true },
                  { label: "DECISION", done: false, active: false },
                ].map((step) => (
                  <div
                    key={step.label}
                    className="rounded border border-[#062031]/15 bg-white/35 px-2.5 py-2"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={
                          step.done
                            ? "flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0C7A57] text-white"
                            : step.active
                              ? "flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#8A6A28] bg-[#F5C451]/20"
                              : "flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#062031]/20"
                        }
                      >
                        {step.done ? (
                          <Check size={8} strokeWidth={3} aria-hidden="true" />
                        ) : step.active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8A6A28] blink" />
                        ) : null}
                      </span>
                      <span className="font-mono text-[7px] tracking-[0.1em] text-[#2A5B69]">
                        {step.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-4 rounded-lg border border-[#263B51] bg-[#0C1623] p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#2D435B] bg-[#0A1625]">
                <CalendarClock size={16} className="text-[#67E8F9]" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[8px] tracking-[0.14em] text-[#A9BED1]">
                  TIME TRANSITION
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#7E93A8]">
                  When the review window closes, the system publishes the next
                  team status. Until then, the result remains sealed.
                </p>
              </div>
            </div>

            {syncing && (
              <div className="mt-3 rounded border border-[#1F4A60] bg-[#081824] px-3 py-2.5" aria-live="polite">
                <div className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.1em] text-[#A5F3FC]">
                  <Radio size={11} className="animate-pulse" aria-hidden="true" />
                  SYNCING TIMELINE · DAY +3
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded bg-[#0C2A3A]">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A5F3FC]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: "linear" }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-3">
          <section className="arcade-card p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={13} className="text-[#34D399]" aria-hidden="true" />
              <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
                STATUS
              </h2>
            </div>
            <p className="mt-2 font-display text-xl font-bold text-[#F4F7FB]">
              Under review
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#7E93A8]">
              Your team&apos;s idea is being evaluated. Results are not yet
              available.
            </p>
            <div className="mt-3 flex items-center gap-1.5 border-t border-[#223348] pt-3 font-mono text-[7.5px] tracking-[0.1em] text-[#5E758C]">
              <Clock3 size={10} aria-hidden="true" />
              REVIEW CYCLE 01
            </div>
          </section>

          <section className="rounded-lg border border-[#4A3A1D] bg-[#211A0D]/60 p-4">
            <p className="font-mono text-[8px] tracking-[0.14em] text-[#F5C451]">
              NEXT TRANSMISSION
            </p>
            <p className="mt-1 font-display text-lg font-bold leading-tight text-[#FDE2AE]">
              Shortlisting results
            </p>
            <p className="mt-1 font-mono text-[7.5px] leading-relaxed tracking-[0.06em] text-[#998765]">
              STATUS WILL UPDATE IN THIS SYSTEM WHEN THE WINDOW CLOSES.
            </p>
            <ArcadeButton
              variant="amber"
              block
              className="mt-3"
              onClick={sync}
              disabled={syncing}
              iconRight={<ArrowRight size={14} aria-hidden="true" />}
            >
              {syncing ? "Syncing..." : "Sync latest status"}
            </ArcadeButton>
          </section>
        </aside>
      </div>
    </div>
  );
}
