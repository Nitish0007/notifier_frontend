import { LogOut } from "lucide-react";
import { useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { getSessionAccountId } from "@/features/auth/model/auth-session";
import { clearSession } from "@/features/auth/model/auth-slice";
import { useLogoutMutation } from "@/features/auth/services/auth-api";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";

const routeTitles: Record<string, string> = {
  dashboard: "Dashboard",
  configurations: "Configurations",
};

function getPageTitle(pathname: string): string {
  const segment = pathname.split("/").at(-1) ?? "";
  return routeTitles[segment] ?? "Notifier";
}

export function Navbar() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const session = useAppSelector((state) => state.auth.session);
  const [logout, { isLoading }] = useLogoutMutation();

  const accountId = getSessionAccountId(session) ?? "";
  const firstName = session?.account?.first_name ?? "";
  const lastName = session?.account?.last_name ?? "";
  const initials = `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase() || "U";
  const fullName = [firstName, lastName].filter(Boolean).join(" ") || accountId;

  async function handleLogout() {
    try {
      await logout().unwrap();
    } catch {
      /* ignore — clear locally anyway */
    }
    dispatch(clearSession());
  }

  return (
    <header className="flex h-[57px] shrink-0 items-center justify-between border-b bg-background px-6">
      <h1 className="text-lg font-semibold">{getPageTitle(location.pathname)}</h1>

      <div className="flex items-center gap-3">
        {/* User badge */}
        <div className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm">
          <div className="flex size-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
            {initials}
          </div>
          <span className="hidden text-sm font-medium sm:block">{fullName}</span>
        </div>

        <Button
          disabled={isLoading}
          size="sm"
          variant="outline"
          onClick={handleLogout}
        >
          <LogOut className="size-4" />
          <span className="hidden sm:inline">{isLoading ? "Logging out…" : "Logout"}</span>
        </Button>
      </div>
    </header>
  );
}
