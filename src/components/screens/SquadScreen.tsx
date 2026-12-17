import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Link2,
  Pencil,
  Radio,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { Modal } from "@/components/ui/Modal";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite } from "@/components/arcade/PixelSprite";
import { SQUAD_SLOTS } from "@/lib/constants";
import type { MissionAction } from "@/lib/story";
import type { MissionState, Player } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

interface SquadScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  notify: (message: string, tone?: "info" | "error") => void;
}

interface InviteDialogProps {
  slot: Player | null;
  initialName: string;
  editing: boolean;
  existingNames: string[];
  onClose: () => void;
  onJoin: (player: Player) => void;
}

function InviteDialog({
  slot,
  initialName,
  editing,
  existingNames,
  onClose,
  onJoin,
}: InviteDialogProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [linking, setLinking] = useState(false);
  const timerRef = useRef<number | null>(null);
  const sound = useUiSound();

  useEffect(() => {
    if (slot) {
      setName(initialName);
      setError(null);
      setLinking(false);
    }
  }, [slot, initialName]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!slot) return null;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (linking || !slot) return;
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Enter a player name with at least 2 characters.");
      return;
    }
    if (trimmed.length > 24) {
      setError("Player names are limited to 24 characters.");
      return;
    }
    if (!/^[\p{L}][\p{L}\p{M} .'-]*$/u.test(trimmed)) {
      setError("Use letters, spaces, apostrophes or hyphens only.");
      return;
    }
    if (
      existingNames.some(
        (existing) => existing.toLowerCase() === trimmed.toLowerCase(),
      )
    ) {
      setError("That player is already linked to this squad.");
      return;
    }

    setError(null);
    setLinking(true);
    sound.play("join");
    timerRef.current = window.setTimeout(() => {
      onJoin({ ...slot, name: trimmed });
      onClose();
    }, 1100);
  }

  return (
    <Modal
      open={Boolean(slot)}
      onClose={onClose}
      title={`${editing ? "PLAYER EDIT" : "PLAYER LINK"} // 0${slot.number}`}
      hideClose={linking}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex items-center gap-4 rounded-lg border border-[#2A405A] bg-[#0B1726] p-3">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded border border-[#2F4B66] bg-[#102135]">
            <PixelSprite name={slot.sprite} size={44} />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[8px] tracking-[0.18em] text-[#6E879F]">
              INVITATION CHANNEL
            </p>
            <p className="mt-1 font-pixel text-[10px] leading-[1.8] text-[#E7F4FF]">
              PLAYER 0{slot.number}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#8FA6BD]">
              {editing
                ? "The channel is open. Update this player's linked name for the same slot."
                : slot.role === "Captain"
                  ? "The channel is open. Enter your name to lock the captain slot."
                  : "The channel is open. Enter this player's name to lock the signal."}
            </p>
          </div>
        </div>

        <label
          htmlFor="invite-name"
          className="mt-5 block font-mono text-[9px] tracking-[0.18em] text-[#A9BDD2]"
        >
          PLAYER NAME
        </label>
        <input
          id="invite-name"
          className="arcade-input mt-2"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (error) setError(null);
          }}
          placeholder="Enter player name"
          autoComplete="off"
          maxLength={24}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "invite-error" : "invite-help"}
          disabled={linking}
          autoFocus
        />
        {error ? (
          <p
            id="invite-error"
            className="mt-2 font-mono text-[9px] leading-relaxed text-[#FFB4C6]"
          >
            {error}
          </p>
        ) : (
          <p
            id="invite-help"
            className="mt-2 font-mono text-[8px] tracking-[0.08em] leading-relaxed text-[#627A92]"
          >
            {editing
              ? `PLAYER 0${slot.number} WILL KEEP THE SAME SLOT WITH THE NEW NAME.`
              : `PLAYER 0${slot.number} WILL RECEIVE A LINKED SIGNAL.`}
          </p>
        )}

        {linking && (
          <div
            className="mt-4 rounded border border-[#1F4A60] bg-[#081824] px-3 py-2.5"
            aria-live="polite"
          >
            <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-[#A5F3FC]">
              <Radio size={12} className="animate-pulse" aria-hidden="true" />
              {editing
                ? `UPDATING PLAYER 0${slot.number}...`
                : `LINKING PLAYER 0${slot.number}...`}
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded bg-[#0C2A3A]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A5F3FC]"
                initial={{ width: "6%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.05, ease: "easeInOut" }}
              />
            </div>
          </div>
        )}

        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
          <ArcadeButton
            type="submit"
            variant="primary"
            disabled={linking}
            iconLeft={
              linking ? (
                <Link2 size={15} className="animate-pulse" aria-hidden="true" />
              ) : (
                <UserPlus size={15} aria-hidden="true" />
              )
            }
          >
            {linking
              ? editing
                ? "Saving..."
                : "Linking..."
              : editing
                ? "Save changes"
                : "Confirm join"}
          </ArcadeButton>
          <ArcadeButton
            variant="ghost"
            onClick={onClose}
            disabled={linking}
            aria-label="Cancel invitation"
          >
            Cancel
          </ArcadeButton>
        </div>
      </form>
    </Modal>
  );
}

function SquadSlots({
  members,
  onInvite,
  onEdit,
}: {
  members: Player[];
  onInvite: (slot: Player) => void;
  onEdit: (member: Player) => void;
}) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {[1, 2, 3, 4].map((number) => {
        const member = members.find((item) => item.number === number);
        const slot = SQUAD_SLOTS.find((item) => item.number === number);
        const index = String(number).padStart(2, "0");

        if (member) {
          return (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center gap-3 overflow-hidden rounded-lg border border-[#2D4A62] bg-[linear-gradient(180deg,#14253A,#101C2D)] p-3"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-[#2B5269] bg-[#0A1A2B]">
                <PixelSprite name={member.sprite} size={40} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.16em] text-[#6E879F]">
                  <span>PLAYER {index}</span>
                  {member.role === "Captain" && (
                    <span className="rounded-sm border border-[#F5C451]/40 bg-[#F5C451]/10 px-1 py-0.5 text-[7px] text-[#FDE2AE]">
                      CAPTAIN
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate font-display text-lg font-bold leading-tight text-[#F4F7FB]">
                  {member.name}
                </p>
                <p className="mt-0.5 flex items-center gap-1 font-mono text-[7.5px] tracking-[0.12em] text-[#5FBFA0]">
                  <CheckCircle2 size={9} aria-hidden="true" />
                  SIGNAL LOCKED
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEdit(member)}
                className="flex min-h-9 shrink-0 items-center gap-1 rounded border border-[#3B607A] bg-[#102236] px-2 py-1.5 font-mono text-[8px] tracking-[0.1em] text-[#C6E9F5] transition-colors hover:border-[#67E8F9] hover:bg-[#132B41]"
                aria-label={`Edit player ${index} name`}
              >
                <Pencil size={11} aria-hidden="true" />
                EDIT
              </button>
            </motion.div>
          );
        }

        return (
          <div
            key={`empty-${number}`}
            className="relative flex items-center gap-3 rounded-lg border border-dashed border-[#34485F] bg-[#0B1625]/70 p-3"
          >
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded border border-dashed border-[#30475D] bg-[#0A1421]">
              {slot && (
                <PixelSprite
                  name={slot.sprite}
                  size={40}
                  className="opacity-[0.14] grayscale"
                />
              )}
              <UserPlus
                size={14}
                className="absolute text-[#526D86]"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[8px] tracking-[0.16em] text-[#61788F]">
                PLAYER {index}
                {slot?.role === "Captain" ? " · CAPTAIN" : ""}
              </p>
              <p className="mt-1 font-display text-[15px] font-semibold uppercase tracking-wide text-[#8299AF]">
                Slot open
              </p>
              <p className="mt-0.5 font-mono text-[7.5px] tracking-[0.12em] text-[#4D6379]">
                AWAITING SIGNAL
              </p>
            </div>
            <button
              type="button"
              onClick={() => slot && onInvite(slot)}
              className="flex min-h-9 shrink-0 items-center gap-1 rounded border border-[#3B607A] bg-[#102236] px-2 py-1.5 font-mono text-[8px] tracking-[0.1em] text-[#C6E9F5] transition-colors hover:border-[#67E8F9] hover:bg-[#132B41]"
              aria-label={`Link player ${index}`}
            >
              <UserPlus size={11} aria-hidden="true" />
              LINK
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function SquadScreen({
  state,
  dispatch,
  notify,
}: SquadScreenProps) {
  const [inviteSlot, setInviteSlot] = useState<Player | null>(null);
  const sound = useUiSound();
  const isComplete = state.stage === "squadConfirmed";
  const count = state.squad.members.length;
  const editingMember = inviteSlot
    ? (state.squad.members.find((member) => member.id === inviteSlot.id) ?? null)
    : null;
  const captainLinked = state.squad.members.some((member) => member.id === "p1");
  const missingCopy =
    count === 0
      ? "Four signals still missing."
      : count === 1
        ? "Three signals still missing."
        : count === 2
          ? "Two signals still missing."
          : "One signal still missing.";

  function handleJoin(player: Player) {
    const isEdit = state.squad.members.some((member) => member.id === player.id);
    if (isEdit) {
      dispatch({ type: "EDIT_PLAYER", player });
      notify(`PLAYER 0${player.number} NAME UPDATED`);
    } else {
      const willComplete = state.squad.members.length === 3;
      dispatch({ type: "JOIN_PLAYER", player });
      notify(`PLAYER 0${player.number} HAS JOINED THE SQUAD`);
      if (willComplete) sound.play("success");
    }
    setInviteSlot(null);
  }

  if (isComplete) {
    return (
      <div className="content-column">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-[#6F859B]">MISSION 01 // CLEARANCE</span>
          <StatusPill tone="green" dot>
            COMPLETE
          </StatusPill>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="panel-cyan relative overflow-hidden px-5 py-6 sm:px-8 sm:py-8"
          aria-labelledby="squad-confirmed-title"
        >
          <div className="panel-cyan-content">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] tracking-[0.2em] text-[#0B5167]">
                  SYSTEM CONFIRMATION / 01
                </p>
                <h1
                  id="squad-confirmed-title"
                  className="headline-pixel text-shadow-pixel mt-3 text-[clamp(1.2rem,5.4vw,2.35rem)] text-[#062031]"
                >
                  SQUAD
                  <br />
                  CONFIRMED
                </h1>
              </div>
              <motion.div
                initial={{ scale: 1.35, rotate: -4, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.18, duration: 0.36 }}
                className="flex items-center gap-1.5 rounded-md border-2 border-[#0B6B4D] bg-[#0C7A57] px-3 py-2 font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#E9FFF7] shadow-[0_3px_0_#064430]"
              >
                <Check size={13} strokeWidth={3} aria-hidden="true" />
                MISSION 01 COMPLETED
              </motion.div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <motion.span
                    key={step}
                    initial={{ opacity: 0, scaleX: 0.2 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.25 + step * 0.08, duration: 0.3 }}
                    className="h-2 w-9 origin-left rounded-[1px] bg-[#0B8A96] sm:w-12"
                  />
                ))}
              </div>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#0B5167]">
                SQUAD MEMBERS — 4/4
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {state.squad.members.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.08, duration: 0.3 }}
                  className="rounded border border-[#0A2A3C]/25 bg-white/45 p-2.5"
                >
                  <div className="flex items-center gap-2">
                    <PixelSprite name={member.sprite} size={28} />
                    <div className="min-w-0">
                      <p className="font-mono text-[7px] tracking-[0.12em] text-[#2A5B69]">
                        PLAYER 0{member.number}
                      </p>
                      <p className="truncate font-display text-[13px] font-bold text-[#062031]">
                        {member.name}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[8px] tracking-[0.1em] text-[#2A5B69]">
                4/4 SIGNALS LINKED · MISSION 02 UNSEALED
              </p>
              <ArcadeButton
                variant="dark"
                onClick={() => dispatch({ type: "OPEN_CHALLENGES" })}
                iconRight={<ArrowRight size={15} aria-hidden="true" />}
              >
                Proceed to Mission 02
              </ArcadeButton>
            </div>
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.35 }}
          className="arcade-card mt-3 flex items-center gap-3 p-4"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#2A4058] bg-[#0C1828]">
            <Link2 size={16} className="text-[#67E8F9]" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[8px] tracking-[0.16em] text-[#67E8F9]">
              MISSION 02 UNLOCKED
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-[#E8F1FA]">
              Choose your challenge.
            </p>
          </div>
          <span className="font-mono text-[8px] tracking-[0.14em] text-[#61788F]">
            FOUR PATHS
          </span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">
          MISSION 01 // SQUAD FORMATION
        </span>
        <StatusPill tone="cyan" dot>
          4/4 REQUIRED
        </StatusPill>
      </div>

      <div className="mb-5">
        <h1 className="screen-title text-[clamp(1.9rem,7.4vw,3rem)] text-[#F4F7FB]">
          ASSEMBLE YOUR SQUAD.
        </h1>
        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
          The system requires four linked players. You are Player 01. Enter your
          own name to lock the captain slot, then link three more signals to
          unseal Mission 02.
        </p>
      </div>

      <div className="panel-cyan px-4 py-4 sm:px-5">
        <div className="panel-cyan-content">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[8px] tracking-[0.18em] text-[#0B5167]">
                SQUAD MEMBERS — {count}/4
              </p>
              <p className="mt-1 font-display text-lg font-bold leading-tight text-[#062031] sm:text-xl">
                {count < 4 ? missingCopy : "Squad complete."}
              </p>
            </div>
            <div className="flex items-baseline gap-1 text-[#062031]">
              <span className="font-pixel text-xl leading-none sm:text-2xl">
                {count}
              </span>
              <span className="font-mono text-[10px] opacity-60">/4</span>
            </div>
          </div>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className="h-2 flex-1 overflow-hidden rounded-[1px] border border-[#062031]/15 bg-[#062031]/10"
              >
                <motion.div
                  initial={false}
                  animate={{ width: step <= count ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-[#0A8A9C] to-[#22D3EE]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <SquadSlots
          members={state.squad.members}
          onInvite={(slot) => {
            sound.play("select");
            setInviteSlot(slot);
          }}
          onEdit={(member) => {
            sound.play("select");
            setInviteSlot(member);
          }}
        />
      </div>

      {count === 4 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 flex flex-col gap-3 rounded-lg border border-[#245544] bg-[linear-gradient(180deg,#0F2A23,#0B1D19)] p-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2
              size={16}
              className="shrink-0 text-[#34D399]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-mono text-[7.5px] tracking-[0.16em] text-[#6FAF95]">
                SQUAD READY — 4/4
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold text-[#F0FFF9]">
                All four signals are linked.
              </p>
            </div>
          </div>
          <ArcadeButton
            variant="primary"
            onClick={() => {
              sound.play("success");
              dispatch({ type: "SQUAD_COMPLETE" });
            }}
            iconRight={<ArrowRight size={15} aria-hidden="true" />}
            className="w-full sm:w-auto"
          >
            Continue to Mission 02
          </ArcadeButton>
        </motion.div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#223348] pt-4">
        <div className="flex items-center gap-2 font-mono text-[8px] tracking-[0.12em] text-[#5E758C]">
          <ShieldCheck size={12} className="text-[#34D399]" aria-hidden="true" />
          {captainLinked
            ? "PLAYER 01 LINKED · CAPTAIN"
            : "PLAYER 01 SLOT OPEN · CAPTAIN"}
        </div>
        <div className="flex items-center gap-2 font-mono text-[8px] tracking-[0.12em] text-[#5E758C]">
          <Users size={12} aria-hidden="true" />
          INVITE CHANNEL OPEN
        </div>
      </div>

      <InviteDialog
        slot={inviteSlot}
        initialName={editingMember?.name ?? ""}
        editing={Boolean(editingMember)}
        existingNames={state.squad.members
          .filter((member) => member.id !== editingMember?.id)
          .map((member) => member.name)}
        onClose={() => setInviteSlot(null)}
        onJoin={handleJoin}
      />
    </div>
  );
}
