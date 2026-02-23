import { Navigate, createBrowserRouter } from "react-router-dom";

import { ProtectedRoutes } from "./protected-routes";
import { LoginPage } from "@/features/auth/views/login-page";
import { SignupPage } from "@/features/auth/views/signup-page";
import { RootRedirectPage } from "@/pages/root-redirect-page";
import { DashboardPage } from "@/features/dashboard/views/dashboard-page";
import { ConfigurationsPage } from "@/features/configurations/views/configurations-page";
import { NotificationsPage } from "@/features/notifications/views/notification-page";
import { CreateNotificationPage } from "@/features/notifications/views/create-notification-page";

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
      },
      {
        path: ":accountId/notifications",
        element: <NotificationsPage />,
      },
      {
        path: ":accountId/notifications/new",
        element: <CreateNotificationPage />,
      },
    ],
  },

  {
    path: "*",
    element: <Navigate replace to="/" />,
  },
]);
