import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { createInitialState } from "@/lib/constants";
import {
  clearMissionState,
  loadMissionState,
  saveMissionState,
} from "@/lib/storage";
import { missionReducer, type MissionAction } from "@/lib/story";
import type { Stage, ToastMessage } from "@/types/mission";

function initialState() {
  return loadMissionState() ?? createInitialState();
}

export function useMission() {
  const [state, dispatch] = useReducer(missionReducer, undefined, initialState);
  const [sceneEpoch, setSceneEpoch] = useState(0);
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const reduceMotion = useReducedMotion();
  const toastTimer = useRef<number | null>(null);
  const toastCounter = useRef(0);

  useEffect(() => {
    const saved = saveMissionState(state);
    setStorageUnavailable(!saved);
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const notify = useCallback(
    (message: string, tone: ToastMessage["tone"] = "info") => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
      toastCounter.current += 1;
      setToast({ id: toastCounter.current, message, tone });
      toastTimer.current = window.setTimeout(() => {
        setToast(null);
      }, 4600);
    },
    [],
  );

  const dismissToast = useCallback(() => {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }
    setToast(null);
  }, []);

  const jumpToStage = useCallback((target: Stage) => {
    dispatch({ type: "JUMP", target });
    setSceneEpoch((epoch) => epoch + 1);
  }, []);

  const resetScene = useCallback(() => {
    dispatch({ type: "RESET_SCENE" });
    setSceneEpoch((epoch) => epoch + 1);
    notify("SCENE RESET — READY FOR ANOTHER TAKE");
  }, [notify]);

  const resetExperience = useCallback(() => {
    clearMissionState();
    dispatch({ type: "RESET" });
    setSceneEpoch((epoch) => epoch + 1);
    notify("EXPERIENCE RESET — RETURNING TO QR SIGNAL");
  }, [notify]);

  useEffect(() => {
    if (state.stage !== "connecting" && state.stage !== "verifying") return;
    const duration = reduceMotion ? 450 : state.stage === "connecting" ? 2000 : 1800;
    const timer = window.setTimeout(() => {
      dispatch({
        type: state.stage === "connecting" ? "BOOT_VERIFY" : "BOOT_GRANT",
      });
    }, duration);
    return () => window.clearTimeout(timer);
  }, [state.stage, reduceMotion]);

  const send = useCallback((action: MissionAction) => {
    dispatch(action);
  }, []);

  return {
    state,
    dispatch: send,
    sceneEpoch,
    toast,
    notify,
    dismissToast,
    storageUnavailable,
    jumpToStage,
    resetScene,
    resetExperience,
  };
}
