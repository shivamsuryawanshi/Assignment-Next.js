/** Valid filter modes for the Todo list view. */
export type FilterType = "all" | "active" | "completed";

/**
 * Represents a single Todo item.
 * All properties are readonly — state updates must produce a new object.
 */
export interface Todo {
  /** UUID v4 generated at creation time. */
  readonly id: string;
  /** User-provided task description. Always a non-empty, trimmed string. */
  readonly text: string;
  readonly completed: boolean;
  /** ISO 8601 UTC timestamp. Set once at creation, never mutated. */
  readonly createdAt: string;
  /** ISO 8601 UTC timestamp. Refreshed on every edit or toggle. */
  readonly updatedAt: string;
}

/**
 * Typed message envelope sent over `BroadcastChannel` for cross-tab sync.
 * `sourceTabId` prevents the originating tab from processing its own message.
 */
export interface BroadcastMessage {
  readonly type: "TODOS_UPDATED";
  /** Full todo snapshot — receivers replace local state with this payload. */
  readonly payload: ReadonlyArray<Todo>;
  /** Session-scoped tab identifier stored in `sessionStorage`. */
  readonly sourceTabId: string;
  /** ISO 8601 dispatch timestamp used for deduplication. */
  readonly timestamp: string;
}

/**
 * Public API surface exposed by `TodoContext` to the component tree.
 * Action callbacks have stable references (via `useCallback`) so they are
 * safe to pass as props to memoized children.
 */
export interface TodoContextValue {
  readonly todos: ReadonlyArray<Todo>;
  /** Derived subset of `todos` matching the active filter. Render this list. */
  readonly filteredTodos: ReadonlyArray<Todo>;
  readonly filter: FilterType;
  /** Id of the todo currently in edit mode, or `null` if none. */
  readonly editingId: string | null;
  readonly activeCount: number;
  readonly completedCount: number;

  /** Creates a new todo. Id, timestamps, and `completed: false` are generated internally. */
  addTodo: (text: string) => void;
  /** Updates `text` and refreshes `updatedAt` for the given todo. */
  editTodo: (id: string, text: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  /** Removes all todos where `completed === true`. No-op if none exist. */
  clearCompleted: () => void;
  setFilter: (filter: FilterType) => void;
  /** Enters edit mode for a todo, or exits edit mode when passed `null`. */
  setEditingId: (id: string | null) => void;
}

/**
 * Return type of the `useTodos` hook.
 * Extends `TodoContextValue` with `syncFromExternal`, which is intentionally
 * excluded from the public context API — only `useCrossTabSync` should call it.
 */
export interface UseTodosReturn extends TodoContextValue {
  /**
   * Replaces local todo state with an externally received snapshot.
   * Must NOT trigger a new localStorage write or BroadcastChannel post —
   * this is what prevents infinite echo loops between tabs.
   */
  syncFromExternal: (todos: ReadonlyArray<Todo>) => void;
}
