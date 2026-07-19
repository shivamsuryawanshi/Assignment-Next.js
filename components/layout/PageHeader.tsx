import { CheckCircle2 } from "lucide-react";

/** Displays the main Workspace page heading and descriptive branding. */
export function PageHeader(): React.JSX.Element {
  return (
    <header className="flex items-center gap-4 mb-8">
      <div className="h-12 w-12 rounded-full bg-blue-600/15 text-blue-500 flex items-center justify-center shrink-0">
        <CheckCircle2 size={24} strokeWidth={1.75} aria-hidden="true" />
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
          Todo Workspace
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mt-0.5">
          Stay focused. Finish faster.
        </p>
      </div>
    </header>
  );
}
