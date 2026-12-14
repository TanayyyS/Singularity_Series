import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Lock,
  Sparkles,
  Ticket,
  Utensils,
  Wallet,
} from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { Modal } from "@/components/ui/Modal";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelStar } from "@/components/arcade/PixelSprite";
import { TrackArtwork } from "@/components/arcade/TrackArtwork";
import { CHALLENGE_TRACKS, STORY_TRACK_ID } from "@/lib/constants";
import { getTrack, getTrackAccent } from "@/lib/tracks";
import type { MissionAction } from "@/lib/story";
import type { MissionState, TrackId } from "@/types/mission";
import { cn } from "@/lib/utils";
import { useUiSound } from "@/hooks/useSound";

interface ChallengeScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  notify: (message: string, tone?: "info" | "error") => void;
}

function ChallengeArtTile({
  trackId,
  size = 58,
}: {
  trackId: TrackId;
  size?: number;
}) {
  const track = getTrack(trackId);
  const accent = getTrackAccent(trackId);
  if (!track) return null;
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-md border"
      style={{
        width: size + 16,
        height: size + 16,
        borderColor: accent.edge,
        backgroundColor: `${accent.hex}12`,
      }}
    >
      <TrackArtwork track={track} size={size} />
    </div>
  );
}

function ParticipationInfo() {
  return (
    <section
      className="arcade-card overflow-hidden p-4 sm:p-5"
      aria-labelledby="participation-title"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Ticket size={13} className="text-[#F5C451]" aria-hidden="true" />
            <h2
              id="participation-title"
              className="font-mono text-[9px] tracking-[0.18em] text-[#F5C451]"
            >
              PARTICIPATION INFORMATION
            </h2>
          </div>
          <p className="mt-1.5 text-[12.5px] text-[#8599AF]">
            Registration is free. The team contribution applies only to teams
            shortlisted into the Top 50.
          </p>
        </div>
        <StatusPill tone="muted" className="hidden sm:inline-flex">
          NO PAYMENT DUE NOW
        </StatusPill>
      </div>

      <div className="mt-4 divide-y divide-[#223348] border-y border-[#223348]">
        <div className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[8px] text-[#5D748B]">01</span>
            <span className="font-mono text-[8.5px] tracking-[0.12em] text-[#A9BCCF] sm:text-[9px]">
              INITIAL REGISTRATION
            </span>
          </div>
          <span className="font-display text-sm font-bold tracking-wide text-[#34D399]">
            FREE
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[8px] text-[#5D748B]">02</span>
            <span className="font-mono text-[8.5px] tracking-[0.12em] text-[#A9BCCF] sm:text-[9px]">
              TOP 50 SHORTLISTED TEAMS
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-display text-sm font-bold tracking-wide text-[#F5C451]">
            <Wallet size={13} aria-hidden="true" />₹1,000
            <span className="font-mono text-[7.5px] font-normal tracking-[0.1em] text-[#9B8B6B]">
              / TEAM
            </span>
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[8px] text-[#5D748B]">03</span>
            <span className="font-mono text-[8.5px] tracking-[0.12em] text-[#A9BCCF] sm:text-[9px]">
              FOOD &amp; STAY
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-display text-sm font-bold tracking-wide text-[#67E8F9]">
            <Utensils size={12} aria-hidden="true" />
            PROVIDED
          </span>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-2 font-mono text-[8px] leading-[1.8] tracking-[0.05em] text-[#74899E]">
        <Lock size={10} className="mt-0.5 shrink-0" aria-hidden="true" />
        THE ₹1,000 TEAM PAYMENT HAPPENS ONLY AFTER SELECTION INTO THE TOP 50.
        NO PAYMENT IS DUE DURING INITIAL REGISTRATION.
      </p>
    </section>
  );
}

export function ChallengeScreen({
  state,
  dispatch,
  notify,
}: ChallengeScreenProps) {
  const [guardOpen, setGuardOpen] = useState(false);
  const sound = useUiSound();
  const selected = state.challenge.trackId;
  const selectedTrack = getTrack(selected);
  const isConfirmed = state.stage === "challengeConfirmed";
  const accent = getTrackAccent(selected);

  function selectTrack(trackId: TrackId) {
    sound.play("select");
    dispatch({ type: "SELECT_TRACK", trackId });
  }

  function confirmSelected() {
    if (!selected) {
      notify("SELECT A CHALLENGE TRACK BEFORE CONFIRMING.", "error");
      return;
    }
    if (selected !== STORY_TRACK_ID) {
      setGuardOpen(true);
      return;
    }
    dispatch({ type: "CONFIRM_TRACK" });
    sound.play("success");
  }

  function alignStoryPath() {
    dispatch({ type: "SELECT_TRACK", trackId: STORY_TRACK_ID });
    dispatch({ type: "CONFIRM_TRACK" });
    setGuardOpen(false);
    sound.play("success");
  }

  if (isConfirmed) {
    const confirmedTrack = getTrack(state.challenge.trackId);
    const confirmedAccent = getTrackAccent(state.challenge.trackId);

    return (
      <div className="content-column">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-[#6F859B]">MISSION 02 // LOCKED</span>
          <StatusPill tone="green" dot>
            COMPLETE
          </StatusPill>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="panel-cyan relative overflow-hidden px-5 py-6 sm:px-8 sm:py-8"
          aria-labelledby="challenge-confirmed-title"
        >
          <div className="panel-cyan-content">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <BadgeCheck size={15} className="text-[#0A6B55]" aria-hidden="true" />
                  <p className="font-mono text-[8px] tracking-[0.2em] text-[#0B5167]">
                    CHALLENGE SELECTED
                  </p>
                </div>
                <h1
                  id="challenge-confirmed-title"
                  className="heading-display mt-3 max-w-lg text-[clamp(1.65rem,6.4vw,2.6rem)] text-[#062031]"
                >
                  {confirmedTrack?.title ?? "AI-ENABLED HARDWARE"}
                </h1>
                <p className="mt-2 font-mono text-[9px] tracking-[0.16em] text-[#0B5167]">
                  TRACK {confirmedTrack?.index ?? "01"} · STORY PATH ALIGNED
                </p>
              </div>
              <motion.div
                initial={{ scale: 1.3, rotate: -4, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.36 }}
                className="flex items-center gap-1.5 rounded-md border-2 border-[#0B6B4D] bg-[#0C7A57] px-3 py-2 font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#E9FFF7] shadow-[0_3px_0_#064430]"
              >
                <Check size={13} strokeWidth={3} aria-hidden="true" />
                MISSION 02 COMPLETED
              </motion.div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-lg border border-[#062031]/15 bg-white/35 p-3">
              <ChallengeArtTile trackId={state.challenge.trackId ?? STORY_TRACK_ID} size={44} />
              <div className="min-w-0">
                <p className="font-mono text-[7.5px] tracking-[0.16em] text-[#2A5B69]">
                  LOCKED PATH
                </p>
                <p className="truncate font-display text-sm font-semibold text-[#062031]">
                  {confirmedTrack?.description}
                </p>
              </div>
              <CheckCircle2
                size={18}
                className="ml-auto shrink-0"
                style={{ color: confirmedAccent.hex }}
                aria-hidden="true"
              />
            </div>

            <p className="mt-4 font-mono text-[8.5px] tracking-[0.12em] text-[#2A5B69]">
              FOUR PATHS. ONE DECISION. THIS CHOICE IS NOW SEALED.
            </p>
          </div>
        </motion.section>

        <div className="mt-4">
          <ParticipationInfo />
        </div>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="panel-pink mt-4 overflow-hidden p-4 sm:p-5"
          aria-labelledby="mission-03-unlock-title"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[#E855A3]/40 bg-[#3A1630]">
                <Sparkles size={18} className="text-[#FF9CCC]" aria-hidden="true" />
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#2A1122] bg-[#F5C451] shadow-[0_0_8px_#F5C451]" />
              </div>
              <div>
                <p className="font-mono text-[8px] tracking-[0.18em] text-[#FF9CCC]">
                  MISSION 03 — DEFINE YOUR IDEA
                </p>
                <h2
                  id="mission-03-unlock-title"
                  className="mt-1 font-display text-xl font-bold leading-tight text-[#FFF5FA] sm:text-2xl"
                >
                  WHAT WILL YOU BUILD?
                </h2>
                <p className="mt-1 max-w-md text-[12.5px] leading-relaxed text-[#C0A5B8]">
                  Choosing a challenge is only the beginning. Identify a real
                  problem and shape a solution worth submitting.
                </p>
              </div>
            </div>
            <ArcadeButton
              variant="pink"
              onClick={() => dispatch({ type: "OPEN_IDEA" })}
              iconRight={<ArrowRight size={15} aria-hidden="true" />}
              className="shrink-0"
            >
              Begin Mission 03
            </ArcadeButton>
          </div>
        </motion.section>
      </div>
    );
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">
          MISSION 02 — CHOOSE YOUR CHALLENGE
        </span>
        <StatusPill tone="amber" dot>
          DECISION REQUIRED
        </StatusPill>
      </div>

      <div className="mb-5">
        <h1 className="screen-title text-[clamp(1.9rem,7.4vw,3rem)] text-[#F4F7FB]">
          CHOOSE YOUR CHALLENGE.
        </h1>
        <p className="mt-2 font-pixel text-[8.5px] leading-[1.8] text-[#67E8F9] sm:text-[9.5px]">
          FOUR PATHS. ONE DECISION.
        </p>
      </div>

      <div
        className="grid gap-2.5 md:grid-cols-2"
        role="group"
        aria-label="Challenge tracks"
      >
        {CHALLENGE_TRACKS.map((track, index) => {
          const trackAccent = getTrackAccent(track.id);
          const isSelected = selected === track.id;
          return (
            <motion.button
              key={track.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.35 }}
              onClick={() => selectTrack(track.id)}
              aria-pressed={isSelected}
              className={cn(
                "arcade-card arcade-card-interactive relative flex w-full items-start gap-3.5 overflow-hidden p-3.5 sm:p-4",
                isSelected && "arcade-card-selected",
              )}
              style={
                isSelected
                  ? {
                      borderColor: trackAccent.hex,
                      boxShadow: `inset 0 0 0 1px ${trackAccent.edge}, 0 14px 30px -18px ${trackAccent.glow}`,
                    }
                  : undefined
              }
            >
              <span
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: trackAccent.hex, opacity: 0.8 }}
                aria-hidden="true"
              />
              <ChallengeArtTile trackId={track.id} />
              <div className="min-w-0 flex-1 pr-5">
                <div className="flex items-center gap-2">
                  <span
                    className="font-pixel text-[8px]"
                    style={{ color: trackAccent.hex }}
                  >
                    TRACK {track.index}
                  </span>
                  {isSelected && (
                    <span className="font-mono text-[7.5px] tracking-[0.1em] text-[#A5F3FC]">
                      SELECTED
                    </span>
                  )}
                </div>
                <h2 className="mt-2 font-display text-[15px] font-bold leading-[1.15] tracking-tight text-[#F4F7FB] sm:text-base">
                  {track.title}
                </h2>
                <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#8FA4BA] sm:text-[12px]">
                  {track.description}
                </p>
              </div>
              <span
                className={cn(
                  "absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-sm border",
                  isSelected
                    ? "border-transparent"
                    : "border-[#3A4E66] bg-transparent",
                )}
                style={
                  isSelected
                    ? { backgroundColor: trackAccent.hex, color: "#062031" }
                    : undefined
                }
                aria-hidden="true"
              >
                {isSelected && <Check size={13} strokeWidth={3} />}
              </span>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        layout
        className={cn(
          "mt-4 rounded-lg border p-3.5 transition-colors sm:p-4",
          selected
            ? "border-[#2D4A62] bg-[linear-gradient(180deg,#14243A,#101B2C)]"
            : "border-[#263A50] bg-[#0D1726]",
        )}
      >
        {selectedTrack ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: accent.hex,
                  boxShadow: `0 0 8px ${accent.hex}`,
                }}
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[7.5px] tracking-[0.16em] text-[#70879E]">
                  SELECTED PATH
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[#EEF7FF]">
                  {selectedTrack.title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-[8px] tracking-[0.1em] text-[#607A92] sm:inline">
                SELECTION LOCKS ON CONFIRM
              </span>
              <ArcadeButton
                variant="primary"
                onClick={confirmSelected}
                iconRight={<ArrowRight size={15} aria-hidden="true" />}
              >
                Confirm challenge
              </ArcadeButton>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-[#39516A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#39516A]" />
              </span>
              <p className="font-mono text-[8.5px] tracking-[0.12em] text-[#627A92]">
                SELECT A TRACK TO CONTINUE.
              </p>
            </div>
            <ArcadeButton variant="ghost" disabled iconRight={<Lock size={12} />}>
              Confirm
            </ArcadeButton>
          </div>
        )}
      </motion.div>

      <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[7.5px] tracking-[0.14em] text-[#52687E]">
        <PixelStar size={7} />
        ONE TRACK PER SQUAD · THE CHOICE IS FINAL
      </div>

      <Modal
        open={guardOpen}
        onClose={() => setGuardOpen(false)}
        title="SIGNAL ALIGNMENT"
        paper
      >
        <div className="text-[#062031]">
          <p className="font-mono text-[8.5px] leading-[1.9] tracking-[0.12em] text-[#2A5B69]">
            NEXT CHAPTER ALIGNMENT
          </p>
          <h3 className="heading-display mt-2 text-2xl">
            This path is not part of the recorded chapter.
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#23505F]">
            The mission sequence that follows is aligned to{" "}
            <strong>AI-Enabled Hardware</strong>. Switch to that path to
            continue the story, or keep exploring all four challenge tracks.
          </p>
          <div className="mt-5 grid gap-2">
            <ArcadeButton variant="dark" onClick={alignStoryPath}>
              Align &amp; continue
            </ArcadeButton>
            <ArcadeButton variant="ghost" onClick={() => setGuardOpen(false)}>
              Keep exploring
            </ArcadeButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}
