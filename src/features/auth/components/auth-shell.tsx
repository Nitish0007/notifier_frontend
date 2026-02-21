import type { ReactNode } from "react";

type AuthShellProps = {
  children: ReactNode;
};

export function AuthShell({ children }: AuthShellProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--color-primary)/12,_transparent_60%),radial-gradient(ellipse_at_bottom,_var(--color-chart-2)/12,_transparent_50%)] p-4 md:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-5xl items-center justify-center md:min-h-[calc(100vh-4rem)]">
        <section className="grid w-full items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="hidden space-y-4 md:block">
            <p className="text-primary font-semibold">Notifier Console</p>
            <h1 className="text-4xl leading-tight font-semibold">
              Central place to manage login and notification channels.
            </h1>
            <p className="text-muted-foreground text-base">
              Configure email, SMS, webhook, push, and Slack settings from one account workspace.
            </p>
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
