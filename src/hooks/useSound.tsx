import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type SoundKind =
  | "click"
  | "select"
  | "join"
  | "success"
  | "error"
  | "reveal";

interface SoundApi {
  enabled: boolean;
  toggle: () => void;
  play: (kind: SoundKind) => void;
}

const SoundContext = createContext<SoundApi | null>(null);

const TONES: Record<SoundKind, Array<[number, number, number]>> = {
  click: [[310, 0.035, 0.02]],
  select: [
    [520, 0.045, 0.022],
    [700, 0.05, 0.018],
  ],
  join: [
    [440, 0.06, 0.022],
    [660, 0.07, 0.02],
    [880, 0.09, 0.018],
  ],
  success: [
    [523.25, 0.08, 0.022],
    [659.25, 0.08, 0.02],
    [783.99, 0.16, 0.018],
  ],
  error: [[180, 0.16, 0.026]],
  reveal: [
    [392, 0.09, 0.019],
    [523.25, 0.09, 0.019],
    [659.25, 0.09, 0.019],
    [783.99, 0.22, 0.017],
  ],
};

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (contextRef.current) return contextRef.current;
    const AudioContextClass =
      window.AudioContext ??
      (
        window as Window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;
    if (!AudioContextClass) return null;
    try {
      contextRef.current = new AudioContextClass();
      return contextRef.current;
    } catch {
      return null;
    }
  }, []);

  const play = useCallback(
    (kind: SoundKind) => {
      if (!enabled) return;
      const context = ensureContext();
      if (!context) return;
      if (context.state === "suspended") {
        void context.resume().catch(() => undefined);
      }
      let cursor = context.currentTime;
      for (const [frequency, duration, gainValue] of TONES[kind]) {
        try {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = kind === "error" ? "sawtooth" : "square";
          oscillator.frequency.value = frequency;
          gain.gain.setValueAtTime(0.0001, cursor);
          gain.gain.exponentialRampToValueAtTime(gainValue, cursor + 0.008);
          gain.gain.exponentialRampToValueAtTime(
            0.0001,
            cursor + duration,
          );
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(cursor);
          oscillator.stop(cursor + duration + 0.02);
        } catch {
          // Audio is an optional enhancement; never let it break the demo.
        }
        cursor += duration + 0.02;
      }
    },
    [enabled, ensureContext],
  );

  const toggle = useCallback(() => {
    setEnabled((value) => {
      const next = !value;
      if (next) {
        window.setTimeout(() => {
          const context = ensureContext();
          if (context?.state === "suspended") {
            void context.resume().catch(() => undefined);
          }
        }, 0);
      }
      return next;
    });
  }, [ensureContext]);

  const value = useMemo<SoundApi>(
    () => ({ enabled, toggle, play }),
    [enabled, toggle, play],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useUiSound(): SoundApi {
  const context = useContext(SoundContext);
  if (context) return context;
  return {
    enabled: false,
    toggle: () => undefined,
    play: () => undefined,
  };
}
