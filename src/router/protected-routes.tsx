import { Navigate } from "react-router-dom";

import { AppLayout } from "@/components/layout/app-layout";
import { useAppSelector } from "@/shared/store/hooks";

export function ProtectedRoutes() {
  const session = useAppSelector((state) => state.auth.session);

  if (!session) {
    return <Navigate replace to="/login" />;
  }

  return <AppLayout />;
}