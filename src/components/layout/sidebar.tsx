import * as Icons from "lucide-react";
import { BellRing } from "lucide-react";
import { NavLink, useParams } from "react-router-dom";
import { useSidebar } from "./sidebar-context";
import sidebarConfig from "@/config/sidebar.json";

interface NavItem {
  label: string;
  icon: string;
  to: string;
}

export function Sidebar() {
  const { accountId = "" } = useParams();
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className={`flex h-screen flex-col border-r bg-sidebar text-sidebar-foreground shrink-0 transition-all duration-300 ${collapsed ? "w-16" : "w-60"
        }`}
    >
      {/* Brand - Clickable to toggle */}
      <div
        onClick={toggle}
        className="flex h-[57px] items-center gap-3 px-4 border-b border-sidebar-border overflow-hidden cursor-pointer hover:bg-sidebar-accent transition-colors"
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary">
          <BellRing className="size-4 text-primary-foreground" />
        </div>
        {!collapsed && <span className="text-base font-semibold tracking-tight truncate">Notifier</span>}
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {(sidebarConfig as NavItem[]).map((item) => {
          const Icon = Icons[item.icon as keyof typeof Icons] as Icons.LucideIcon;
          const href = item.to.replace(":accountId", accountId);

          return (
            <NavLink
              key={item.label}
              to={href}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  collapsed ? "justify-center px-0" : "",
                ].join(" ")
              }
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer hint */}
      {!collapsed && (
        <div className="px-5 py-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground truncate">Notifier v1.0</p>
        </div>
      )}
    </aside>
  );
}
