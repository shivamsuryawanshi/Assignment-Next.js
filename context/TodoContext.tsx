import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { TodoContextValue } from "@/types/todo.types";

export const TodoContext = createContext<TodoContextValue | undefined>(undefined);

/**
 * Hook to consume the Todo context value.
 * Throws an error if used outside a TodoContextProvider.
 */
export function useTodoContext(): TodoContextValue {
  const ctx = useContext(TodoContext);
  if (ctx === undefined) {
    throw new Error(
      "useTodoContext must be used within a TodoContextProvider. " +
        "Ensure the component tree is wrapped with <TodoContextProvider>."
    );
  }
  return ctx;
}

export interface TodoContextProviderProps {
  readonly value: TodoContextValue;
  readonly children: ReactNode;
}

/** Stateless wrapper that provides the TodoContext value. */
export function TodoContextProvider({
  value,
  children,
}: TodoContextProviderProps): React.JSX.Element {
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
