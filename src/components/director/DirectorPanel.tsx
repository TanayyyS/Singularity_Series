import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  FileUp,
  Flag,
  FolderTree,
  RotateCcw,
  Sparkles,
  TriangleAlert,
  X,
} from "lucide-react";
import { DEMO_FILE, STAGE_META, STAGE_ORDER, STORY_TRACK_ID } from "@/lib/constants";
import type { MissionAction } from "@/lib/story";
import type { MissionState, Stage } from "@/types/mission";

interface DirectorPanelProps {
  open: boolean;
  onClose: () => void;
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  jumpToStage: (stage: Stage) => void;
  resetScene: () => void;
  resetExperience: () => void;
  notify: (message: string, tone?: "info" | "error") => void;
}

interface JumpItem {
  label: string;
  detail: string;
  target?: Stage;
  action?: () => void;
  active?: boolean;
}

export function DirectorPanel({
  open,
  onClose,
  state,
  dispatch,
  jumpToStage,
  resetScene,
  resetExperience,
  notify,
}: DirectorPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 40);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  const currentIndex = STAGE_ORDER.indexOf(state.stage);
  const previousStage = STAGE_ORDER[Math.max(0, currentIndex - 1)];
  const nextStage =
    STAGE_ORDER[Math.min(STAGE_ORDER.length - 1, currentIndex + 1)];
  const atStart = currentIndex <= 0;
  const atEnd = currentIndex >= STAGE_ORDER.length - 1;

  function jump(stage: Stage, message?: string) {
    jumpToStage(stage);
    if (message) notify(message);
  }

  function selectStoryTrack() {
    jumpToStage("challengeSelection");
    dispatch({ type: "SELECT_TRACK", trackId: STORY_TRACK_ID });
    notify("AI-ENABLED HARDWARE SELECTED");
  }

  function simulateUpload() {
    jumpToStage("ideaSubmission");
    dispatch({ type: "SET_FILE", file: { ...DEMO_FILE } });
    dispatch({ type: "SET_UPLOAD", upload: "complete" });
    notify("PPT SELECTED · UPLOAD SIMULATED COMPLETE");
  }

  function revealWithSquad() {
    jumpToStage("shortlistReveal");
    notify("TOP 50 SHORTLIST REVEALED");
  }

  const groups: Array<{ title: string; items: JumpItem[] }> = [
    {
      title: "PLAYBACK",
      items: [
        {
          label: "Restart from QR scan",
          detail: "Connecting...",
          action: () => {
            jumpToStage("connecting");
            notify("RESTARTED FROM THE QR SIGNAL");
          },
        },
        {
          label: "Access granted",
          detail: "Unknown system",
          target: "accessGranted",
        },
      ],
    },
    {
      title: "MISSION 01 · SQUAD",
      items: [
        {
          label: "Start squad formation",
          detail: "Names entered by you",
          target: "squadFormation",
        },
        {
          label: "Complete squad formation",
          detail: "4/4 confirmed",
          target: "squadConfirmed",
        },
      ],
    },
    {
      title: "MISSION 02 · CHALLENGE",
      items: [
        {
          label: "Open challenge selection",
          detail: "Four paths",
          target: "challengeSelection",
        },
        {
          label: "Select AI-Enabled Hardware",
          detail: "Story path",
          action: selectStoryTrack,
          active: state.challenge.trackId === STORY_TRACK_ID,
        },
        {
          label: "Confirm challenge",
          detail: "Mission 02 complete",
          target: "challengeConfirmed",
        },
      ],
    },
    {
      title: "MISSION 03 · IDEA",
      items: [
        {
          label: "Open Mission 03",
          detail: "Enter team details",
          target: "ideaSubmission",
        },
        {
          label: "Simulate PPT selection + upload",
          detail: "Demo deck · complete",
          action: simulateUpload,
        },
        {
          label: "Open submission review",
          detail: "Team details + PPT",
          target: "ideaReview",
        },
        {
          label: "Submit the idea",
          detail: "Confirmed",
          target: "ideaSubmitted",
        },
        {
          label: "Set status to Under Review",
          detail: "Review window",
          target: "underReview",
        },
        {
          label: "Show results available (sealed)",
          detail: "No reveal",
          target: "resultsAvailable",
        },
      ],
    },
    {
      title: "EPISODE 04 · EXPERIENCE",
      items: [
        {
          label: "Reveal the Top 50 shortlist",
          detail: "Official reveal",
          action: revealWithSquad,
          active: STAGE_ORDER.indexOf(state.stage) >= STAGE_ORDER.indexOf("shortlistReveal"),
        },
        {
          label: "Simulate ₹1,000 payment",
          detail: "Summary screen",
          target: "paymentSimulation",
        },
        {
          label: "Confirm participation",
          detail: "Payment successful",
          target: "paymentConfirmed",
        },
        {
          label: "Event arrival / check-in",
          detail: "Venue terminal",
          target: "eventCheckIn",
        },
        {
          label: "Complete event check-in",
          detail: "Journey complete",
          target: "eventConfirmed",
        },
      ],
    },
  ];

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="director-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Director controls"
            tabIndex={-1}
            className="director-panel"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 border-b border-[#26384D] px-4 py-4">
              <div>
                <div className="flex items-center gap-2 text-[#F5C451]">
                  <Clapperboard size={13} aria-hidden="true" />
                  <p className="font-pixel text-[9px] leading-[1.7]">DIRECTOR MODE</p>
                </div>
                <p className="mt-1 font-mono text-[8px] tracking-[0.14em] text-[#6E839A]">
                  REEL CONTROL // LOCAL DEMO
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded border border-[#33475E] text-[#AFC2D4] transition-colors hover:border-[#5B7693] hover:text-white"
                aria-label="Close director controls"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </header>

            <div className="director-scroll">
              <div className="rounded-lg border border-[#6A4C1A] bg-[#2A2010] p-3">
                <div className="flex items-start gap-2">
                  <TriangleAlert size={13} className="mt-0.5 shrink-0 text-[#F5C451]" aria-hidden="true" />
                  <p className="font-mono text-[8px] leading-[1.8] tracking-[0.06em] text-[#E7C987]">
                    ALL DATA, UPLOADS, PAYMENTS AND CHECK-INS ARE SIMULATED.
                    THIS IS A FRONTEND FILMING PROP. NOTHING IS TRANSMITTED OR
                    CHARGED.
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-lg border border-[#263B51] bg-[#0C1623] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[7.5px] tracking-[0.14em] text-[#6E839A]">
                    CURRENT STATE
                  </span>
                  <span className="status-pill status-cyan">
                    {STAGE_META[state.stage].code}
                  </span>
                </div>
                <p className="mt-1 font-display text-base font-bold text-[#EDF6FF]">
                  {STAGE_META[state.stage].label}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[7px] tracking-[0.06em] text-[#71879D]">
                  <span>SQUAD · {state.squad.members.length}/4</span>
                  <span>FILE · {state.idea.file ? state.idea.upload.toUpperCase() : "NONE"}</span>
                  <span>SUBMISSION · {state.submission.status.toUpperCase()}</span>
                  <span>PAYMENT · {state.payment.status.toUpperCase()}</span>
                  <span className="col-span-2 truncate">
                    PROJECT · {state.idea.projectName.trim() || "UNSET"}
                  </span>
                  <span className="col-span-2">CHECK-IN · {state.checkIn.status.toUpperCase()}</span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="flex items-center justify-center gap-1.5 rounded border border-[#2B3E55] bg-[#101C2C] px-2 py-2.5 font-mono text-[8px] tracking-[0.08em] text-[#B7CADC] transition-colors hover:border-[#4F6A87] disabled:cursor-not-allowed disabled:opacity-35"
                  onClick={() => jump(previousStage)}
                  disabled={atStart}
                >
                  <ChevronLeft size={12} aria-hidden="true" />
                  PREVIOUS
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-1.5 rounded border border-[#2B3E55] bg-[#101C2C] px-2 py-2.5 font-mono text-[8px] tracking-[0.08em] text-[#B7CADC] transition-colors hover:border-[#4F6A87] disabled:cursor-not-allowed disabled:opacity-35"
                  onClick={() => jump(nextStage)}
                  disabled={atEnd}
                >
                  NEXT
                  <ChevronRight size={12} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={resetScene}
                  className="flex items-center justify-center gap-1.5 rounded border border-[#4A3B22] bg-[#1E1810] px-2 py-2.5 font-mono text-[8px] tracking-[0.08em] text-[#E7C987] transition-colors hover:border-[#80652C]"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  RESET SCENE
                </button>
                <button
                  type="button"
                  onClick={resetExperience}
                  className="flex items-center justify-center gap-1.5 rounded border border-[#532B39] bg-[#21131A] px-2 py-2.5 font-mono text-[8px] tracking-[0.08em] text-[#E7A9BE] transition-colors hover:border-[#8C405A]"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  RESET ALL
                </button>
              </div>

              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="director-section-title">{group.title}</h3>
                  <div className="space-y-1.5">
                    {group.items.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        className="director-jump"
                        data-active={item.active}
                        onClick={() => {
                          if (item.action) {
                            item.action();
                          } else if (item.target) {
                            jump(item.target, item.label.toUpperCase());
                          }
                        }}
                      >
                        <span className="director-jump-index">
                          {(index + 1).toString().padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[9px] leading-snug text-inherit">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block font-mono text-[7px] tracking-[0.08em] text-[#566D84]">
                            {item.detail}
                          </span>
                        </span>
                        <ArrowRight size={10} className="shrink-0 opacity-40" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="director-section-title">UTILITIES</div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  className="director-jump"
                  onClick={() => {
                    jumpToStage("ideaReview");
                    notify("SUBMISSION REVIEW READY");
                  }}
                >
                  <span className="director-jump-index">R</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px]">Jump to submission review</span>
                    <span className="mt-0.5 block font-mono text-[7px] tracking-[0.08em] text-[#566D84]">
                      Team details + uploaded PPT
                    </span>
                  </span>
                  <FileUp size={10} className="shrink-0 opacity-40" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="director-jump"
                  onClick={() => {
                    jumpToStage("resultsAvailable");
                    notify("RESULTS LIVE · RESULT REMAINS SEALED");
                  }}
                >
                  <span className="director-jump-index">S</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px]">Hold on sealed results</span>
                    <span className="mt-0.5 block font-mono text-[7px] tracking-[0.08em] text-[#566D84]">
                      Episode 03 ending · no reveal
                    </span>
                  </span>
                  <Flag size={10} className="shrink-0 opacity-40" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="director-jump"
                  onClick={() => {
                    jumpToStage("paymentSimulation");
                    notify("PAYMENT SUMMARY READY");
                  }}
                >
                  <span className="director-jump-index">P</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px]">Simulate ₹1,000 team payment</span>
                    <span className="mt-0.5 block font-mono text-[7px] tracking-[0.08em] text-[#566D84]">
                      Top 50 only · no gateway
                    </span>
                  </span>
                  <Sparkles size={10} className="shrink-0 opacity-40" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#223449] pt-3">
                <span className="flex items-center gap-1.5 font-mono text-[7px] tracking-[0.1em] text-[#52677D]">
                  <FolderTree size={9} aria-hidden="true" />
                  LOCAL STORAGE ONLY
                </span>
                <span className="font-mono text-[7px] tracking-[0.1em] text-[#52677D]">
                  ESC TO CLOSE
                </span>
              </div>
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[7px] tracking-[0.08em] text-[#465A70]">
                <ArrowLeft size={8} aria-hidden="true" />
                TOGGLE: CTRL + SHIFT + D
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
