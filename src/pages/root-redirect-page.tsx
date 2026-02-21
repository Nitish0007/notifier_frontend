import { Navigate } from "react-router-dom";

import { getSessionAccountId } from "@/features/auth/model/auth-session";
import { useAppSelector } from "@/shared/store/hooks";

export function RootRedirectPage() {
  const session = useAppSelector((state) => state.auth.session);
  const sessionAccountId = getSessionAccountId(session);

  return <Navigate replace to={sessionAccountId ? `/${sessionAccountId}/dashboard` : "/login"} />;
}
