import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { AUTH_STORAGE_KEY } from "@/features/auth/model/auth-slice";
import type { AuthSession } from "@/features/auth/types";

function getPersistedSession(): AuthSession | null {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL + "/api/v1",
    prepareHeaders: (headers, { endpoint }) => {
      const publicEndpoints = new Set(["login", "signup"]);
      if (publicEndpoints.has(endpoint)) {
        headers.set("Content-Type", "application/json");
        return headers;
      }

      const session = getPersistedSession();

      if (session?.auth_token) {
        headers.set("Authorization", session.auth_token);
      }

      headers.set("Content-Type", "application/json");

      return headers;
    },
  }),
  tagTypes: ["Auth", "AccountSettings", "NotificationConfigurations", "Notifications"],
  endpoints: () => ({}),
});
