import type {
  ChallengeTrack,
  MissionState,
  Player,
  Stage,
  StageMeta,
} from "@/types/mission";

export const STORAGE_KEY = "itm.mission-system.v2";
export const STATE_VERSION = 2;
export const MAX_SQUAD_SIZE = 4;

export const SUBMISSION_REFERENCE = "ITM-0347";
export const PAYMENT_REFERENCE = "S2-P50-0114";
export const CHECKIN_REFERENCE = "S2-CHK-0114";

export const SQUAD_SLOTS: Player[] = [
  { id: "p1", number: 1, name: "", role: "Captain", sprite: "captain" },
  { id: "p2", number: 2, name: "", role: "Member", sprite: "orb" },
  { id: "p3", number: 3, name: "", role: "Member", sprite: "rover" },
  { id: "p4", number: 4, name: "", role: "Member", sprite: "bolt" },
];

export const SQUAD_PLACEHOLDERS = [
  "PLAYER ONE",
  "PLAYER TWO",
  "PLAYER THREE",
  "PLAYER FOUR",
] as const;

export const DIRECTOR_PROJECT_NAME = "PROJECT DOSSIER";

export const CHALLENGE_TRACKS: ChallengeTrack[] = [
  {
    id: "ai-hardware",
    index: "01",
    title: "AI-ENABLED HARDWARE",
    shortTitle: "AI Hardware",
    description:
      "Build intelligent solutions that connect AI with physical systems.",
    accent: "cyan",
    art: "hardware",
  },
  {
    id: "emergency-health",
    index: "02",
    title: "EMERGENCY & HEALTH SERVICES",
    shortTitle: "Emergency & Health",
    description:
      "Create solutions for emergency response and healthcare challenges.",
    accent: "pink",
    art: "health",
  },
  {
    id: "financial-intelligence",
    index: "03",
    title: "FINANCIAL INTELLIGENCE",
    shortTitle: "Financial Intelligence",
    description:
      "Explore technology-driven approaches to financial challenges.",
    accent: "amber",
    art: "finance",
  },
  {
    id: "environmental-innovation",
    index: "04",
    title: "ENVIRONMENTAL INNOVATION",
    shortTitle: "Environmental Innovation",
    description:
      "Develop solutions for environmental sustainability and responsible resource use.",
    accent: "green",
    art: "environment",
  },
];

export const STORY_TRACK_ID = "ai-hardware" as const;

export const STAGE_ORDER: Stage[] = [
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
];

export const STAGE_META: Record<Stage, StageMeta> = {
  connecting: {
    code: "SYS.00",
    label: "ESTABLISHING CONNECTION",
    shortLabel: "CONNECT",
    mission: 0,
    chapter: "SIGNAL",
    progress: 0,
  },
  verifying: {
    code: "SYS.00",
    label: "VERIFYING PLAYER",
    shortLabel: "VERIFY",
    mission: 0,
    chapter: "SIGNAL",
    progress: 0,
  },
  accessGranted: {
    code: "SYS.01",
    label: "ACCESS GRANTED",
    shortLabel: "ACCESS",
    mission: 0,
    chapter: "SIGNAL",
    progress: 0,
  },
  squadFormation: {
    code: "M01.01",
    label: "ASSEMBLE YOUR SQUAD",
    shortLabel: "SQUAD",
    mission: 1,
    chapter: "THE SIGNAL",
    progress: 1,
  },
  squadConfirmed: {
    code: "M01.02",
    label: "SQUAD CONFIRMED",
    shortLabel: "SQUAD",
    mission: 1,
    chapter: "THE SIGNAL",
    progress: 1,
  },
  challengeSelection: {
    code: "M02.01",
    label: "CHOOSE YOUR CHALLENGE",
    shortLabel: "CHALLENGE",
    mission: 2,
    chapter: "THE CHOICE",
    progress: 2,
  },
  challengeConfirmed: {
    code: "M02.02",
    label: "CHALLENGE SELECTED",
    shortLabel: "CHALLENGE",
    mission: 2,
    chapter: "THE CHOICE",
    progress: 2,
  },
  ideaSubmission: {
    code: "M03.01",
    label: "DEFINE YOUR IDEA",
    shortLabel: "IDEA",
    mission: 3,
    chapter: "THE IDEA",
    progress: 3,
  },
  ideaReview: {
    code: "M03.02",
    label: "REVIEW SUBMISSION",
    shortLabel: "REVIEW",
    mission: 3,
    chapter: "THE IDEA",
    progress: 3,
  },
  ideaSubmitted: {
    code: "M03.03",
    label: "IDEA SUBMITTED",
    shortLabel: "SUBMITTED",
    mission: 3,
    chapter: "THE IDEA",
    progress: 3,
  },
  underReview: {
    code: "M03.04",
    label: "UNDER REVIEW",
    shortLabel: "REVIEW",
    mission: 3,
    chapter: "THE IDEA",
    progress: 3,
  },
  resultsAvailable: {
    code: "M03.05",
    label: "RESULTS AVAILABLE",
    shortLabel: "RESULTS",
    mission: 3,
    chapter: "THE IDEA",
    progress: 3,
  },
  shortlistReveal: {
    code: "E04.01",
    label: "TOP 50 SHORTLIST",
    shortLabel: "REVEAL",
    mission: 4,
    chapter: "THE EXPERIENCE",
    progress: 3,
  },
  paymentSimulation: {
    code: "E04.02",
    label: "TEAM CONFIRMATION",
    shortLabel: "PAYMENT",
    mission: 4,
    chapter: "THE EXPERIENCE",
    progress: 3,
  },
  paymentConfirmed: {
    code: "E04.03",
    label: "PARTICIPATION CONFIRMED",
    shortLabel: "CONFIRMED",
    mission: 4,
    chapter: "THE EXPERIENCE",
    progress: 3,
  },
  eventCheckIn: {
    code: "E04.04",
    label: "EVENT ARRIVAL",
    shortLabel: "CHECK-IN",
    mission: 4,
    chapter: "THE EXPERIENCE",
    progress: 3,
  },
  eventConfirmed: {
    code: "E04.05",
    label: "CHECK-IN COMPLETE",
    shortLabel: "ARRIVED",
    mission: 4,
    chapter: "THE EXPERIENCE",
    progress: 3,
  },
};

export const FILE_LIMITS = {
  maxBytes: 20 * 1024 * 1024,
  extensions: ["ppt", "pptx", "pdf"],
  mimeTypes: [
    "application/pdf",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "application/octet-stream",
    "",
  ],
} as const;

export const DEMO_FILE: NonNullable<MissionState["idea"]["file"]> = {
  name: "Pitch_Deck.pdf",
  size: 6_842_368,
  type: "application/pdf",
  extension: "pdf",
  selectedAt: "2026-11-08T10:24:00.000Z",
  simulated: true,
};

export function createInitialState(): MissionState {
  return {
    version: STATE_VERSION,
    stage: "connecting",
    squad: {
      members: [],
    },
    challenge: {
      trackId: null,
      confirmed: false,
    },
    idea: {
      projectName: "",
      file: null,
      upload: "idle",
      submittedAt: null,
    },
    submission: {
      status: "draft",
      reference: null,
    },
    payment: {
      status: "unpaid",
      reference: null,
      confirmedAt: null,
    },
    checkIn: {
      status: "pending",
      completedAt: null,
    },
  };
}
