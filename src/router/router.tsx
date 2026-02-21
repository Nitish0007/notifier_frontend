import { Navigate, createBrowserRouter } from "react-router-dom";

import { DashboardPage } from "@/pages/dashboard-page";
import { ConfigurationsPage } from "@/pages/configurations-page";
import { LoginPage } from "@/features/auth/views/login-page";
import { RootRedirectPage } from "@/pages/root-redirect-page";
import { SignupPage } from "@/features/auth/views/signup-page";
import { ProtectedRoutes } from "./protected-routes";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirectPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },

  {
    element: <ProtectedRoutes />,
    children: [
      {
        path: ":accountId/dashboard",
        element: <DashboardPage />,
      },
      {
        path: ":accountId/configurations",
        element: <ConfigurationsPage />,
      }
    ],
  },

  {
    path: "*",
    element: <Navigate replace to="/" />,
  },
]);
