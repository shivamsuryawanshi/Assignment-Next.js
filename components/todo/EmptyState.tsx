import { ClipboardList } from "lucide-react";

interface EmptyStateProps {
  readonly title?: string;
  readonly description?: string;
}

/** Presentational component displayed when no todos match the current filter. */
export function EmptyState({
  title = "No todos yet",
  description = "Create your first task to get started.",
}: EmptyStateProps): React.JSX.Element {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <div className="h-16 w-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-5">
        <ClipboardList
          size={28}
          strokeWidth={1.5}
          className="text-zinc-600"
          aria-hidden="true"
        />
      </div>

      <p className="text-xl font-semibold text-zinc-100">{title}</p>
      <p className="mt-2 max-w-sm text-zinc-400 text-sm">{description}</p>
    </div>
  );
}
