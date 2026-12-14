import { ArrowRight, Check, CircleDashed, FileUp, Users } from "lucide-react";
import { motion } from "motion/react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { TeamDetails } from "@/components/idea/TeamDetails";
import { LocalFileUpload } from "@/components/idea/LocalFileUpload";
import { canSubmitIdea, type MissionAction } from "@/lib/story";
import { isValidProjectName } from "@/lib/utils";
import type { MissionState } from "@/types/mission";
import { cn } from "@/lib/utils";

interface IdeaSubmissionScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  notify: (message: string, tone?: "info" | "error") => void;
}

export function IdeaSubmissionScreen({
  state,
  dispatch,
  notify,
}: IdeaSubmissionScreenProps) {
  const ready = canSubmitIdea(state);
  const hasFile = Boolean(state.idea.file);
  const deckReady = hasFile && state.idea.upload === "complete";
  const hasProjectName = isValidProjectName(state.idea.projectName);

  function openReview() {
    if (!ready) {
      notify(
        !hasProjectName
          ? "NAME THE PROJECT BEFORE CONTINUING."
          : hasFile
            ? "WAIT FOR THE FILE TO FINISH PROCESSING."
            : "ATTACH A PPT, PPTX OR PDF PITCH DECK TO CONTINUE.",
        "error",
      );
      return;
    }
    dispatch({ type: "OPEN_REVIEW" });
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">
          MISSION 03 // IDEA SUBMISSION
        </span>
        <StatusPill tone="violet" dot>
          BOTH SECTIONS REQUIRED
        </StatusPill>
      </div>

      <div className="mb-5">
        <h1 className="screen-title text-[clamp(1.9rem,7.4vw,3rem)] text-[#F4F7FB]">
          DEFINE YOUR IDEA.
        </h1>
        <p className="mt-2 font-pixel text-[8.5px] leading-[1.8] text-[#67E8F9] sm:text-[9.5px]">
          A REAL PROBLEM. A MEANINGFUL SOLUTION.
        </p>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
          Submit the team dossier and the pitch deck. These are the only two
          items the system requires for Mission 03.
        </p>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-1.5" aria-label="Submission progress">
        {[
          {
            label: "TEAM DETAILS",
            icon: Users,
            state: hasProjectName ? "done" : "active",
          },
          {
            label: "UPLOAD PPT",
            icon: FileUp,
            state: ready ? "done" : hasFile ? "active" : "active",
          },
          { label: "REVIEW", icon: CircleDashed, state: "pending" },
        ].map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.label}
              className={cn(
                "flex items-center gap-2 rounded border px-2.5 py-2",
                step.state === "done" && "border-[#245544] bg-[#0C211B]",
                step.state === "active" && "border-[#2A4B61] bg-[#0D1D2C]",
                step.state === "pending" && "border-[#263A4F] bg-[#0C1623]",
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border font-mono text-[7px]",
                  step.state === "done" &&
                    "border-[#34D399]/50 text-[#34D399]",
                  step.state === "active" &&
                    "border-[#67E8F9]/50 text-[#67E8F9]",
                  step.state === "pending" &&
                    "border-[#38506A] text-[#5C748A]",
                )}
              >
                {step.state === "done" ? (
                  <Check size={9} strokeWidth={3} aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "hidden font-mono text-[7.5px] tracking-[0.1em] sm:block",
                  step.state === "pending" ? "text-[#5C748A]" : "text-[#B9CEDF]",
                )}
              >
                {step.label}
              </span>
              <Icon
                size={13}
                className="ml-auto shrink-0 text-[#5C748A] sm:hidden"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-3"
      >
        <TeamDetails state={state} dispatch={dispatch} />
        <LocalFileUpload state={state} dispatch={dispatch} notify={notify} />
      </motion.div>

      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-[#263B51] bg-[#0C1623] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="min-w-0">
          <p className="font-mono text-[8px] tracking-[0.14em] text-[#8CA3B9]">
            SUBMISSION CHECK
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[7.5px] tracking-[0.08em] text-[#5F7890]">
            <span className="flex items-center gap-1">
              {hasProjectName ? (
                <Check size={9} className="text-[#34D399]" aria-hidden="true" />
              ) : (
                <CircleDashed size={9} aria-hidden="true" />
              )}
              PROJECT NAME {hasProjectName ? "READY" : "PENDING"}
            </span>
            <span className="flex items-center gap-1">
              {deckReady ? (
                <Check size={9} className="text-[#34D399]" aria-hidden="true" />
              ) : (
                <CircleDashed size={9} aria-hidden="true" />
              )}
              PITCH DECK {deckReady ? "READY" : "PENDING"}
            </span>
          </p>
        </div>
        <ArcadeButton
          variant="primary"
          disabled={!ready}
          onClick={openReview}
          iconRight={<ArrowRight size={15} aria-hidden="true" />}
          className="w-full sm:w-auto"
        >
          Review submission
        </ArcadeButton>
      </div>
    </div>
  );
}
