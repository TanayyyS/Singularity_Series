import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  EyeOff,
  LockKeyhole,
  Mail,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite, PixelStar } from "@/components/arcade/PixelSprite";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

type Phase = "live" | "checking" | "received";

interface ResultsAvailableScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
}

const CHECK_STEPS = [
  "AUTHENTICATING CAPTAIN",
  "VERIFYING TEAM ROSTER",
  "FETCHING STATUS ENVELOPE",
  "DECRYPTING RESULT",
];

function activeStep(progress: number): number {
  if (progress < 24) return 0;
  if (progress < 54) return 1;
  if (progress < 82) return 2;
  return 3;
}

export function ResultsAvailableScreen({
  state,
  dispatch,
}: ResultsAvailableScreenProps) {
  const [phase, setPhase] = useState<Phase>("live");
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const sound = useUiSound();
  const projectName = state.idea.projectName.trim();

  useEffect(() => {
    if (phase !== "checking") return;
    let value = 0;
    const interval = window.setInterval(
      () => {
        value = Math.min(100, value + 3);
        setProgress(value);
        if (value >= 100) {
          window.clearInterval(interval);
          setPhase("received");
          sound.play("select");
        }
      },
      reduceMotion ? 24 : 82,
    );
    return () => window.clearInterval(interval);
  }, [phase, reduceMotion, sound]);

  function checkStatus() {
    setProgress(0);
    setPhase("checking");
    sound.play("click");
  }

  const stepIndex = activeStep(progress);

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">MISSION 03 // STATUS UPDATE</span>
        {phase === "received" ? (
          <StatusPill tone="green" dot>
            UPDATE RECEIVED
          </StatusPill>
        ) : phase === "checking" ? (
          <StatusPill tone="amber" dot>
            CHECKING STATUS
          </StatusPill>
        ) : (
          <StatusPill tone="cyan" dot>
            RESULTS LIVE
          </StatusPill>
        )}
      </div>

      <div className="mb-5">
        <h1 className="screen-title max-w-3xl text-[clamp(1.8rem,7.1vw,3rem)] text-[#F4F7FB]">
          SHORTLISTING RESULTS ARE NOW LIVE.
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
          Your team status has been updated.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section
          className="panel-cyan relative overflow-hidden px-5 py-6 sm:px-6"
          aria-labelledby="status-envelope-title"
        >
          <div className="pointer-events-none absolute -bottom-8 -right-6 opacity-[0.1]" aria-hidden="true">
            <PixelSprite name="orb" size={130} />
          </div>
          <div className="panel-cyan-content">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[8px] tracking-[0.18em] text-[#0B5167]">
                  TEAM STATUS / {projectName}
                </p>
                <h2
                  id="status-envelope-title"
                  className="mt-1 font-display text-2xl font-bold leading-tight text-[#062031]"
                >
                  {phase === "received" ? "Status update received." : "Sealed result."}
                </h2>
              </div>
              <span
                className={
                  phase === "received"
                    ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#0A6B55] text-[#0A6B55]"
                    : "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#0B5167]/40 text-[#0B5167]"
                }
              >
                {phase === "received" ? (
                  <Mail size={20} aria-hidden="true" />
                ) : (
                  <LockKeyhole size={19} aria-hidden="true" />
                )}
              </span>
            </div>

            <div className="mt-5 space-y-2 rounded-lg border border-[#062031]/15 bg-[#062031]/[0.06] p-3.5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[7.5px] tracking-[0.12em] text-[#2A5B69]">
                  RESULT ENVELOPE
                </span>
                <span className="flex items-center gap-1 font-mono text-[7px] tracking-[0.1em] text-[#8A5D17]">
                  <EyeOff size={9} aria-hidden="true" />
                  SEALED
                </span>
              </div>
              <div className="space-y-1.5" aria-hidden="true">
                <div className="h-2.5 w-[72%] rounded-[1px] bg-[#062031]/20" />
                <div className="h-2.5 w-[94%] rounded-[1px] bg-[#062031]/14" />
                <div className="h-2.5 w-[48%] rounded-[1px] bg-[#062031]/20" />
              </div>
              <p className="pt-1 font-mono text-[7px] leading-relaxed tracking-[0.08em] text-[#2A5B69]">
                RESULT CONTENT IS ENCRYPTED UNTIL THE REVEAL TRANSMISSION.
              </p>
            </div>

            {phase === "live" && (
              <div className="mt-4">
                <ArcadeButton
                  variant="dark"
                  onClick={checkStatus}
                  iconRight={<ArrowRight size={15} aria-hidden="true" />}
                >
                  Check team status
                </ArcadeButton>
              </div>
            )}

            {phase === "checking" && (
              <div className="mt-4" aria-live="polite">
                <div className="flex items-center justify-between gap-3 font-mono text-[8px] tracking-[0.12em] text-[#0B5167]">
                  <span className="flex items-center gap-1.5">
                    <Radio size={11} className="animate-pulse" aria-hidden="true" />
                    RETRIEVING STATUS
                  </span>
                  <span className="tabular-nums">{progress.toString().padStart(3, "0")}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-[1px] bg-[#062031]/15">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#0A8A9C] to-[#22D3EE]"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: "linear" }}
                  />
                </div>
                <div className="mt-3 grid gap-1 sm:grid-cols-2">
                  {CHECK_STEPS.map((step, index) => (
                    <div key={step} className="flex items-center gap-1.5">
                      <span
                        className={
                          index < stepIndex
                            ? "flex h-3 w-3 items-center justify-center rounded-full bg-[#0C7A57] text-white"
                            : index === stepIndex
                              ? "flex h-3 w-3 items-center justify-center rounded-full border border-[#8A6A28]"
                              : "flex h-3 w-3 items-center justify-center rounded-full border border-[#062031]/20"
                        }
                      >
                        {index < stepIndex ? (
                          <Check size={7} strokeWidth={3} aria-hidden="true" />
                        ) : index === stepIndex ? (
                          <span className="h-1 w-1 rounded-full bg-[#8A6A28] blink" />
                        ) : null}
                      </span>
                      <span
                        className={
                          index <= stepIndex
                            ? "font-mono text-[6.5px] tracking-[0.08em] text-[#2A5B69]"
                            : "font-mono text-[6.5px] tracking-[0.08em] text-[#2A5B69]/50"
                        }
                      >
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {phase === "received" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4"
              >
                <div className="flex items-center gap-2 rounded border border-[#0A6B55]/25 bg-[#0C7A57]/10 px-3 py-2">
                  <ShieldCheck size={13} className="text-[#0A6B55]" aria-hidden="true" />
                  <p className="font-mono text-[8px] tracking-[0.1em] text-[#0A6B55]">
                    RESULT RECEIVED · AWAITING REVEAL
                  </p>
                </div>
                <ArcadeButton
                  variant="dark"
                  className="mt-3"
                  onClick={() => dispatch({ type: "REVEAL_SHORTLIST" })}
                  iconRight={<ArrowRight size={15} aria-hidden="true" />}
                >
                  View result
                </ArcadeButton>
              </motion.div>
            )}
          </div>
        </section>

        <aside className="space-y-3">
          <section className="arcade-card p-4">
            <p className="font-mono text-[8px] tracking-[0.16em] text-[#F5C451]">
              STATUS UPDATE
            </p>
            <p className="mt-1 font-display text-lg font-bold leading-tight text-[#F4F7FB]">
              The review window has closed.
            </p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#7E93A8]">
              Your team status is available. The result remains sealed until the
              next transmission begins.
            </p>
          </section>

          <section className="rounded-lg border border-[#2A3E54] bg-[#0C1623] p-4">
            <div className="flex items-center gap-2 font-mono text-[7.5px] tracking-[0.12em] text-[#5E758C]">
              <LockKeyhole size={11} aria-hidden="true" />
              TRANSMISSION HOLD
            </div>
            <p className="mt-1.5 font-mono text-[7.5px] leading-relaxed tracking-[0.06em] text-[#5E758C]">
              THE ENVELOPE STAYS SEALED UNTIL THE REVEAL TRANSMISSION IS
              AUTHORISED.
            </p>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-[7px] tracking-[0.12em] text-[#4E647A]">
              <PixelStar size={7} />
              REVEAL PROTOCOL ARMED
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
