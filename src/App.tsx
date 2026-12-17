import { useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArcadeShell } from "@/components/arcade/ArcadeShell";
import { AccessGrantedScreen } from "@/components/screens/AccessGrantedScreen";
import { BootSequence } from "@/components/screens/BootSequence";
import { SquadScreen } from "@/components/screens/SquadScreen";
import { ChallengeScreen } from "@/components/screens/ChallengeScreen";
import { IdeaSubmissionScreen } from "@/components/screens/IdeaSubmissionScreen";
import { IdeaReviewScreen } from "@/components/screens/IdeaReviewScreen";
import { SubmissionSuccessScreen } from "@/components/screens/SubmissionSuccessScreen";
import { UnderReviewScreen } from "@/components/screens/UnderReviewScreen";
import { ResultsAvailableScreen } from "@/components/screens/ResultsAvailableScreen";
import { ShortlistRevealScreen } from "@/components/screens/ShortlistRevealScreen";
import { PaymentScreen } from "@/components/screens/PaymentScreen";
import { CheckInScreen } from "@/components/screens/CheckInScreen";
import { DirectorPanel } from "@/components/director/DirectorPanel";
import { Toast } from "@/components/ui/Toast";
import { SoundProvider } from "@/hooks/useSound";
import { useDirectorMode } from "@/hooks/useDirectorMode";
import { useMission } from "@/hooks/useMission";
import { STAGE_META } from "@/lib/constants";
import { STAGE_ORDER } from "@/lib/constants";
import { getPreviousStage, type MissionAction } from "@/lib/story";
import type { MissionState, Stage } from "@/types/mission";

function CurrentScreen({
  state,
  dispatch,
  notify,
}: {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  notify: (message: string, tone?: "info" | "error") => void;
}) {
  switch (state.stage) {
    case "connecting":
    case "verifying":
      return <BootSequence stage={state.stage} />;
    case "accessGranted":
      return <AccessGrantedScreen dispatch={dispatch} />;
    case "squadFormation":
    case "squadConfirmed":
      return <SquadScreen state={state} dispatch={dispatch} notify={notify} />;
    case "challengeSelection":
    case "challengeConfirmed":
      return <ChallengeScreen state={state} dispatch={dispatch} notify={notify} />;
    case "ideaSubmission":
      return (
        <IdeaSubmissionScreen
          state={state}
          dispatch={dispatch}
          notify={notify}
        />
      );
    case "ideaReview":
      return <IdeaReviewScreen state={state} dispatch={dispatch} notify={notify} />;
    case "ideaSubmitted":
      return <SubmissionSuccessScreen state={state} dispatch={dispatch} />;
    case "underReview":
      return <UnderReviewScreen state={state} dispatch={dispatch} />;
    case "resultsAvailable":
      return <ResultsAvailableScreen state={state} dispatch={dispatch} />;
    case "shortlistReveal":
      return <ShortlistRevealScreen state={state} dispatch={dispatch} />;
    case "paymentSimulation":
    case "paymentConfirmed":
      return <PaymentScreen state={state} dispatch={dispatch} />;
    case "eventCheckIn":
    case "eventConfirmed":
      return <CheckInScreen state={state} dispatch={dispatch} />;
    default: {
      const neverStage: never = state.stage;
      return <p>Unknown stage: {neverStage}</p>;
    }
  }
}

function documentTitle(stage: Stage): string {
  if (STAGE_ORDER.indexOf(stage) >= STAGE_ORDER.indexOf("shortlistReveal")) {
    return `SINGULARITY 2.0 — ${STAGE_META[stage].label}`;
  }
  return "UNKNOWN SYSTEM";
}

export default function App() {
  const {
    state,
    dispatch,
    sceneEpoch,
    toast,
    notify,
    dismissToast,
    storageUnavailable,
    jumpToStage,
    resetScene,
    resetExperience,
  } = useMission();
  const director = useDirectorMode();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.stage, sceneEpoch]);

  useEffect(() => {
    document.title = documentTitle(state.stage);
  }, [state.stage]);

  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <ArcadeShell
          stage={state.stage}
          storageUnavailable={storageUnavailable}
          canGoBack={getPreviousStage(state.stage) !== null}
          onBack={() => dispatch({ type: "BACK" })}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${state.stage}-${sceneEpoch}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <CurrentScreen
                state={state}
                dispatch={dispatch}
                notify={notify}
              />
            </motion.div>
          </AnimatePresence>
        </ArcadeShell>

        <DirectorPanel
          open={director.open}
          onClose={() => director.setOpen(false)}
          state={state}
          dispatch={dispatch}
          jumpToStage={jumpToStage}
          resetScene={resetScene}
          resetExperience={resetExperience}
          notify={notify}
        />

        <Toast toast={toast} onDismiss={dismissToast} />
      </SoundProvider>
    </MotionConfig>
  );
}
