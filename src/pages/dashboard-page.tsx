import { BellRing } from "lucide-react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSessionAccountId } from "@/features/auth/model/auth-session";
import { useAppSelector } from "@/shared/store/hooks";

const quickLinks = [
  {
    label: "Notification Configurations",
    description: "Create and manage channel configurations. Set a default per channel.",
    icon: BellRing,
    to: (id: string) => `/${id}/configurations`,
    cta: "Open Configurations",
  },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const { accountId } = useParams();
  const session = useAppSelector((state) => state.auth.session);

  if (!session) return <Navigate replace to="/login" />;

  const sessionAccountId = getSessionAccountId(session);
  if (!sessionAccountId) return <Navigate replace to="/login" />;
  if (accountId && accountId !== sessionAccountId)
    return <Navigate replace to={`/${sessionAccountId}/dashboard`} />;

  const firstName = session.account?.first_name ?? "";

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Welcome banner */}
      <div className="rounded-xl border bg-gradient-to-r from-primary/10 via-background to-background p-6">
        <h2 className="text-xl font-semibold">
          Welcome back{firstName ? `, ${firstName}` : ""}! 👋
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Here's a quick overview of your workspace.
        </p>
      </div>

      {/* Quick-link cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {quickLinks.map(({ label, description, icon: Icon, to, cta }) => (
          <Card key={label} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-4 text-primary" />
                </div>
                {label}
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button
                type="button"
                variant="default"
                onClick={() => navigate(to(sessionAccountId))}
              >
                {cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
