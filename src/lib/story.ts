import {
  DIRECTOR_PROJECT_NAME,
  SQUAD_PLACEHOLDERS,
  SQUAD_SLOTS,
  DEMO_FILE,
  PAYMENT_REFERENCE,
  STAGE_ORDER,
  STORY_TRACK_ID,
  SUBMISSION_REFERENCE,
  createInitialState,
} from "@/lib/constants";
import {
  PROJECT_NAME_MAX_LENGTH,
  isValidProjectName,
  normalizeProjectName,
} from "@/lib/utils";
import type {
  FileMeta,
  MissionState,
  Player,
  Stage,
  TrackId,
  UploadState,
} from "@/types/mission";

export type MissionAction =
  | { type: "BOOT_VERIFY" }
  | { type: "BOOT_GRANT" }
  | { type: "START_SQUAD" }
  | { type: "JOIN_PLAYER"; player: Player }
  | { type: "EDIT_PLAYER"; player: Player }
  | { type: "SQUAD_COMPLETE" }
  | { type: "OPEN_CHALLENGES" }
  | { type: "SELECT_TRACK"; trackId: TrackId }
  | { type: "CONFIRM_TRACK" }
  | { type: "OPEN_IDEA" }
  | { type: "SET_PROJECT_NAME"; projectName: string }
  | { type: "SET_FILE"; file: FileMeta }
  | { type: "SET_UPLOAD"; upload: UploadState }
  | { type: "REMOVE_FILE" }
  | { type: "OPEN_REVIEW" }
  | { type: "BACK_TO_IDEA" }
  | { type: "SUBMIT_IDEA" }
  | { type: "OPEN_UNDER_REVIEW" }
  | { type: "PUBLISH_RESULTS" }
  | { type: "REVEAL_SHORTLIST" }
  | { type: "OPEN_PAYMENT" }
  | { type: "PAYMENT_SUCCESS" }
  | { type: "OPEN_CHECKIN" }
  | { type: "CHECKIN_COMPLETE" }
  | { type: "BACK" }
  | { type: "RESET" }
  | { type: "RESET_SCENE" }
  | { type: "JUMP"; target: Stage };

/**
 * One-step backward navigation map. Back is available from the Assemble Your
 * Squad screen onward; every earlier screen has no back target.
 */
const BACK_TARGET: Partial<Record<Stage, Stage>> = {
  squadFormation: "accessGranted",
  squadConfirmed: "squadFormation",
  challengeSelection: "squadConfirmed",
  challengeConfirmed: "challengeSelection",
  ideaSubmission: "challengeConfirmed",
  ideaReview: "ideaSubmission",
  ideaSubmitted: "ideaReview",
  underReview: "ideaSubmitted",
  resultsAvailable: "underReview",
  shortlistReveal: "resultsAvailable",
  paymentSimulation: "shortlistReveal",
  paymentConfirmed: "paymentSimulation",
  eventCheckIn: "paymentConfirmed",
  eventConfirmed: "eventCheckIn",
};

export function getPreviousStage(stage: Stage): Stage | null {
  return BACK_TARGET[stage] ?? null;
}

export function hasCompleteSquad(state: MissionState): boolean {
  return (
    state.squad.members.length === 4 &&
    state.squad.members.every((member) => member.name.trim().length >= 2)
  );
}

export function canSubmitIdea(state: MissionState): boolean {
  return (
    isValidProjectName(state.idea.projectName) &&
    Boolean(state.idea.file) &&
    state.idea.upload === "complete"
  );
}

export function isStageAtLeast(stage: Stage, boundary: Stage): boolean {
  return STAGE_ORDER.indexOf(stage) >= STAGE_ORDER.indexOf(boundary);
}

function nowIso(): string {
  return new Date().toISOString();
}

function withStage(state: MissionState, stage: Stage): MissionState {
  return { ...state, stage };
}

export function buildStateForStage(
  target: Stage,
  source?: MissionState,
): MissionState {
  const state = createInitialState();
  const targetIndex = STAGE_ORDER.indexOf(target);

  if (target === "connecting") return state;
  if (target === "verifying") return withStage(state, target);

  state.stage = target;

  if (targetIndex >= STAGE_ORDER.indexOf("squadConfirmed")) {
    state.squad.members = SQUAD_SLOTS.map((slot, index) => {
      const existing = source?.squad.members.find(
        (member) => member.id === slot.id,
      );
      const name = existing?.name.trim()
        ? existing.name.trim().slice(0, 24)
        : SQUAD_PLACEHOLDERS[index];
      return { ...slot, name };
    });
  }

  if (targetIndex >= STAGE_ORDER.indexOf("challengeConfirmed")) {
    state.challenge.trackId = STORY_TRACK_ID;
    state.challenge.confirmed = true;
  }

  if (
    targetIndex >= STAGE_ORDER.indexOf("ideaSubmission") &&
    source &&
    isValidProjectName(source.idea.projectName)
  ) {
    state.idea.projectName = normalizeProjectName(source.idea.projectName);
  }

  if (targetIndex >= STAGE_ORDER.indexOf("ideaReview")) {
    if (!isValidProjectName(state.idea.projectName)) {
      state.idea.projectName = DIRECTOR_PROJECT_NAME;
    }
    state.idea.file = { ...DEMO_FILE };
    state.idea.upload = "complete";
  }

  if (targetIndex >= STAGE_ORDER.indexOf("ideaSubmitted")) {
    state.idea.submittedAt = nowIso();
    state.submission.status = "under_review";
    state.submission.reference = SUBMISSION_REFERENCE;
  }

  if (targetIndex >= STAGE_ORDER.indexOf("shortlistReveal")) {
    state.submission.status = "shortlisted";
  }

  if (targetIndex >= STAGE_ORDER.indexOf("paymentConfirmed")) {
    state.payment.status = "paid";
    state.payment.reference = PAYMENT_REFERENCE;
    state.payment.confirmedAt = nowIso();
  }

  if (targetIndex >= STAGE_ORDER.indexOf("eventConfirmed")) {
    state.checkIn.status = "complete";
    state.checkIn.completedAt = nowIso();
  }

  return state;
}

function canAddPlayer(state: MissionState, player: Player): boolean {
  if (state.stage !== "squadFormation") return false;
  if (state.squad.members.length >= 4) return false;
  return !state.squad.members.some((member) => member.id === player.id);
}

export function missionReducer(
  state: MissionState,
  action: MissionAction,
): MissionState {
  switch (action.type) {
    case "BOOT_VERIFY":
      return state.stage === "connecting"
        ? withStage(state, "verifying")
        : state;

    case "BOOT_GRANT":
      return state.stage === "verifying"
        ? withStage(state, "accessGranted")
        : state;

    case "START_SQUAD":
      return state.stage === "accessGranted"
        ? withStage(state, "squadFormation")
        : state;

    case "JOIN_PLAYER": {
      if (!canAddPlayer(state, action.player)) return state;
      const slot = SQUAD_SLOTS.find((member) => member.id === action.player.id);
      if (!slot) return state;

      const cleanName = normalizeProjectName(action.player.name).slice(0, 24);
      if (cleanName.length < 2) return state;
      if (
        state.squad.members.some(
          (member) => member.name.toLowerCase() === cleanName.toLowerCase(),
        )
      ) {
        return state;
      }

      const nextMember: Player = {
        ...slot,
        name: cleanName,
      };
      const members = [...state.squad.members, nextMember].sort(
        (a, b) => a.number - b.number,
      );
      const nextState: MissionState = {
        ...state,
        squad: { members },
      };
      return members.length === 4
        ? withStage(nextState, "squadConfirmed")
        : nextState;
    }

    case "EDIT_PLAYER": {
      if (state.stage !== "squadFormation") return state;
      const existing = state.squad.members.find(
        (member) => member.id === action.player.id,
      );
      if (!existing) return state;

      const cleanName = normalizeProjectName(action.player.name).slice(0, 24);
      if (cleanName.length < 2) return state;
      if (
        state.squad.members.some(
          (member) =>
            member.id !== existing.id &&
            member.name.toLowerCase() === cleanName.toLowerCase(),
        )
      ) {
        return state;
      }

      return {
        ...state,
        squad: {
          members: state.squad.members.map((member) =>
            member.id === existing.id ? { ...member, name: cleanName } : member,
          ),
        },
      };
    }

    case "SQUAD_COMPLETE":
      return state.stage === "squadFormation" &&
        state.squad.members.length === 4
        ? withStage(state, "squadConfirmed")
        : state;

    case "OPEN_CHALLENGES":
      return state.stage === "squadConfirmed" && hasCompleteSquad(state)
        ? withStage(state, "challengeSelection")
        : state;

    case "SELECT_TRACK":
      return state.stage === "challengeSelection"
        ? {
            ...state,
            challenge: { trackId: action.trackId, confirmed: false },
          }
        : state;

    case "CONFIRM_TRACK":
      return state.stage === "challengeSelection" && state.challenge.trackId
        ? {
            ...withStage(state, "challengeConfirmed"),
            challenge: { ...state.challenge, confirmed: true },
          }
        : state;

    case "OPEN_IDEA":
      return state.stage === "challengeConfirmed" && state.challenge.confirmed
        ? withStage(state, "ideaSubmission")
        : state;

    case "SET_PROJECT_NAME":
      if (state.stage !== "ideaSubmission" && state.stage !== "ideaReview") {
        return state;
      }
      return {
        ...state,
        idea: {
          ...state.idea,
          projectName: action.projectName.slice(0, PROJECT_NAME_MAX_LENGTH),
        },
      };

    case "SET_FILE":
      return state.stage === "ideaSubmission"
        ? {
            ...state,
            idea: {
              ...state.idea,
              file: action.file,
              upload: "processing",
            },
          }
        : state;

    case "SET_UPLOAD":
      if (state.stage !== "ideaSubmission") return state;
      if (action.upload !== "idle" && !state.idea.file) return state;
      return {
        ...state,
        idea: { ...state.idea, upload: action.upload },
      };

    case "REMOVE_FILE":
      return state.stage === "ideaSubmission"
        ? {
            ...state,
            idea: { ...state.idea, file: null, upload: "idle" },
          }
        : state;

    case "OPEN_REVIEW":
      return state.stage === "ideaSubmission" && canSubmitIdea(state)
        ? withStage(state, "ideaReview")
        : state;

    case "BACK_TO_IDEA":
      return state.stage === "ideaReview"
        ? withStage(state, "ideaSubmission")
        : state;

    case "SUBMIT_IDEA":
      return state.stage === "ideaReview" && canSubmitIdea(state)
        ? {
            ...withStage(state, "ideaSubmitted"),
            idea: { ...state.idea, submittedAt: nowIso() },
            submission: {
              status: "under_review",
              reference: SUBMISSION_REFERENCE,
            },
          }
        : state;

    case "OPEN_UNDER_REVIEW":
      return state.stage === "ideaSubmitted"
        ? withStage(state, "underReview")
        : state;

    case "PUBLISH_RESULTS":
      return state.stage === "underReview"
        ? withStage(state, "resultsAvailable")
        : state;

    case "REVEAL_SHORTLIST":
      return state.stage === "resultsAvailable"
        ? {
            ...withStage(state, "shortlistReveal"),
            submission: { ...state.submission, status: "shortlisted" },
          }
        : state;

    case "OPEN_PAYMENT":
      return state.stage === "shortlistReveal"
        ? withStage(state, "paymentSimulation")
        : state;

    case "PAYMENT_SUCCESS":
      return state.stage === "paymentSimulation"
        ? {
            ...withStage(state, "paymentConfirmed"),
            payment: {
              status: "paid",
              reference: PAYMENT_REFERENCE,
              confirmedAt: nowIso(),
            },
          }
        : state;

    case "OPEN_CHECKIN":
      return state.stage === "paymentConfirmed" && state.payment.status === "paid"
        ? withStage(state, "eventCheckIn")
        : state;

    case "CHECKIN_COMPLETE":
      return state.stage === "eventCheckIn"
        ? {
            ...withStage(state, "eventConfirmed"),
            checkIn: { status: "complete", completedAt: nowIso() },
          }
        : state;

    case "BACK": {
      const target = getPreviousStage(state.stage);
      return target ? withStage(state, target) : state;
    }

    case "RESET":
      return createInitialState();

    case "RESET_SCENE":
      return buildStateForStage(state.stage);

    case "JUMP":
      return buildStateForStage(action.target, state);

    default:
      return state;
  }
}
