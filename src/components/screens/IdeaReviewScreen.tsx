import { ArrowLeft, CheckCircle2, FileText, Presentation, Send, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { TeamDetails } from "@/components/idea/TeamDetails";
import { canSubmitIdea, type MissionAction } from "@/lib/story";
import { formatBytes, isValidProjectName } from "@/lib/utils";
import type { MissionState } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

interface IdeaReviewScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  notify: (message: string, tone?: "info" | "error") => void;
}

export function IdeaReviewScreen({
  state,
  dispatch,
  notify,
}: IdeaReviewScreenProps) {
  const file = state.idea.file;
  const ready = canSubmitIdea(state);
  const sound = useUiSound();
  const FileIcon = file?.extension === "pdf" ? FileText : Presentation;

  function submit() {
    if (!isValidProjectName(state.idea.projectName)) {
      notify("NAME THE PROJECT BEFORE SUBMITTING.", "error");
      return;
    }
    if (!canSubmitIdea(state)) {
      notify("AN IDEA CANNOT BE SUBMITTED WITHOUT A VALID PITCH DECK.", "error");
      return;
    }
    dispatch({ type: "SUBMIT_IDEA" });
    sound.play("success");
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">MISSION 03 // FINAL CHECK</span>
        <StatusPill tone="amber" dot>
          AWAITING SUBMISSION
        </StatusPill>
      </div>

      <div className="mb-5">
        <h1 className="screen-title text-[clamp(1.9rem,7.4vw,3rem)] text-[#F4F7FB]">
          REVIEW SUBMISSION.
        </h1>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
          Confirm the team details and selected pitch deck below. No other
          material is required for this mission.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-3"
      >
        <TeamDetails state={state} dispatch={dispatch} dense />

        <section
          className="arcade-card overflow-hidden p-4 sm:p-5"
          aria-labelledby="selected-ppt-title"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-[#2E435C] bg-[#0C1828] font-mono text-[8px] text-[#67E8F9]">
                02
              </span>
              <h2
                id="selected-ppt-title"
                className="font-mono text-[9px] tracking-[0.18em] text-[#D8E7F5]"
              >
                SELECTED PPT
              </h2>
            </div>
            <StatusPill tone="green" dot>
              READY
            </StatusPill>
          </div>

          {file ? (
            <div className="mt-3 flex items-start gap-3 rounded-lg border border-[#2A574A] bg-[linear-gradient(180deg,#0F2A23,#0B1D19)] p-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-[#2C7C62] bg-[#0B2B22]">
                <FileIcon size={22} className="text-[#34D399]" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="break-all font-display text-sm font-semibold leading-snug text-[#F0FFF9]">
                  {file.name}
                </p>
                <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-[#6FAF95]">
                  {file.extension} · {file.type || "FILE"}
                </p>
                <p className="mt-0.5 font-mono text-[8px] tracking-[0.08em] text-[#5C8D78]">
                  {formatBytes(file.size)}
                </p>
              </div>
              <CheckCircle2
                size={18}
                className="shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
            </div>
          ) : (
            <p className="mt-3 rounded border border-[#6B2F3C] bg-[#2A1219] px-3 py-2.5 font-mono text-[8.5px] text-[#FFC2CE]">
              NO PITCH DECK ATTACHED. RETURN TO THE SUBMISSION SCREEN.
            </p>
          )}

          <p className="mt-3 flex items-center gap-1.5 font-mono text-[7px] tracking-[0.08em] text-[#546D83]">
            <ShieldCheck size={9} aria-hidden="true" />
            LOCAL FILE · HELD IN THE SUBMISSION BUFFER
          </p>
        </section>
      </motion.div>

      <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <ArcadeButton
          variant="ghost"
          onClick={() => dispatch({ type: "BACK_TO_IDEA" })}
          iconLeft={<ArrowLeft size={14} aria-hidden="true" />}
        >
          Back to submission
        </ArcadeButton>
        <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
          <ArcadeButton
            variant="primary"
            size="lg"
            disabled={!ready}
            onClick={submit}
            iconRight={<Send size={15} aria-hidden="true" />}
          >
            Submit idea
          </ArcadeButton>
          <p className="text-center font-mono text-[7px] tracking-[0.1em] text-[#5C7389] sm:text-right">
            SUBMISSION LOCKS ONCE TRANSMITTED.
          </p>
        </div>
      </div>
    </div>
  );
}
