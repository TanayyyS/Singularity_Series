export const STAGES = [
  "connecting",
  "verifying",
  "accessGranted",
  "squadFormation",
  "squadConfirmed",
  "challengeSelection",
  "challengeConfirmed",
  "ideaSubmission",
  "ideaReview",
  "ideaSubmitted",
  "underReview",
  "resultsAvailable",
  "shortlistReveal",
  "paymentSimulation",
  "paymentConfirmed",
  "eventCheckIn",
  "eventConfirmed",
] as const;

export type Stage = (typeof STAGES)[number];

export type PlayerId = "p1" | "p2" | "p3" | "p4";
export type PlayerRole = "Captain" | "Member";
export type SpriteName = "captain" | "orb" | "rover" | "bolt" | "spark";
export type TrackId =
  | "ai-hardware"
  | "emergency-health"
  | "financial-intelligence"
  | "environmental-innovation";

export interface Player {
  id: PlayerId;
  number: 1 | 2 | 3 | 4;
  name: string;
  role: PlayerRole;
  sprite: SpriteName;
}

export interface ChallengeTrack {
  id: TrackId;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: "cyan" | "pink" | "amber" | "green";
  art: "hardware" | "health" | "finance" | "environment";
}

export interface FileMeta {
  name: string;
  size: number;
  type: string;
  extension: string;
  selectedAt: string;
  simulated?: boolean;
}

export type UploadState = "idle" | "processing" | "complete";
export type SubmissionStatus = "draft" | "under_review" | "shortlisted";
export type PaymentStatus = "unpaid" | "processing" | "paid";
export type CheckInStatus = "pending" | "complete";

export interface MissionState {
  version: number;
  stage: Stage;
  squad: {
    members: Player[];
  };
  challenge: {
    trackId: TrackId | null;
    confirmed: boolean;
  };
  idea: {
    projectName: string;
    file: FileMeta | null;
    upload: UploadState;
    submittedAt: string | null;
  };
  submission: {
    status: SubmissionStatus;
    reference: string | null;
  };
  payment: {
    status: PaymentStatus;
    reference: string | null;
    confirmedAt: string | null;
  };
  checkIn: {
    status: CheckInStatus;
    completedAt: string | null;
  };
}

export interface StageMeta {
  code: string;
  label: string;
  shortLabel: string;
  mission: 0 | 1 | 2 | 3 | 4;
  chapter: string;
  progress: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  tone: "info" | "error";
}
