import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { ToastMessage } from "@/types/mission";
import { cn } from "@/lib/utils";

export function Toast({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null;
  onDismiss: () => void;
}) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className={cn("toast", toast.tone === "error" && "toast-error")}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 8, x: "-50%" }}
          transition={{ duration: 0.22 }}
        >
          <div className="flex items-start gap-3">
            <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-current shadow-[0_0_6px_currentColor]" />
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={onDismiss}
              className="-mr-1 -mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded text-current/70 hover:text-current"
              aria-label="Dismiss notification"
            >
              <X size={12} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
