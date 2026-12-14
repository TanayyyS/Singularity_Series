import { FILE_LIMITS } from "@/lib/constants";
import { fileExtension, formatBytes } from "@/lib/utils";
import type { FileMeta } from "@/types/mission";

export type FileValidationResult =
  | { ok: true; meta: FileMeta }
  | { ok: false; error: string };

const ALLOWED_EXTENSIONS = new Set<string>(FILE_LIMITS.extensions);
const ALLOWED_MIME_TYPES = new Set<string>(FILE_LIMITS.mimeTypes);

export function validatePitchDeck(file: File): FileValidationResult {
  const extension = fileExtension(file.name);

  if (!extension || !ALLOWED_EXTENSIONS.has(extension)) {
    return {
      ok: false,
      error: "Unsupported file type. Choose a .ppt, .pptx or .pdf file.",
    };
  }

  if (file.size <= 0) {
    return {
      ok: false,
      error: "This file appears to be empty. Choose another file.",
    };
  }

  if (file.size > FILE_LIMITS.maxBytes) {
    return {
      ok: false,
      error: `File is too large (${formatBytes(file.size)}). The maximum is 20 MB.`,
    };
  }

  const normalizedType = (file.type || "").toLowerCase();
  if (normalizedType && !ALLOWED_MIME_TYPES.has(normalizedType)) {
    return {
      ok: false,
      error: "The file type reported by your device is not supported.",
    };
  }

  return {
    ok: true,
    meta: {
      name: file.name,
      size: file.size,
      type: normalizedType || mimeForExtension(extension),
      extension,
      selectedAt: new Date().toISOString(),
    },
  };
}

export function isStoredFileValid(file: FileMeta | null): boolean {
  if (!file) return false;
  if (!file.name || typeof file.size !== "number") return false;
  if (!ALLOWED_EXTENSIONS.has(file.extension)) return false;
  if (file.size <= 0 || file.size > FILE_LIMITS.maxBytes) return false;
  return true;
}

function mimeForExtension(extension: string): string {
  if (extension === "pdf") return "application/pdf";
  if (extension === "ppt") return "application/vnd.ms-powerpoint";
  return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
}
