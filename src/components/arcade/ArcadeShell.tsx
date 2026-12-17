import type { ReactNode } from "react";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import { STAGE_META } from "@/lib/constants";
import { useUiSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";
import { PixelStar } from "@/components/arcade/PixelSprite";
import type { Stage } from "@/types/mission";

interface ArcadeShellProps {
  stage: Stage;
  storageUnavailable: boolean;
  canGoBack?: boolean;
  onBack?: () => void;
  children: ReactNode;
}

function MissionPips({ active }: { active: number }) {
  return (
    <div
      className="deck-progress"
      role="progressbar"
      aria-label="Mission progress"
      aria-valuemin={0}
      aria-valuemax={3}
      aria-valuenow={active}
    >
      {[1, 2, 3].map((mission) => (
        <span
          key={mission}
          className={cn(
            "deck-pip",
            mission < active && "deck-pip-done",
            mission === active && "deck-pip-active",
          )}
        >
          <i className="deck-pip-block" aria-hidden="true" />
          <span className="hidden xs:inline sm:inline">
            {mission.toString().padStart(2, "0")}
          </span>
        </span>
      ))}
    </div>
  );
}

export function ArcadeShell({
  stage,
  storageUnavailable,
  canGoBack = false,
  onBack,
  children,
}: ArcadeShellProps) {
  const meta = STAGE_META[stage];
  const sound = useUiSound();

  return (
    <div className="arcade-room">
      <div className="room-ambient room-ambient-pink" aria-hidden="true" />
      <div className="room-ambient room-ambient-cyan" aria-hidden="true" />
      <div className="room-stars" aria-hidden="true" />

      <div className="cabinet">
        <span
          className="cabinet-side-rail cabinet-side-rail-left"
          aria-hidden="true"
        />
        <span
          className="cabinet-side-rail cabinet-side-rail-right"
          aria-hidden="true"
        />

        <header className="marquee">
          <div className="marquee-content">
            <div className="flex min-w-0 items-center gap-2 sm:gap-4">
              <PixelStar size={13} className="hidden shrink-0 sm:block" />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="marquee-title">SIGNAL ON!</h1>
                  <PixelStar size={10} className="hidden shrink-0 xs:block sm:hidden" />
                </div>
                <p className="marquee-sub">
                  UNKNOWN SYSTEM <span className="opacity-50">//</span> PRIVATE
                  NODE
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="hidden items-center gap-1.5 rounded-[3px] border border-white/25 bg-[#420f2b]/35 px-2 py-1 font-mono text-[8px] tracking-[0.12em] text-white/90 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b6ffdf] shadow-[0_0_6px_#b6ffdf]" />
                P01
              </span>
              <button
                type="button"
                className="icon-button"
                onClick={() => sound.toggle()}
                aria-pressed={sound.enabled}
                aria-label={sound.enabled ? "Mute interface sounds" : "Enable interface sounds"}
                title={sound.enabled ? "Sound on" : "Sound off (default)"}
              >
                {sound.enabled ? (
                  <Volume2 size={15} aria-hidden="true" />
                ) : (
                  <VolumeX size={15} aria-hidden="true" />
                )}
              </button>
              {canGoBack && onBack && (
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => {
                    sound.play("select");
                    onBack();
                  }}
                  aria-label="Go back to the previous screen"
                  title="Back"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="marquee-strip">
            <span className="strip-item min-w-0">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#f5c451]" />
              <span className="shrink-0 text-[#ffd9ec]">{meta.code}</span>
              <span className="strip-label opacity-80">{meta.label}</span>
            </span>
            <span className="strip-item shrink-0 opacity-75">
              <span className="hidden sm:inline">MODE</span>
              <span className="text-[#ffd9ec]">PLAYER 01</span>
            </span>
          </div>
        </header>

        <main className="cabinet-screen" id="mission-screen">
          <div className="screen-grid" aria-hidden="true" />
          <div className="screen-vignette" aria-hidden="true" />
          <div className="screen-scanlines" aria-hidden="true" />
          <div className="screen-content">{children}</div>
        </main>

        <footer className="deck" aria-label="Arcade control deck">
          <div className="flex items-center gap-2">
            <div className="joystick" aria-hidden="true">
              <span className="joystick-ball" />
            </div>
            <div className="hidden flex-col gap-0.5 xs:flex">
              <span className="font-pixel text-[6px] leading-none text-[#f5c451]">
                1 PLAYER
              </span>
              <span className="font-mono text-[7px] tracking-[0.12em] text-[#8d7890]">
                PLAYER 01
              </span>
            </div>
          </div>

          <MissionPips active={meta.progress} />

          <div className="flex items-center gap-2">
            <span
              className={cn(
                "hidden font-mono text-[7px] tracking-[0.1em] sm:inline",
                storageUnavailable ? "text-[#f5bd62]" : "text-[#6f9a88]",
              )}
            >
              {storageUnavailable ? "SAVE OFFLINE" : "LOCAL SAVE"}
            </span>
            <span
              className={cn(
                "deck-led",
                storageUnavailable && "deck-led-amber",
              )}
              aria-hidden="true"
            />
            <div className="deck-buttons hidden sm:flex" aria-hidden="true">
              <span className="deck-button deck-button-cyan" />
              <span className="deck-button deck-button-pink" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
