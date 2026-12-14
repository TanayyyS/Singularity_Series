import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  MapPin,
  Radio,
  ScanLine,
  ShieldCheck,
  TicketCheck,
  Users,
} from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite, PixelStar } from "@/components/arcade/PixelSprite";
import { CHECKIN_REFERENCE } from "@/lib/constants";
import { getTrack } from "@/lib/tracks";
import { formatTimestamp } from "@/lib/utils";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

interface CheckInScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
}

export function CheckInScreen({ state, dispatch }: CheckInScreenProps) {
  const [checking, setChecking] = useState(false);
  const reduceMotion = useReducedMotion();
  const sound = useUiSound();
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName.trim();

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(
      () => {
        sound.play("success");
        dispatch({ type: "CHECKIN_COMPLETE" });
      },
      reduceMotion ? 650 : 2100,
    );
    return () => window.clearTimeout(timer);
  }, [checking, dispatch, reduceMotion, sound]);

  if (state.stage === "eventConfirmed") {
    return (
      <div className="content-column">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-[#6F859B]">EVENT ARRIVAL // COMPLETE</span>
          <StatusPill tone="green" dot>
            ARRIVED
          </StatusPill>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="panel-cyan relative overflow-hidden px-5 py-7 sm:px-8 sm:py-9"
          aria-labelledby="checkin-complete-title"
        >
          <div className="pointer-events-none absolute -right-6 -top-7 opacity-10" aria-hidden="true">
            <PixelSprite name="bolt" size={130} />
          </div>
          <div className="panel-cyan-content">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <div className="flex items-center gap-2">
                  <TicketCheck size={15} className="text-[#0A6B55]" aria-hidden="true" />
                  <p className="font-mono text-[8px] tracking-[0.2em] text-[#0B5167]">
                    VENUE TERMINAL / 05
                  </p>
                </div>
                <h1
                  id="checkin-complete-title"
                  className="headline-pixel text-shadow-pixel mt-3 text-[clamp(1.05rem,4.8vw,2.1rem)] leading-[1.6] text-[#062031]"
                >
                  EVENT CHECK-IN
                  <br />
                  COMPLETE
                </h1>
                <p className="mt-3 font-pixel text-[8.5px] leading-[1.8] text-[#0A6B55]">
                  PARTICIPATION CONFIRMED.
                </p>
                <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[#23505F]">
                  {projectName} is checked in at Singularity 2.0. The team is
                  cleared to enter the event experience.
                </p>
              </div>
              <div className="stamp-in flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-2 border-[#0A6B55]">
                <div className="flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full border border-dashed border-[#0A6B55]/60 text-[#0A6B55]">
                  <Check size={24} strokeWidth={3} aria-hidden="true" />
                  <span className="mt-1 font-mono text-[6px] tracking-[0.1em]">
                    ARRIVAL
                    <br />
                    VERIFIED
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <section className="arcade-card p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users size={13} className="text-[#67E8F9]" aria-hidden="true" />
                <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
                  CHECKED-IN TEAM
                </h2>
              </div>
              <span className="font-mono text-[7px] tracking-[0.1em] text-[#34D399]">
                4/4 PRESENT
              </span>
            </div>
            <p className="mt-2 font-display text-xl font-bold leading-tight text-[#F4F7FB]">
              {projectName}
            </p>
            <p className="mt-0.5 font-mono text-[7.5px] tracking-[0.08em] text-[#748CA3]">
              {track?.title ?? "AI-ENABLED HARDWARE"}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {state.squad.members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-1.5 rounded border border-[#263A50] bg-[#0E1A2A] px-2 py-1.5"
                >
                  <PixelSprite name={member.sprite} size={18} />
                  <span className="truncate font-mono text-[7.5px] text-[#C5D7E7]">
                    {member.name}
                  </span>
                  <CheckCircle2
                    size={9}
                    className="ml-auto shrink-0 text-[#34D399]"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="arcade-card p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={13} className="text-[#F5C451]" aria-hidden="true" />
              <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
                ARRIVAL RECORD
              </h2>
            </div>
            <dl className="mt-3 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">CHECK-IN</dt>
                <dd className="font-mono text-[8px] tracking-[0.08em] text-[#34D399]">COMPLETE</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">REFERENCE</dt>
                <dd className="font-mono text-[8px] tracking-[0.06em] text-[#67E8F9]">
                  {CHECKIN_REFERENCE}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">TIME</dt>
                <dd className="font-mono text-[7.5px] tracking-[0.03em] text-[#A9C0D4]">
                  {formatTimestamp(state.checkIn.completedAt)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">ENTRY</dt>
                <dd className="font-mono text-[8px] tracking-[0.08em] text-[#A9C0D4]">CLEARED</dd>
              </div>
            </dl>
          </section>
        </div>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-4 overflow-hidden rounded-lg border border-[#263B51] bg-[radial-gradient(70%_100%_at_50%_0%,rgba(34,211,238,.06),transparent_70%),#0A1420] px-5 py-6 text-center"
        >
          <div className="flex items-center justify-center gap-1.5 font-mono text-[7.5px] tracking-[0.2em] text-[#5E758C]">
            <PixelStar size={8} />
            MISSION ARCHIVE
            <PixelStar size={8} />
          </div>
          <p className="mt-2 font-display text-lg font-bold text-[#DCE9F5]">
            END OF ASSIGNED MISSIONS.
          </p>
          <p className="mt-1 font-mono text-[7.5px] tracking-[0.12em] text-[#4F657B]">
            TRANSMISSION COMPLETE · NO FURTHER MISSIONS ASSIGNED
          </p>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-[#2B4057] to-transparent" />
        </motion.section>
      </div>
    );
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">EVENT ARRIVAL // PARTICIPANT TERMINAL</span>
        <StatusPill tone="green" dot>
          PARTICIPATION CONFIRMED
        </StatusPill>
      </div>

      <div className="mb-5">
        <h1 className="screen-title text-[clamp(1.9rem,7.4vw,3rem)] text-[#F4F7FB]">
          ARRIVE.
          <br className="sm:hidden" /> CHECK IN.
        </h1>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
          Your team has reached the venue. Confirm arrival at the participant
          terminal to complete the experience.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="relative overflow-hidden rounded-xl border border-[#2B445D] bg-[#07111D] p-5 sm:p-6" aria-labelledby="terminal-title">
          <span className="scan-sweep" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ScanLine size={14} className="text-[#67E8F9]" aria-hidden="true" />
                <h2
                  id="terminal-title"
                  className="font-mono text-[8px] tracking-[0.18em] text-[#A9BED1]"
                >
                  VENUE NODE / LIVE
                </h2>
              </div>
              <span className="font-mono text-[7px] tracking-[0.12em] text-[#5E7C94]">
                ARRIVAL WINDOW OPEN
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded border border-[#2B5068] bg-[#0A2233]">
                <MapPin size={21} className="text-[#F5C451]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[7.5px] tracking-[0.16em] text-[#668098]">
                  SINGULARITY 2.0
                </p>
                <p className="font-display text-xl font-bold leading-tight text-[#F4F7FB]">
                  Participant Terminal
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-[#2B4159] bg-[linear-gradient(180deg,#132135,#0D1929)] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[7.5px] tracking-[0.14em] text-[#6B8298]">
                    TEAM
                  </p>
                  <p className="font-display text-2xl font-bold leading-none text-[#F4F7FB]">
                    {projectName}
                  </p>
                  <p className="mt-1 font-mono text-[7px] tracking-[0.08em] text-[#748CA3]">
                    {track?.shortTitle.toUpperCase() ?? "AI-ENABLED HARDWARE"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[7px] tracking-[0.12em] text-[#6B8298]">
                    PARTICIPATION
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] tracking-[0.08em] text-[#34D399]">
                    CONFIRMED
                  </p>
                  <p className="mt-1 font-mono text-[7px] tracking-[0.1em] text-[#F5C451]">
                    CHECK-IN PENDING
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-[#223348] pt-3">
                {state.squad.members.map((member) => (
                  <div key={member.id} className="flex items-center gap-1.5">
                    <PixelSprite name={member.sprite} size={20} />
                    <div className="min-w-0">
                      <p className="truncate font-display text-[12px] font-semibold text-[#DCEAF7]">
                        {member.name}
                      </p>
                      <p className="font-mono text-[6px] uppercase tracking-[0.1em] text-[#617A91]">
                        Player 0{member.number}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {checking && (
              <div className="mt-4 rounded-lg border border-[#1F4A60] bg-[#081824] px-4 py-4" aria-live="polite">
                <div className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.12em] text-[#A5F3FC]">
                  <Radio size={12} className="animate-pulse" aria-hidden="true" />
                  VERIFYING TEAM ARRIVAL...
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded bg-[#0C2A3A]">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A7F3D0]"
                    initial={{ width: "4%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: reduceMotion ? 0.5 : 2, ease: "easeInOut" }}
                  />
                </div>
                <p className="mt-2 font-mono text-[7px] tracking-[0.1em] text-[#5B7D94]">
                  MATCHING TEAM ROSTER · VENUE NODE 01
                </p>
              </div>
            )}

            {!checking && (
              <ArcadeButton
                variant="primary"
                size="lg"
                block
                className="mt-4"
                onClick={() => {
                  sound.play("select");
                  setChecking(true);
                }}
                iconRight={<BadgeCheck size={16} aria-hidden="true" />}
              >
                Complete event check-in
              </ArcadeButton>
            )}

            <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[7px] tracking-[0.12em] text-[#4F657B]">
              <ShieldCheck size={9} aria-hidden="true" />
              ARRIVAL CONFIRMATION · VENUE ACCESS LOGGED
            </p>
          </div>
        </section>

        <aside className="space-y-3">
          <section className="arcade-card p-4">
            <p className="font-mono text-[8px] tracking-[0.16em] text-[#F5C451]">
              TEAM STATUS
            </p>
            <div className="mt-2 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[7.5px] text-[#667F96]">TOP 50</span>
                <span className="font-mono text-[7.5px] text-[#34D399]">SHORTLISTED</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[7.5px] text-[#667F96]">PAYMENT</span>
                <span className="font-mono text-[7.5px] text-[#34D399]">CONFIRMED</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[7.5px] text-[#667F96]">CHECK-IN</span>
                <span className="font-mono text-[7.5px] text-[#F5C451]">PENDING</span>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-[#2A3E54] bg-[#0C1623] p-4">
            <p className="font-mono text-[7.5px] leading-relaxed tracking-[0.08em] text-[#5E758C]">
              ONE FINAL CONFIRMATION SEPARATES YOUR TEAM FROM THE EVENT FLOOR.
            </p>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-[7px] tracking-[0.12em] text-[#4E647A]">
              <PixelStar size={7} />
              ARRIVAL PROTOCOL 04
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
