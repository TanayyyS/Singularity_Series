import type { TrackId } from "@/types/mission";
import { CHALLENGE_TRACKS } from "@/lib/constants";

export interface TrackAccent {
  hex: string;
  soft: string;
  edge: string;
  glow: string;
  label: string;
}

export const TRACK_ACCENTS: Record<TrackId, TrackAccent> = {
  "ai-hardware": {
    hex: "#67E8F9",
    soft: "#A5F3FC",
    edge: "rgba(103, 232, 249, 0.45)",
    glow: "rgba(34, 211, 238, 0.25)",
    label: "CYAN",
  },
  "emergency-health": {
    hex: "#F472B6",
    soft: "#FBCFE8",
    edge: "rgba(244, 114, 182, 0.45)",
    glow: "rgba(232, 85, 163, 0.24)",
    label: "PINK",
  },
  "financial-intelligence": {
    hex: "#F5C451",
    soft: "#FDE9B0",
    edge: "rgba(245, 196, 81, 0.45)",
    glow: "rgba(245, 196, 81, 0.2)",
    label: "AMBER",
  },
  "environmental-innovation": {
    hex: "#34D399",
    soft: "#A7F3D0",
    edge: "rgba(52, 211, 153, 0.45)",
    glow: "rgba(52, 211, 153, 0.2)",
    label: "GREEN",
  },
};

export function getTrack(id: TrackId | null) {
  return CHALLENGE_TRACKS.find((track) => track.id === id) ?? null;
}

export function getTrackAccent(id: TrackId | null): TrackAccent {
  if (!id) return TRACK_ACCENTS["ai-hardware"];
  return TRACK_ACCENTS[id];
}
