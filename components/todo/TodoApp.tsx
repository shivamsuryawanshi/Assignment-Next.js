"use client";

import { useTodoContext } from "@/context/TodoContext";
import { TodoInput } from "./TodoInput";
import { TodoFilters } from "./TodoFilters";
import { TodoList } from "./TodoList";
import { TodoFooter } from "./TodoFooter";
import { EmptyState } from "./EmptyState";

const EMPTY_STATE_COPY: Record<
  "all" | "active" | "completed",
  { title: string; description: string }
> = {
  all: {
    title: "No todos yet",
    description: "Create your first task to get started.",
  },
  active: {
    title: "All caught up!",
    description: "You have no active tasks. Great work.",
  },
  completed: {
    title: "Nothing completed yet",
    description: "Finish a task and it will appear here.",
  },
};

/** Consumes TodoContext to compose the full Todo UI layout. */
export function TodoApp(): React.JSX.Element {
  const {
    filteredTodos,
    filter,
    activeCount,
    completedCount,
    addTodo,
    editTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    setFilter,
  } = useTodoContext();

  const emptyStateCopy = EMPTY_STATE_COPY[filter];

  return (
    <section aria-label="Todo application">
      <TodoInput onAddTodo={addTodo} />

      <TodoFilters currentFilter={filter} onFilterChange={setFilter} />

      {filteredTodos.length === 0 ? (
        <EmptyState
          title={emptyStateCopy.title}
          description={emptyStateCopy.description}
        />
      ) : (
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      )}

      <TodoFooter
        activeCount={activeCount}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
    </section>
  );
}
