import { baseApi } from "@/shared/api/base-api";
import { normalizeAuthSession } from "@/features/auth/model/auth-session";
import type { AuthResponse, AuthSession, LoginPayload, SignupPayload } from "@/features/auth/types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthSession, LoginPayload>({
      query: (payload) => ({
        url: "/login.json",
        method: "POST",
        body: payload,
      }),
      transformResponse: (response: AuthResponse) => {
        const session = normalizeAuthSession(response?.data ?? response);

        if (!session) {
          throw new Error("Login response is missing account details.");
        }

        return session;
      },
      invalidatesTags: ["Auth"],
    }),
    signup: builder.mutation<AuthSession, SignupPayload>({
      query: (payload) => ({
        url: "/signup.json",
        method: "POST",
        body: payload,
      }),
      transformResponse: (response: AuthResponse) => {
        const session = normalizeAuthSession(response?.data ?? response);

        if (!session) {
          throw new Error("Signup response is missing account details.");
        }

        return session;
      },
      invalidatesTags: ["Auth"],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/logout.json",
        method: "POST",
      }),
      invalidatesTags: ["Auth", "AccountSettings", "NotificationConfigurations"],
    }),
  }),
});

export const { useLoginMutation, useSignupMutation, useLogoutMutation } = authApi;
