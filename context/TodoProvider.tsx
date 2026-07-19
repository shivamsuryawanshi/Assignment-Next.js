"use client";

import type { ReactNode } from "react";
import { useTodos } from "@/hooks/useTodos";
import { useCrossTabSync } from "@/hooks/useCrossTabSync";
import { TodoContextProvider } from "@/context/TodoContext";

interface TodoProviderProps {
  readonly children: ReactNode;
}

/** Wires useTodos and useCrossTabSync and exposes the state via TodoContextProvider. */
export function TodoProvider({ children }: TodoProviderProps): React.JSX.Element {
  const todoState = useTodos();
  useCrossTabSync(todoState.todos, todoState.syncFromExternal);

  return (
    <TodoContextProvider value={todoState}>{children}</TodoContextProvider>
  );
}
