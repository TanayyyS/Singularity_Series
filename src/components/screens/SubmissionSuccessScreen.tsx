import { ArrowRight, Check, Clock3, FileCheck2, ScanLine } from "lucide-react";
import { motion } from "motion/react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite, PixelStar } from "@/components/arcade/PixelSprite";
import { SUBMISSION_REFERENCE } from "@/lib/constants";
import { getTrack } from "@/lib/tracks";
import { formatTimestamp } from "@/lib/utils";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";

interface SubmissionSuccessScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
}

export function SubmissionSuccessScreen({
  state,
  dispatch,
}: SubmissionSuccessScreenProps) {
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName.trim();

  return (
    <div className="content-column">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">MISSION 03 // TRANSMISSION</span>
        <StatusPill tone="green" dot>
          RECEIVED
        </StatusPill>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="panel-cyan relative overflow-hidden px-5 py-7 sm:px-8 sm:py-9"
        aria-labelledby="submitted-title"
      >
        <div className="pointer-events-none absolute -right-8 -top-10 opacity-[0.09]" aria-hidden="true">
          <PixelSprite name="spark" size={150} />
        </div>
        <div className="panel-cyan-content">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[8px] tracking-[0.2em] text-[#0B5167]">
                SUBMISSION CONFIRMATION / 03
              </p>
              <h1
                id="submitted-title"
                className="headline-pixel text-shadow-pixel mt-3 text-[clamp(1.15rem,5.1vw,2.2rem)] leading-[1.55] text-[#062031]"
              >
                IDEA SUBMITTED
                <br />
                SUCCESSFULLY
              </h1>
              <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-[#23505F]">
                {projectName} is now in the review queue. The next transmission
                will carry your team&apos;s status.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 1.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="stamp-in flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#0A6B55] bg-[#0C7A57]/10"
            >
              <Check size={28} strokeWidth={3} className="text-[#0A6B55]" aria-hidden="true" />
              <span className="mt-0.5 font-mono text-[6.5px] tracking-[0.12em] text-[#0A6B55]">
                VERIFIED
              </span>
            </motion.div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <motion.span
              initial={{ scale: 1.25, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.35 }}
              className="flex items-center gap-1.5 rounded-md border-2 border-[#0B6B4D] bg-[#0C7A57] px-3 py-2 font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#E9FFF7] shadow-[0_3px_0_#064430]"
            >
              <Check size={12} strokeWidth={3} aria-hidden="true" />
              MISSION 03 COMPLETED
            </motion.span>
            <span className="status-pill border-[#8A6A28] bg-[#5A4318]/15 text-[#7A5B18]">
              <span className="status-dot" />
              UNDER REVIEW
            </span>
          </div>
        </div>
      </motion.section>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <section className="arcade-card p-4">
          <div className="flex items-center gap-2">
            <FileCheck2 size={13} className="text-[#67E8F9]" aria-hidden="true" />
            <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
              SUBMISSION RECORD
            </h2>
          </div>
          <dl className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">PROJECT</dt>
              <dd className="font-display text-[13px] font-semibold text-[#EDF6FF]">{projectName}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">TRACK</dt>
              <dd className="truncate text-right font-mono text-[7.5px] tracking-[0.06em] text-[#A9C0D4]">
                {track?.title ?? "AI-ENABLED HARDWARE"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">REFERENCE</dt>
              <dd className="font-mono text-[8px] tracking-[0.08em] text-[#67E8F9]">{SUBMISSION_REFERENCE}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">RECEIVED</dt>
              <dd className="font-mono text-[7.5px] tracking-[0.04em] text-[#A9C0D4]">
                {formatTimestamp(state.idea.submittedAt)}
              </dd>
            </div>
          </dl>
        </section>

        <section className="arcade-card p-4">
          <div className="flex items-center gap-2">
            <ScanLine size={13} className="text-[#F5C451]" aria-hidden="true" />
            <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
              REVIEW PROGRESS
            </h2>
          </div>
          <div className="mt-3 space-y-0">
            {[
              { label: "SUBMISSION RECEIVED", state: "done" },
              { label: "PANEL REVIEW", state: "active" },
              { label: "SHORTLIST DECISION", state: "pending" },
            ].map((step, index, array) => (
              <div key={step.label} className="flex gap-2.5">
                <div className="flex flex-col items-center">
                  <span
                    className={
                      step.state === "done"
                        ? "flex h-4 w-4 items-center justify-center rounded-full border border-[#34D399] bg-[#0C2B22] text-[#34D399]"
                        : step.state === "active"
                          ? "flex h-4 w-4 items-center justify-center rounded-full border border-[#F5C451] bg-[#2A2110]"
                          : "flex h-4 w-4 items-center justify-center rounded-full border border-[#38506A] bg-[#0C1623]"
                    }
                  >
                    {step.state === "done" ? (
                      <Check size={8} strokeWidth={3} aria-hidden="true" />
                    ) : step.state === "active" ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451] blink" />
                    ) : (
                      <span className="h-1 w-1 rounded-full bg-[#38506A]" />
                    )}
                  </span>
                  {index < array.length - 1 && (
                    <span
                      className={
                        step.state === "done"
                          ? "my-0.5 h-4 w-px bg-[#2B5A49]"
                          : "my-0.5 h-4 w-px bg-[#2A3D52]"
                      }
                    />
                  )}
                </div>
                <p
                  className={
                    step.state === "pending"
                      ? "pt-0.5 font-mono text-[7.5px] tracking-[0.1em] text-[#5E758C]"
                      : step.state === "active"
                        ? "pt-0.5 font-mono text-[7.5px] tracking-[0.1em] text-[#FDE2AE]"
                        : "pt-0.5 font-mono text-[7.5px] tracking-[0.1em] text-[#8FA6BB]"
                  }
                >
                  {step.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="mt-4 flex flex-col gap-3 border-t border-[#223348] pt-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="flex items-center gap-2 font-mono text-[8px] tracking-[0.1em] text-[#5E758C]">
          <Clock3 size={11} aria-hidden="true" />
          THE REVIEW WINDOW IS NOW OPEN.
        </p>
        <ArcadeButton
          variant="primary"
          onClick={() => dispatch({ type: "OPEN_UNDER_REVIEW" })}
          iconRight={<ArrowRight size={15} aria-hidden="true" />}
          className="w-full sm:w-auto"
        >
          View submission status
        </ArcadeButton>
      </motion.div>

      <div className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[7px] tracking-[0.14em] text-[#4D6379]">
        <PixelStar size={7} />
        ARCHIVED BY THE MISSION SYSTEM
      </div>
    </div>
  );
}
