import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export function getApiErrorMessage(error: unknown, fallbackMessage: string): string {
  if (!error || typeof error !== "object") {
    return fallbackMessage;
  }

  const apiError = error as FetchBaseQueryError;

  if ("data" in apiError && apiError.data && typeof apiError.data === "object") {
    const maybeMessage = (apiError.data as { message?: string }).message;
    if (maybeMessage) {
      return maybeMessage;
    }
  }

  if ("error" in apiError && typeof apiError.error === "string") {
    return apiError.error;
  }

  return fallbackMessage;
}
