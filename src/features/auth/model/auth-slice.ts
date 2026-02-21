import { createSlice } from "@reduxjs/toolkit";

import { normalizeAuthSession } from "@/features/auth/model/auth-session";
import type { AuthSession } from "@/features/auth/types";

export const AUTH_STORAGE_KEY = "notifier:auth-session";

type AuthState = {
  session: AuthSession | null;
};

function loadInitialSession(): AuthSession | null {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return normalizeAuthSession(JSON.parse(raw));
  } catch {
    return null;
  }
}

const initialState: AuthState = {
  session: loadInitialSession(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: { payload: unknown }) {
      const session = normalizeAuthSession(action.payload);

      if (!session) {
        state.session = null;
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return;
      }

      state.session = session;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    },
    clearSession(state) {
      state.session = null;
      localStorage.removeItem(AUTH_STORAGE_KEY);
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export const authReducer = authSlice.reducer;
