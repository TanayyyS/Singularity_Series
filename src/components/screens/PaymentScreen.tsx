import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Check,
  CheckCircle2,
  LockKeyhole,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite } from "@/components/arcade/PixelSprite";
import { PAYMENT_REFERENCE } from "@/lib/constants";
import { getTrack } from "@/lib/tracks";
import { formatTimestamp } from "@/lib/utils";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { useUiSound } from "@/hooks/useSound";

interface PaymentScreenProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
}

const PAYMENT_STEPS = [
  "OPENING SECURE CHANNEL",
  "VERIFYING TEAM ALLOCATION",
  "CONFIRMING TEAM CONTRIBUTION",
  "ISSUING PARTICIPATION RECEIPT",
];

const QR_GRID = 29;

function qrFinderValue(x: number, y: number, originX: number, originY: number) {
  const dx = x - originX;
  const dy = y - originY;
  if (dx < 0 || dx > 6 || dy < 0 || dy > 6) return null;
  const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
  return ring === 3 || ring <= 1;
}

function qrModuleOn(x: number, y: number): boolean {
  const topLeft = qrFinderValue(x, y, 0, 0);
  if (topLeft !== null) return topLeft;
  const topRight = qrFinderValue(x, y, QR_GRID - 7, 0);
  if (topRight !== null) return topRight;
  const bottomLeft = qrFinderValue(x, y, 0, QR_GRID - 7);
  if (bottomLeft !== null) return bottomLeft;

  const alignX = x - (QR_GRID - 9);
  const alignY = y - (QR_GRID - 9);
  if (alignX >= 0 && alignX <= 4 && alignY >= 0 && alignY <= 4) {
    const ring = Math.max(Math.abs(alignX - 2), Math.abs(alignY - 2));
    return ring === 2 || ring === 0;
  }

  if (x === 6 && y > 7 && y < QR_GRID - 7) return y % 2 === 0;
  if (y === 6 && x > 7 && x < QR_GRID - 7) return x % 2 === 0;

  const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return hash - Math.floor(hash) > 0.52;
}

function DemoQrCode() {
  const cells: Array<{ x: number; y: number }> = [];
  for (let y = 0; y < QR_GRID; y += 1) {
    for (let x = 0; x < QR_GRID; x += 1) {
      if (qrModuleOn(x, y)) {
        cells.push({ x, y });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${QR_GRID} ${QR_GRID}`}
      className="h-full w-full"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Simulated payment QR code. Not scannable."
    >
      <rect width={QR_GRID} height={QR_GRID} fill="#F9FCFE" />
      <g fill="#062031">
        {cells.map(({ x, y }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
        ))}
      </g>
    </svg>
  );
}

function PaymentQr({
  state,
  onBack,
  onScan,
  reduceMotion,
}: {
  state: MissionState;
  onBack: () => void;
  onScan: () => void;
  reduceMotion: boolean | null;
}) {
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName.trim();

  return (
    <div className="content-column">
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-xl border border-[#2B445D] bg-[#07111D] px-5 py-7 sm:px-7 sm:py-8">
        <span className="scan-sweep" aria-hidden="true" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusPill tone="amber" dot>
              PAYMENT CHANNEL
            </StatusPill>
            <span className="flex items-center gap-1.5 font-mono text-[7.5px] tracking-[0.12em] text-[#5F7A92]">
              <LockKeyhole size={10} aria-hidden="true" />
              DEMO CHECKOUT
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
            <div className="mx-auto w-full max-w-[220px]">
              <div className="relative overflow-hidden rounded-lg border-[3px] border-[#67E8F9] bg-[#F9FCFE] p-2.5 shadow-[0_0_0_3px_#0B2A3A,0_0_28px_rgba(34,211,238,0.22)]">
                <div className="relative aspect-square overflow-hidden rounded-[2px]">
                  <DemoQrCode />
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[16%] bg-gradient-to-b from-transparent via-[#22D3EE]/55 to-transparent"
                      animate={{ y: ["-20%", "520%"] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[8px] tracking-[0.2em] text-[#6D8CA3]">
                SCAN TO CONFIRM
              </p>
              <p className="mt-1 font-display text-2xl font-bold leading-tight text-[#EDF6FF]">
                ₹1,000
                <span className="ml-1.5 font-mono text-[9px] font-normal tracking-[0.12em] text-[#7C95AC]">
                  / TEAM
                </span>
              </p>
              <p className="mt-1 font-mono text-[8px] tracking-[0.1em] text-[#627F97]">
                {projectName} · {track?.shortTitle.toUpperCase() ?? "AI HARDWARE"}
              </p>

              <div className="mt-3 space-y-1.5 rounded-lg border border-[#1D3548] bg-[#091723] p-3">
                {[
                  "OPEN YOUR PAYMENT APP",
                  "SCAN THE DEMO CODE",
                  "CONFIRM THE ₹1,000 TEAM FEE",
                ].map((step, index) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border border-[#2E4A63] font-mono text-[7px] text-[#67E8F9]">
                      {index + 1}
                    </span>
                    <span className="font-mono text-[7.5px] tracking-[0.08em] text-[#A7BDD1]">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 rounded border border-[#6B5A2A] bg-[#211B0B] px-3 py-2.5">
            <p className="flex items-start gap-2 font-mono text-[7px] leading-relaxed tracking-[0.08em] text-[#F5D98D]">
              <ShieldCheck size={11} className="mt-px shrink-0" aria-hidden="true" />
              SIMULATED QR CODE FOR THIS FILMING PROP. NO REAL PAYMENT, UPI OR
              BANK DETAILS ARE INVOLVED.
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <ArcadeButton
              variant="amber"
              size="lg"
              className="flex-1"
              onClick={onScan}
              iconLeft={<QrCode size={15} aria-hidden="true" />}
            >
              Simulate payment scan
            </ArcadeButton>
            <ArcadeButton
              variant="ghost"
              size="lg"
              onClick={onBack}
              iconLeft={<ArrowLeft size={15} aria-hidden="true" />}
            >
              Back
            </ArcadeButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentProcessing({
  state,
  onComplete,
  reduceMotion,
}: {
  state: MissionState;
  onComplete: () => void;
  reduceMotion: boolean | null;
}) {
  const [progress, setProgress] = useState(4);
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName.trim();

  useEffect(() => {
    let value = 4;
    const interval = window.setInterval(
      () => {
        value = Math.min(97, value + 3);
        setProgress(value);
      },
      reduceMotion ? 24 : 105,
    );
    const timeout = window.setTimeout(onComplete, reduceMotion ? 900 : 3600);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [onComplete, reduceMotion]);

  const stepIndex = Math.min(
    PAYMENT_STEPS.length - 1,
    Math.floor((progress / 100) * PAYMENT_STEPS.length),
  );

  return (
    <div className="content-column">
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-xl border border-[#2B445D] bg-[#07111D] px-5 py-8 sm:px-7 sm:py-10">
        <span className="scan-sweep" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <StatusPill tone="amber" dot>
              PAYMENT CHANNEL
            </StatusPill>
            <span className="flex items-center gap-1.5 font-mono text-[7.5px] tracking-[0.12em] text-[#5F7A92]">
              <LockKeyhole size={10} aria-hidden="true" />
              SECURE LINK
            </span>
          </div>

          <div className="mt-7 text-center">
            <motion.div
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#2A5568] bg-[#0A2231]"
            >
              <Banknote size={24} className="text-[#67E8F9]" aria-hidden="true" />
            </motion.div>
            <p className="mt-4 font-pixel text-[10px] leading-[1.9] text-[#E8F8FF] sm:text-xs">
              PROCESSING TEAM
              <br />
              CONFIRMATION...
            </p>
            <p className="mt-2 font-mono text-[8px] tracking-[0.12em] text-[#627F97]">
              ₹1,000 · {projectName} · {track?.shortTitle.toUpperCase() ?? "AI HARDWARE"}
            </p>
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.12em] text-[#6D8CA3]">
              <span className="flex items-center gap-1.5">
                <Sparkles size={10} className="animate-pulse" aria-hidden="true" />
                {PAYMENT_STEPS[stepIndex]}
              </span>
              <span className="tabular-nums text-[#B7E8F2]">
                {progress.toString().padStart(3, "0")}%
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-[1px] border border-[#1F4358] bg-[#04101A]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#0E7C91] via-[#22D3EE] to-[#F5C451]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>
          </div>

          <div className="mt-5 space-y-1.5 rounded-lg border border-[#1D3548] bg-[#091723] p-3">
            {PAYMENT_STEPS.map((step, index) => (
              <div key={step} className="flex items-center gap-2">
                <span
                  className={
                    index < stepIndex
                      ? "flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0C7A57] text-white"
                      : index === stepIndex
                        ? "flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#F5C451]"
                        : "flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#30465B]"
                  }
                >
                  {index < stepIndex ? (
                    <Check size={8} strokeWidth={3} aria-hidden="true" />
                  ) : index === stepIndex ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451] blink" />
                  ) : null}
                </span>
                <span
                  className={
                    index <= stepIndex
                      ? "font-mono text-[7.5px] tracking-[0.1em] text-[#A7BDD1]"
                      : "font-mono text-[7.5px] tracking-[0.1em] text-[#4F657B]"
                  }
                >
                  {step}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center font-mono text-[7px] tracking-[0.16em] text-[#4F657B]">
            DO NOT CLOSE THIS WINDOW
          </p>
        </div>
      </div>
    </div>
  );
}

export function PaymentScreen({ state, dispatch }: PaymentScreenProps) {
  const [phase, setPhase] = useState<"summary" | "qr" | "processing">(
    "summary",
  );
  const reduceMotion = useReducedMotion();
  const sound = useUiSound();
  const track = getTrack(state.challenge.trackId);
  const projectName = state.idea.projectName.trim();

  if (state.stage === "paymentConfirmed") {
    return (
      <div className="content-column">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-[#6F859B]">EPISODE 04 // CONFIRMATION</span>
          <StatusPill tone="green" dot>
            CONFIRMED
          </StatusPill>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="panel-cyan relative overflow-hidden px-5 py-7 sm:px-8 sm:py-9"
          aria-labelledby="payment-success-title"
        >
          <div className="pointer-events-none absolute -right-7 -top-8 opacity-[0.1]" aria-hidden="true">
            <PixelSprite name="captain" size={140} />
          </div>
          <div className="panel-cyan-content">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <div className="flex items-center gap-2">
                  <BadgeCheck size={15} className="text-[#0A6B55]" aria-hidden="true" />
                  <p className="font-mono text-[8px] tracking-[0.2em] text-[#0B5167]">
                    TEAM CONFIRMATION / 04
                  </p>
                </div>
                <h1
                  id="payment-success-title"
                  className="headline-pixel text-shadow-pixel mt-3 text-[clamp(1.2rem,5.3vw,2.3rem)] leading-[1.55] text-[#062031]"
                >
                  PAYMENT
                  <br />
                  SUCCESSFUL
                </h1>
                <p className="mt-3 font-pixel text-[8.5px] leading-[1.8] text-[#0A6B55]">
                  PARTICIPATION CONFIRMED.
                </p>
                <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[#23505F]">
                  Your team&apos;s place at Singularity 2.0 is confirmed. Food
                  and stay are included.
                </p>
              </div>
              <div className="stamp-in flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-2 border-[#0A6B55]">
                <div className="flex h-[86px] w-[86px] items-center justify-center rounded-full border border-dashed border-[#0A6B55]/60">
                  <div className="text-center">
                    <Check size={25} strokeWidth={3} className="mx-auto text-[#0A6B55]" aria-hidden="true" />
                    <span className="mt-1 block font-mono text-[6.5px] tracking-[0.1em] text-[#0A6B55]">
                      TOP 50
                      <br />
                      CONFIRMED
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <section className="arcade-card p-4">
            <div className="flex items-center gap-2">
              <ReceiptText size={13} className="text-[#67E8F9]" aria-hidden="true" />
              <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
                PAYMENT RECEIPT
              </h2>
            </div>
            <dl className="mt-3 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">TEAM</dt>
                <dd className="font-display text-[13px] font-semibold text-[#EDF6FF]">{projectName}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">AMOUNT</dt>
                <dd className="font-display text-[15px] font-bold text-[#F5C451]">₹1,000</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">REFERENCE</dt>
                <dd className="font-mono text-[8px] tracking-[0.08em] text-[#67E8F9]">{PAYMENT_REFERENCE}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">STATUS</dt>
                <dd className="font-mono text-[8px] tracking-[0.1em] text-[#34D399]">CONFIRMED</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.1em] text-[#677F96]">TIME</dt>
                <dd className="font-mono text-[7.5px] tracking-[0.03em] text-[#A9C0D4]">
                  {formatTimestamp(state.payment.confirmedAt)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="arcade-card p-4">
            <div className="flex items-center gap-2">
              <Users size={13} className="text-[#F5C451]" aria-hidden="true" />
              <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
                CONFIRMED TEAM
              </h2>
            </div>
            <p className="mt-2 font-display text-lg font-bold leading-tight text-[#F4F7FB]">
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
                  <span className="truncate font-mono text-[7.5px] tracking-[0.04em] text-[#C5D7E7]">
                    {member.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-1.5 border-t border-[#223348] pt-2.5 font-mono text-[7px] tracking-[0.1em] text-[#5FBFA0]">
              <Utensils size={9} aria-hidden="true" />
              FOOD &amp; STAY INCLUDED
            </div>
          </section>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-[#223348] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 font-mono text-[8px] tracking-[0.1em] text-[#5E758C]">
            <ShieldCheck size={11} aria-hidden="true" />
            PARTICIPATION STATUS / CONFIRMED
          </p>
          <ArcadeButton
            variant="primary"
            onClick={() => dispatch({ type: "OPEN_CHECKIN" })}
            iconRight={<ArrowRight size={15} aria-hidden="true" />}
            className="w-full sm:w-auto"
          >
            Proceed to event arrival
          </ArcadeButton>
        </div>
      </div>
    );
  }

  if (phase === "processing") {
    return (
      <PaymentProcessing
        state={state}
        reduceMotion={reduceMotion}
        onComplete={() => {
          sound.play("success");
          dispatch({ type: "PAYMENT_SUCCESS" });
        }}
      />
    );
  }

  if (phase === "qr") {
    return (
      <PaymentQr
        state={state}
        reduceMotion={reduceMotion}
        onBack={() => {
          sound.play("select");
          setPhase("summary");
        }}
        onScan={() => {
          sound.play("select");
          setPhase("processing");
        }}
      />
    );
  }

  return (
    <div className="content-column">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-[#6F859B]">EPISODE 04 // TEAM CONFIRMATION</span>
        <StatusPill tone="green" dot>
          TOP 50 SHORTLISTED
        </StatusPill>
      </div>

      <div className="mb-5">
        <h1 className="screen-title text-[clamp(1.8rem,7.1vw,3rem)] text-[#F4F7FB]">
          SHORTLISTED TEAM
          <br className="sm:hidden" /> CONFIRMATION.
        </h1>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-[#8FA4BA] sm:text-[14.5px]">
          Your team has earned a place in the Top 50. Confirm the team
          contribution to lock participation.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="panel-cyan relative overflow-hidden px-5 py-6 sm:px-7 sm:py-7" aria-labelledby="payment-summary-title">
          <div className="pointer-events-none absolute -bottom-6 -right-5 opacity-[0.12]" aria-hidden="true">
            <PixelSprite name="rover" size={110} />
          </div>
          <div className="panel-cyan-content">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] tracking-[0.18em] text-[#0B5167]">
                  AMOUNT DUE / TEAM
                </p>
                <div className="mt-2 flex items-baseline gap-2 text-[#062031]">
                  <span className="font-display text-[clamp(2.4rem,10vw,3.6rem)] font-bold leading-none tracking-[-0.05em]">
                    ₹1,000
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.14em] text-[#2A5B69]">
                    / TEAM
                  </span>
                </div>
                <p className="mt-2 font-mono text-[8px] tracking-[0.1em] text-[#2A5B69]">
                  ONE CONTRIBUTION PER SHORTLISTED TEAM
                </p>
              </div>
              <div className="rounded-md border border-[#0A6B55]/25 bg-[#0C7A57]/10 px-3 py-2 text-center">
                <p className="font-mono text-[7px] tracking-[0.12em] text-[#0A6B55]">
                  QUALIFICATION
                </p>
                <p className="mt-0.5 font-pixel text-[11px] text-[#0A6B55]">TOP 50</p>
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#062031]/15 border-y border-[#062031]/15">
              <div className="flex items-center justify-between gap-3 py-2.5">
                <span className="font-mono text-[8px] tracking-[0.1em] text-[#2A5B69]">
                  TEAM
                </span>
                <span className="font-display text-sm font-bold text-[#062031]">
                  {projectName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <span className="font-mono text-[8px] tracking-[0.1em] text-[#2A5B69]">
                  TRACK
                </span>
                <span className="font-mono text-[8px] font-medium tracking-[0.06em] text-[#062031]">
                  {track?.title ?? "AI-ENABLED HARDWARE"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <span className="font-mono text-[8px] tracking-[0.1em] text-[#2A5B69]">
                  INCLUDES
                </span>
                <span className="flex items-center gap-1 font-mono text-[8px] font-medium tracking-[0.06em] text-[#0A6B55]">
                  <Utensils size={10} aria-hidden="true" />
                  FOOD &amp; STAY
                </span>
              </div>
            </div>

            <p className="mt-3 font-mono text-[7.5px] leading-[1.8] tracking-[0.04em] text-[#2A5B69]">
              THIS PAYMENT APPLIES ONLY TO TEAMS SELECTED INTO THE TOP 50. IT IS
              NOT PART OF INITIAL REGISTRATION.
            </p>
          </div>
        </section>

        <aside className="space-y-3">
          <section className="arcade-card p-4">
            <div className="flex items-center gap-2">
              <LockKeyhole size={13} className="text-[#67E8F9]" aria-hidden="true" />
              <h2 className="font-mono text-[8px] tracking-[0.16em] text-[#A9BED1]">
                TEAM CHECK
              </h2>
            </div>
            <div className="mt-3 space-y-2">
              {state.squad.members.map((member) => (
                <div key={member.id} className="flex items-center gap-2">
                  <PixelSprite name={member.sprite} size={22} />
                  <span className="font-mono text-[8px] tracking-[0.06em] text-[#B9CFE2]">
                    PLAYER 0{member.number}
                  </span>
                  <span className="ml-auto truncate font-display text-[12px] font-semibold text-[#EDF6FF]">
                    {member.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-1.5 border-t border-[#223348] pt-2.5 font-mono text-[7px] tracking-[0.1em] text-[#5FBFA0]">
              <CheckCircle2 size={9} aria-hidden="true" />
              4/4 PLAYERS VERIFIED
            </div>
          </section>

          <section className="rounded-lg border border-[#3E4E2A] bg-[#18200F]/50 p-4">
            <p className="font-mono text-[8px] tracking-[0.14em] text-[#A7D08D]">
              PARTICIPATION LOCK
            </p>
            <p className="mt-1 font-display text-lg font-bold leading-tight text-[#ECF7DF]">
              One step to confirm.
            </p>
            <p className="mt-1 font-mono text-[7.5px] leading-relaxed tracking-[0.06em] text-[#89977A]">
              YOUR PLACE IS HELD UNTIL TEAM CONTRIBUTION IS CONFIRMED.
            </p>
            <ArcadeButton
              variant="amber"
              block
              size="lg"
              className="mt-3"
              onClick={() => {
                sound.play("select");
                setPhase("qr");
              }}
              iconRight={<ArrowRight size={15} aria-hidden="true" />}
            >
              Proceed to payment
            </ArcadeButton>
            <p className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[6.5px] tracking-[0.1em] text-[#6F7D62]">
              <ShieldCheck size={8} aria-hidden="true" />
              SECURE TEAM CHECKOUT
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
