import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  FileText,
  Presentation,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { validatePitchDeck } from "@/lib/fileValidation";
import { formatBytes } from "@/lib/utils";
import type { MissionAction } from "@/lib/story";
import type { MissionState } from "@/types/mission";
import { cn } from "@/lib/utils";

interface LocalFileUploadProps {
  state: MissionState;
  dispatch: (action: MissionAction) => void;
  notify: (message: string, tone?: "info" | "error") => void;
}

const ACCEPT_STRING =
  ".ppt,.pptx,.pdf,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation";

export function LocalFileUpload({
  state,
  dispatch,
  notify,
}: LocalFileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const reduceMotion = useReducedMotion();
  const file = state.idea.file;
  const upload = state.idea.upload;

  useEffect(() => {
    if (!file) {
      setProgress(0);
      return;
    }
    if (upload === "complete") {
      setProgress(100);
      return;
    }
    if (upload !== "processing") {
      setProgress(0);
      return;
    }

    setProgress(6);
    const interval = window.setInterval(() => {
      setProgress((value) => Math.min(96, value + Math.ceil((100 - value) / 9)));
    }, 150);
    const completion = window.setTimeout(
      () => {
        dispatch({ type: "SET_UPLOAD", upload: "complete" });
      },
      reduceMotion ? 650 : 2600,
    );

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(completion);
    };
  }, [dispatch, file, upload, reduceMotion]);

  function stageFile(candidate: File) {
    const result = validatePitchDeck(candidate);
    if (!result.ok) {
      setError(result.error);
      notify(result.error, "error");
      return;
    }
    setError(null);
    dispatch({ type: "SET_FILE", file: result.meta });
    notify(`${result.meta.name.toUpperCase()} STAGED FOR REVIEW`);
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const candidate = event.target.files?.[0];
    if (candidate) stageFile(candidate);
    event.target.value = "";
  }

  function handleDrop(event: React.DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);
    const candidate = event.dataTransfer.files?.[0];
    if (candidate) stageFile(candidate);
  }

  function removeFile() {
    dispatch({ type: "REMOVE_FILE" });
    setError(null);
    setProgress(0);
    if (inputRef.current) inputRef.current.value = "";
  }

  const isProcessing = upload === "processing";
  const isComplete = upload === "complete";
  const FileIcon = file?.extension === "pdf" ? FileText : Presentation;

  return (
    <section
      className="arcade-card overflow-hidden p-4 sm:p-5"
      aria-labelledby="upload-ppt-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-[#2E435C] bg-[#0C1828] font-mono text-[8px] text-[#67E8F9]">
            02
          </span>
          <h2
            id="upload-ppt-title"
            className="font-mono text-[9px] tracking-[0.18em] text-[#D8E7F5]"
          >
            UPLOAD PPT
          </h2>
        </div>
        <span
          className={cn(
            "font-mono text-[7.5px] tracking-[0.12em]",
            isComplete ? "text-[#34D399]" : "text-[#667F96]",
          )}
        >
          {isComplete ? "FILE READY" : "REQUIRED"}
        </span>
      </div>

      <input
        ref={inputRef}
        id="pitch-deck-input"
        type="file"
        className="sr-only"
        accept={ACCEPT_STRING}
        onChange={handleInputChange}
        aria-describedby="upload-requirements"
      />

      {!file ? (
        <>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            data-dragging={dragging}
            className="arcade-dropzone mt-3 flex w-full flex-col items-center justify-center px-4 py-8 text-center transition-colors sm:py-10"
            aria-describedby="upload-requirements"
          >
            <span className="relative flex h-14 w-14 items-center justify-center rounded-lg border border-[#31506B] bg-[#0E2032]">
              <UploadCloud size={24} className="text-[#67E8F9]" aria-hidden="true" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#0B1220] bg-[#F5C451]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2A1B03]" />
              </span>
            </span>
            <span className="mt-4 font-display text-[15px] font-semibold text-[#EDF6FF]">
              Drop your pitch deck here
            </span>
            <span className="mt-1 font-mono text-[8.5px] tracking-[0.12em] text-[#7189A0]">
              OR <span className="text-[#67E8F9]">BROWSE FILES</span>
            </span>
            <span
              id="upload-requirements"
              className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[7.5px] tracking-[0.08em] text-[#5C738A]"
            >
              <span>PPT · PPTX · PDF</span>
              <span className="text-[#394D63]">|</span>
              <span>MAX 20 MB</span>
              <span className="text-[#394D63]">|</span>
              <span>LOCAL FILE ONLY</span>
            </span>
          </button>
          <p className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[7px] tracking-[0.1em] text-[#4E647A]">
            <ShieldCheck size={9} aria-hidden="true" />
            THE FILE STAYS ON THIS DEVICE. NO SERVER TRANSFER.
          </p>
        </>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${file.name}-${upload}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-3"
          >
            <div className="rounded-lg border border-[#2B4159] bg-[linear-gradient(180deg,#132135,#0D1929)] p-3">
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded border",
                    isComplete
                      ? "border-[#2C7C62] bg-[#0B2B22]"
                      : "border-[#2D526A] bg-[#0A2030]",
                  )}
                >
                  {isComplete ? (
                    <CheckCircle2
                      size={20}
                      className="text-[#34D399]"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileIcon
                      size={20}
                      className="text-[#67E8F9]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="break-all font-display text-[13.5px] font-semibold leading-snug text-[#EDF6FF]">
                    {file.name}
                  </p>
                  <p className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-[#748CA3]">
                    {file.extension} · {file.type || "FILE"}
                  </p>
                  <p className="mt-0.5 font-mono text-[8px] tracking-[0.08em] text-[#5F7890]">
                    {formatBytes(file.size)}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span
                    className={cn(
                      "status-pill",
                      isComplete ? "status-green" : "status-amber",
                    )}
                  >
                    {isComplete ? "COMPLETE" : "PROCESSING"}
                  </span>
                </div>
              </div>

              <div className="mt-3">
                {isComplete ? (
                  <div className="flex items-center gap-2 rounded border border-[#1F4F3E] bg-[#0A241C] px-3 py-2">
                    <Check size={12} className="text-[#34D399]" aria-hidden="true" />
                    <p
                      className="font-mono text-[8px] tracking-[0.1em] text-[#A7F3D0]"
                      aria-live="polite"
                    >
                      UPLOAD COMPLETE · FILE READY FOR REVIEW
                    </p>
                  </div>
                ) : (
                  <div aria-live="polite">
                    <ProgressBar
                      value={progress}
                      label="PROCESSING FILE PACKAGE"
                      tone="cyan"
                    />
                    <p className="mt-1.5 font-mono text-[7px] tracking-[0.08em] text-[#526A81]">
                      LOCAL VALIDATION IN PROGRESS · NO UPLOAD ENDPOINT
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 font-mono text-[7px] tracking-[0.08em] text-[#4E647A]">
                <ShieldCheck size={9} aria-hidden="true" />
                HELD IN THE LOCAL SUBMISSION BUFFER
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={isProcessing}
                  className="flex min-h-8 items-center gap-1.5 rounded border border-[#334A63] bg-[#101E30] px-2.5 py-1.5 font-mono text-[7.5px] tracking-[0.1em] text-[#BFD6E9] transition-colors hover:border-[#67E8F9] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RefreshCw size={10} aria-hidden="true" />
                  REPLACE
                </button>
                <button
                  type="button"
                  onClick={removeFile}
                  disabled={isProcessing}
                  className="flex min-h-8 items-center gap-1.5 rounded border border-[#4B2C39] bg-[#21121B] px-2.5 py-1.5 font-mono text-[7.5px] tracking-[0.1em] text-[#E2A7BC] transition-colors hover:border-[#E855A3] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 size={10} aria-hidden="true" />
                  REMOVE
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {error && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded border border-[#6B2F3C] bg-[#2A1219] px-3 py-2.5 text-[#FFC2CE]"
        >
          <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="font-mono text-[8px] leading-relaxed tracking-[0.04em]">
            {error}
          </p>
        </div>
      )}
    </section>
  );
}
