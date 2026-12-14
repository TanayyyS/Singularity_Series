import { motion } from "motion/react";
import { ArrowRight, Lock, Plus, TriangleAlert, Users } from "lucide-react";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { PixelSprite, PixelStar } from "@/components/arcade/PixelSprite";
import { useUiSound } from "@/hooks/useSound";
import type { MissionAction } from "@/lib/story";

interface AccessGrantedScreenProps {
  dispatch: (action: MissionAction) => void;
}

export function AccessGrantedScreen({ dispatch }: AccessGrantedScreenProps) {
  const sound = useUiSound();

  function startSquad() {
    sound.play("select");
    dispatch({ type: "START_SQUAD" });
  }

  return (
    <div className="content-column">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]"
      >
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="panel-cyan arcade-notch relative overflow-hidden px-5 py-6 sm:px-8 sm:py-9"
          aria-labelledby="access-title"
        >
          <div
            className="pointer-events-none absolute -right-5 -top-5 opacity-[0.12]"
            aria-hidden="true"
          >
            <PixelSprite name="spark" size={112} />
          </div>
          <PixelSprite
            name="orb"
            size={30}
            className="float-slow absolute bottom-5 right-5 opacity-25"
          />

          <div className="panel-cyan-content">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill
                tone="cyan"
                className="border-[#062031]/30 bg-[#062031]/10 text-[#063649]"
                dot
              >
                LINK ESTABLISHED
              </StatusPill>
              <span className="font-mono text-[8px] tracking-[0.16em] text-[#0B5167]">
                01 ACTIVE PLAYER
              </span>
            </div>

            <p className="mt-5 font-mono text-[8.5px] font-medium uppercase leading-relaxed tracking-[0.2em] text-[#0B5167] sm:text-[9.5px]">
              Unknown system <span className="opacity-50">·</span> Connection
              established
            </p>

            <h2
              id="access-title"
              className="headline-pixel text-shadow-pixel mt-3 text-[clamp(1.25rem,5.6vw,2.7rem)] text-[#062031]"
            >
              ACCESS
              <br />
              GRANTED.
            </h2>

            <p className="mt-5 font-pixel text-[8px] leading-[1.9] text-[#06384A] sm:text-[9px]">
              WELCOME, PLAYER 01.
            </p>

            <p className="heading-display mt-3 max-w-md text-[clamp(1.25rem,4.2vw,1.8rem)] text-[#062031]">
              ONE SQUAD. MULTIPLE MISSIONS. ONE THRILLING JOURNEY.
            </p>

            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-[#23505F] sm:text-[14.5px]">
              Your next adventure starts with three more.
            </p>

            <div className="mt-6 max-w-sm">
              <ArcadeButton
                variant="dark"
                size="lg"
                block
                onClick={startSquad}
                iconLeft={<Plus size={16} aria-hidden="true" />}
              >
                Add 3 players
              </ArcadeButton>
              <p className="mt-2 text-center font-mono text-[8.5px] tracking-[0.14em] text-[#2C5A68]">
                BUILD YOUR SQUAD OF FOUR.
              </p>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-md border border-[#062031]/15 bg-[#062031] px-3 py-2.5 text-[#FDE2AE]">
              <TriangleAlert
                size={13}
                className="mt-0.5 shrink-0 text-[#F5C451]"
                aria-hidden="true"
              />
              <p className="font-mono text-[8px] leading-[1.8] tracking-[0.08em] sm:text-[8.5px]">
                EXPECT UNEXPECTED CHALLENGES, TOUGH DECISIONS AND MOMENTS WORTH
                REMEMBERING.
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="arcade-card arcade-notch relative flex flex-col overflow-hidden border-[#3D3040] p-5 sm:p-6"
          aria-labelledby="mission-01-title"
        >
          <div
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E855A3] via-[#F5C451] to-[#E855A3]"
            aria-hidden="true"
          />

          <div className="flex items-center justify-between gap-3">
            <span className="font-pixel text-[9px] text-[#F5C451]">
              MISSION 01
            </span>
            <span className="font-mono text-[8px] tracking-[0.18em] text-[#71849B]">
              LOCKED READY
            </span>
          </div>

          <h3
            id="mission-01-title"
            className="heading-display mt-5 text-[clamp(1.6rem,6vw,2.1rem)] text-[#F4F7FB]"
          >
            ASSEMBLE
            <br />
            YOUR SQUAD.
          </h3>

          <div className="mt-5 flex items-center gap-2">
            {[1, 2, 3, 4].map((player) => (
              <div
                key={player}
                className="flex h-10 flex-1 items-center justify-center rounded border border-dashed border-[#3A4C63] bg-[#0D1727]"
                aria-hidden="true"
              >
                <Users size={13} className="text-[#4E6C87]" />
              </div>
            ))}
          </div>

          <p className="mt-3 font-mono text-[9px] tracking-[0.18em] text-[#8EA4BC]">
            4 PLAYERS REQUIRED.
          </p>

          <div className="mt-auto pt-7">
            <ArcadeButton
              variant="pink"
              size="lg"
              block
              onClick={startSquad}
              iconRight={<ArrowRight size={16} aria-hidden="true" />}
            >
              Accept the challenge
            </ArcadeButton>
            <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[7.5px] tracking-[0.16em] text-[#697D93]">
              <Lock size={9} aria-hidden="true" />
              MISSION 02 SEALED UNTIL 4/4
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#223348] pt-3">
            <span className="font-mono text-[7.5px] tracking-[0.16em] text-[#5E7289]">
              SIGNAL CLEARANCE
            </span>
            <span className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className="w-[3px] bg-[#34D399]"
                  style={{ height: `${5 + bar * 2}px` }}
                  aria-hidden="true"
                />
              ))}
              <PixelStar size={8} className="ml-1" />
            </span>
          </div>
        </motion.section>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] tracking-[0.16em] text-[#536980]"
      >
        <span>ACCESS WINDOW / OPEN</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399] shadow-[0_0_6px_#34D399]" />
          PLAYER 01 VERIFIED
        </span>
      </motion.div>
    </div>
  );
}
