import { Cpu, Rocket, ShieldCheck, Users } from "lucide-react";
import { PixelSprite } from "@/components/arcade/PixelSprite";
import { StatusPill } from "@/components/ui/StatusPill";
import { getTrack } from "@/lib/tracks";
import {
  PROJECT_NAME_MAX_LENGTH,
  isValidProjectName,
} from "@/lib/utils";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { cn } from "@/lib/utils";

export function TeamDetails({
  state,
  dispatch,
  dense = false,
}: {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  dense?: boolean;
}) {
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName;
  const nameIsValid = isValidProjectName(projectName);
  const hasStartedTyping = projectName.trim().length > 0;

  return (
    <section
      className={cn(
        "arcade-card overflow-hidden",
        dense ? "p-4" : "p-4 sm:p-5",
      )}
      aria-labelledby="team-details-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-[#2E435C] bg-[#0C1828] font-mono text-[8px] text-[#67E8F9]">
            01
          </span>
          <h2
            id="team-details-title"
            className="font-mono text-[9px] tracking-[0.18em] text-[#D8E7F5]"
          >
            TEAM DETAILS
          </h2>
        </div>
        <StatusPill tone={nameIsValid ? "green" : "amber"} dot>
          {nameIsValid ? "VERIFIED" : "NAME REQUIRED"}
        </StatusPill>
      </div>

      <div className="mt-4 rounded-lg border border-[#263B51] bg-[linear-gradient(180deg,#0E1B2C,#0B1523)] p-3">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-[#2B5068] bg-[#0A2233] shadow-[inset_0_0_18px_rgba(34,211,238,.08)]">
            <Rocket size={22} className="text-[#67E8F9]" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <label
              htmlFor="project-name"
              className="block font-mono text-[7.5px] tracking-[0.18em] text-[#668098]"
            >
              PROJECT / TEAM NAME
            </label>
            <input
              id="project-name"
              className={cn(
                "project-name-input mt-1 w-full",
                hasStartedTyping && !nameIsValid && "text-[#FFB4C6]",
              )}
              value={projectName}
              onChange={(event) =>
                dispatch({
                  type: "SET_PROJECT_NAME",
                  projectName: event.target.value,
                })
              }
              placeholder="Type your project name"
              maxLength={PROJECT_NAME_MAX_LENGTH}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={hasStartedTyping && !nameIsValid}
              aria-describedby="project-name-help"
            />
            <p
              id="project-name-help"
              className={cn(
                "mt-1 font-mono text-[7px] leading-relaxed tracking-[0.08em]",
                nameIsValid ? "text-[#5FBFA0]" : "text-[#7A93AA]",
              )}
            >
              {nameIsValid
                ? "PROJECT IDENTITY ATTACHED TO THIS SUBMISSION."
                : "ENTER AT LEAST 2 CHARACTERS. THIS NAME APPEARS ON REVIEW."}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#223348] pt-3">
          <span className="status-pill status-cyan">
            <Cpu size={9} aria-hidden="true" />
            {(track?.shortTitle ?? "AI Hardware").toUpperCase()}
          </span>
          <span className="font-mono text-[7px] tracking-[0.14em] text-[#586F86]">
            TRACK {track?.index ?? "01"}
          </span>
          <span className="ml-auto font-mono text-[7px] tracking-[0.1em] text-[#586F86]">
            {Math.min(projectName.length, PROJECT_NAME_MAX_LENGTH)}/
            {PROJECT_NAME_MAX_LENGTH}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="font-mono text-[8px] tracking-[0.16em] text-[#72889E]">
          TEAM MEMBERS
        </p>
        <p className="flex items-center gap-1 font-mono text-[7.5px] tracking-[0.12em] text-[#587086]">
          <Users size={10} aria-hidden="true" />
          4/4 LINKED
        </p>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {state.squad.members.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-2.5 rounded-md border border-[#253A50] bg-[#101C2D] p-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#2C455D] bg-[#0A1625]">
              <PixelSprite name={member.sprite} size={27} />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[7px] tracking-[0.1em] text-[#60798F]">
                PLAYER 0{member.number}
              </p>
              <p className="truncate font-display text-[13px] font-semibold leading-tight text-[#EDF5FD]">
                {member.name}
              </p>
              <p className="font-mono text-[6.5px] uppercase tracking-[0.12em] text-[#8A9FB4]">
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-[#223348] pt-3 font-mono text-[7.5px] tracking-[0.1em] text-[#5B7187]">
        <ShieldCheck size={10} className="text-[#34D399]" aria-hidden="true" />
        SQUAD IDENTITY LOCKED BY MISSION 01 CLEARANCE
      </div>

      {!dense && (
        <p className="mt-2 text-[11px] leading-relaxed text-[#73879B]">
          Name the project your squad is submitting. The name is stored only in
          this browser and appears on the review, shortlist and event receipts.
        </p>
      )}
    </section>
  );
}
