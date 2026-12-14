import {
  CHALLENGE_TRACKS,
  STAGE_ORDER,
  STORAGE_KEY,
  STATE_VERSION,
  createInitialState,
} from "@/lib/constants";
import { isStoredFileValid } from "@/lib/fileValidation";
import {
  PROJECT_NAME_MAX_LENGTH,
  isValidProjectName,
} from "@/lib/utils";
import { STAGES } from "@/types/mission";
import type {
  CheckInStatus,
  FileMeta,
  MissionState,
  PaymentStatus,
  Player,
  PlayerId,
  PlayerRole,
  SpriteName,
  Stage,
  SubmissionStatus,
  TrackId,
  UploadState,
} from "@/types/mission";

const PLAYER_IDS: PlayerId[] = ["p1", "p2", "p3", "p4"];
const SPRITES: SpriteName[] = ["captain", "orb", "rover", "bolt", "spark"];
const ROLES: PlayerRole[] = ["Captain", "Member"];
const TRACK_IDS: TrackId[] = CHALLENGE_TRACKS.map((track) => track.id);
const UPLOAD_STATES: UploadState[] = ["idle", "processing", "complete"];
const SUBMISSION_STATUSES: SubmissionStatus[] = [
  "draft",
  "under_review",
  "shortlisted",
];
const PAYMENT_STATUSES: PaymentStatus[] = ["unpaid", "processing", "paid"];
const CHECKIN_STATUSES: CheckInStatus[] = ["pending", "complete"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringOrNull(value: unknown): value is string | null {
  return typeof value === "string" || value === null;
}

function isPlayer(value: unknown): value is Player {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    PLAYER_IDS.includes(value.id as PlayerId) &&
    typeof value.number === "number" &&
    [1, 2, 3, 4].includes(value.number) &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    value.name.length <= 24 &&
    typeof value.role === "string" &&
    ROLES.includes(value.role as PlayerRole) &&
    typeof value.sprite === "string" &&
    SPRITES.includes(value.sprite as SpriteName)
  );
}

function parsePlayers(value: unknown): Player[] | null {
  if (!Array.isArray(value) || value.length > 4) return null;
  if (!value.every(isPlayer)) return null;
  const members = [...value].sort((a, b) => a.number - b.number);
  if (new Set(members.map((member) => member.id)).size !== members.length) {
    return null;
  }
  if (new Set(members.map((member) => member.number)).size !== members.length) {
    return null;
  }
  if (
    new Set(members.map((member) => member.name.trim().toLowerCase())).size !==
    members.length
  ) {
    return null;
  }
  if (members.some((member) => member.id !== `p${member.number}`)) return null;
  return members;
}

function parseFile(value: unknown): FileMeta | null | undefined {
  if (value === null) return null;
  if (!isRecord(value)) return undefined;
  const file: FileMeta = {
    name: typeof value.name === "string" ? value.name : "",
    size: typeof value.size === "number" ? value.size : 0,
    type: typeof value.type === "string" ? value.type : "",
    extension:
      typeof value.extension === "string" ? value.extension.toLowerCase() : "",
    selectedAt:
      typeof value.selectedAt === "string"
        ? value.selectedAt
        : new Date().toISOString(),
    simulated: value.simulated === true,
  };
  return isStoredFileValid(file) ? file : null;
}

function stageAtLeast(stage: Stage, boundary: Stage): boolean {
  return STAGE_ORDER.indexOf(stage) >= STAGE_ORDER.indexOf(boundary);
}

function validateState(value: unknown): MissionState | null {
  if (!isRecord(value)) return null;
  if (value.version !== STATE_VERSION) return null;
  if (typeof value.stage !== "string") return null;
  if (!(STAGES as readonly string[]).includes(value.stage)) return null;

  const stage = value.stage as Stage;
  const squad = value.squad;
  const challenge = value.challenge;
  const idea = value.idea;
  const submission = value.submission;
  const payment = value.payment;
  const checkIn = value.checkIn;

  if (!isRecord(squad)) return null;
  const members = parsePlayers(squad.members);
  if (!members) return null;

  if (!isRecord(challenge)) return null;
  const trackId = challenge.trackId;
  if (
    trackId !== null &&
    (typeof trackId !== "string" || !TRACK_IDS.includes(trackId as TrackId))
  ) {
    return null;
  }
  if (typeof challenge.confirmed !== "boolean") return null;

  if (!isRecord(idea)) return null;
  if (
    typeof idea.projectName !== "string" ||
    idea.projectName.length > PROJECT_NAME_MAX_LENGTH
  ) {
    return null;
  }
  const file = parseFile(idea.file);
  if (file === undefined) return null;
  if (
    typeof idea.upload !== "string" ||
    !UPLOAD_STATES.includes(idea.upload as UploadState)
  ) {
    return null;
  }
  if (!isStringOrNull(idea.submittedAt)) return null;

  if (!isRecord(submission)) return null;
  if (
    typeof submission.status !== "string" ||
    !SUBMISSION_STATUSES.includes(submission.status as SubmissionStatus)
  ) {
    return null;
  }
  if (!isStringOrNull(submission.reference)) return null;

  if (!isRecord(payment)) return null;
  if (
    typeof payment.status !== "string" ||
    !PAYMENT_STATUSES.includes(payment.status as PaymentStatus)
  ) {
    return null;
  }
  if (!isStringOrNull(payment.reference)) return null;
  if (!isStringOrNull(payment.confirmedAt)) return null;

  if (!isRecord(checkIn)) return null;
  if (
    typeof checkIn.status !== "string" ||
    !CHECKIN_STATUSES.includes(checkIn.status as CheckInStatus)
  ) {
    return null;
  }
  if (!isStringOrNull(checkIn.completedAt)) return null;

  const state: MissionState = {
    version: STATE_VERSION,
    stage,
    squad: { members },
    challenge: {
      trackId: (trackId as TrackId | null) ?? null,
      confirmed: challenge.confirmed,
    },
    idea: {
      projectName: idea.projectName,
      file,
      upload: idea.upload as UploadState,
      submittedAt: idea.submittedAt,
    },
    submission: {
      status: submission.status as SubmissionStatus,
      reference: submission.reference,
    },
    payment: {
      status: payment.status as PaymentStatus,
      reference: payment.reference,
      confirmedAt: payment.confirmedAt,
    },
    checkIn: {
      status: checkIn.status as CheckInStatus,
      completedAt: checkIn.completedAt,
    },
  };

  // Story-integrity checks. If a saved state no longer makes sense,
  // the app starts clean rather than showing an impossible scene.
  if (stageAtLeast(stage, "squadConfirmed") && members.length !== 4) return null;
  if (
    stageAtLeast(stage, "squadFormation") &&
    !stageAtLeast(stage, "squadConfirmed") &&
    members.length > 3
  ) {
    return null;
  }
  if (
    stageAtLeast(stage, "challengeConfirmed") &&
    (!state.challenge.confirmed || !state.challenge.trackId)
  ) {
    return null;
  }
  if (
    stageAtLeast(stage, "ideaReview") &&
    !isValidProjectName(state.idea.projectName)
  ) {
    return null;
  }
  if (stageAtLeast(stage, "ideaReview") && !isStoredFileValid(file)) return null;
  if (stageAtLeast(stage, "ideaReview") && state.idea.upload !== "complete") {
    return null;
  }
  if (
    stageAtLeast(stage, "ideaSubmitted") &&
    state.submission.status === "draft"
  ) {
    return null;
  }
  if (
    stageAtLeast(stage, "shortlistReveal") &&
    state.submission.status !== "shortlisted"
  ) {
    return null;
  }
  if (stageAtLeast(stage, "paymentConfirmed") && state.payment.status !== "paid") {
    return null;
  }
  if (
    stageAtLeast(stage, "eventConfirmed") &&
    state.checkIn.status !== "complete"
  ) {
    return null;
  }

  return state;
}

export function loadMissionState(): MissionState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const state = validateState(parsed);
    if (!state) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return state;
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be completely unavailable. The app still works in-memory.
    }
    return null;
  }
}

export function saveMissionState(state: MissionState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearMissionState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures; state is reset in memory regardless.
  }
}

export { createInitialState };
