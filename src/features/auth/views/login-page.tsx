import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { LoginForm } from "@/features/auth/components/login-form";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { getSessionAccountId } from "@/features/auth/model/auth-session";
import { setSession } from "@/features/auth/model/auth-slice";
import { useLoginMutation } from "@/features/auth/services/auth-api";
import type { LoginPayload } from "@/features/auth/types";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";

export function LoginPage() {
  const [errorMessage, setErrorMessage] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const session = useAppSelector((state) => state.auth.session);
  const sessionAccountId = getSessionAccountId(session);
  const [login, { isLoading }] = useLoginMutation();

  if (sessionAccountId) {
    return <Navigate replace to={`/${sessionAccountId}/dashboard`} />;
  }

  async function handleSubmit(payload: LoginPayload) {
    setErrorMessage("");

    try {
      const authSession = await login(payload).unwrap();
      dispatch(setSession(authSession));
      const accountId = getSessionAccountId(authSession);
      navigate(accountId ? `/${accountId}/dashboard` : "/login", { replace: true });
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Unable to login. Please verify your credentials."));
    }
  }

  return (
    <AuthShell>
      <LoginForm
        errorMessage={errorMessage}
        isSubmitting={isLoading}
        onSubmit={handleSubmit}
        onSwitchToSignup={() => {
          navigate("/signup");
        }}
      />
    </AuthShell>
  );
}
