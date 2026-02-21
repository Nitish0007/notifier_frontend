import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { AuthShell } from "@/features/auth/components/auth-shell";
import { getSessionAccountId } from "@/features/auth/model/auth-session";
import { setSession } from "@/features/auth/model/auth-slice";
import { useSignupMutation } from "@/features/auth/services/auth-api";
import type { SignupPayload } from "@/features/auth/types";
import { SignupForm } from "@/features/auth/components/signup-form";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";

export function SignupPage() {
  const [errorMessage, setErrorMessage] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const session = useAppSelector((state) => state.auth.session);
  const sessionAccountId = getSessionAccountId(session);
  const [signup, { isLoading }] = useSignupMutation();

  if (sessionAccountId) {
    return <Navigate replace to={`/${sessionAccountId}/dashboard`} />;
  }

  async function handleSubmit(payload: SignupPayload) {
    setErrorMessage("");

    try {
      const authSession = await signup(payload).unwrap();
      dispatch(setSession(authSession));
      const accountId = getSessionAccountId(authSession);
      navigate(accountId ? `/${accountId}/dashboard` : "/login", { replace: true });
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Unable to create account. Please try again."));
    }
  }

  return (
    <AuthShell>
      <SignupForm
        errorMessage={errorMessage}
        isSubmitting={isLoading}
        onSubmit={handleSubmit}
        onSwitchToLogin={() => {
          navigate("/login");
        }}
      />
    </AuthShell>
  );
}
