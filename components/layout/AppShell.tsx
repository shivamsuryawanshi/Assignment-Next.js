import type { ReactNode } from "react";

interface AppShellProps {
  readonly children: ReactNode;
}

/** Presentational container laying out page content inside a glassmorphic card. */
export function AppShell({ children }: AppShellProps): React.JSX.Element {
  return (
    <div className="min-h-screen w-full bg-zinc-950 flex items-start justify-center px-4 py-12 sm:py-16">
      <div
        className={[
          "w-full max-w-3xl",
          "rounded-3xl",
          "border border-zinc-800",
          "bg-zinc-900/80 backdrop-blur-xl",
          "shadow-2xl",
          "p-6 sm:p-8",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}
