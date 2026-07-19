interface TodoFooterProps {
  readonly activeCount: number;
  readonly completedCount: number;
  readonly onClearCompleted: () => void;
}

/** Presentational footer showing total active count and conditional "Clear Completed" action. */
export function TodoFooter({
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps): React.JSX.Element | null {
  const totalCount = activeCount + completedCount;
  if (totalCount === 0) return null;

  return (
    <footer className="flex items-center justify-between mt-6 pt-5 border-t border-zinc-800">
      <p className="text-sm text-zinc-400">
        <span className="font-semibold text-zinc-200">{activeCount}</span>{" "}
        {activeCount === 1 ? "item" : "items"} left
      </p>

      {completedCount > 0 && (
        <button
          type="button"
          onClick={onClearCompleted}
          aria-label={`Clear ${completedCount} completed ${completedCount === 1 ? "todo" : "todos"}`}
          className="text-sm text-zinc-500 hover:text-red-400 transition-colors duration-200"
        >
          Clear Completed
        </button>
      )}
    </footer>
  );
}
