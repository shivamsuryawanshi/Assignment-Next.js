import type { Todo } from "@/types/todo.types";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  readonly todos: ReadonlyArray<Todo>;
  readonly onToggle: (id: string) => void;
  readonly onDelete: (id: string) => void;
  readonly onEdit: (id: string, text: string) => void;
}

/** Renders a list of TodoItem components inside a semantic <ul>. */
export function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps): React.JSX.Element | null {
  if (todos.length === 0) return null;

  return (
    <ul
      aria-label="Todo list"
      className="flex flex-col gap-3"
    >
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
