"use client";

import { useState, useMemo, useCallback } from "react";
import type { Todo, FilterType, UseTodosReturn } from "@/types/todo.types";
import { STORAGE_KEY } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";

/**
 * Core state machine hook for Todo CRUD operations, filtering, and active edit state.
 */
export function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEY, []);
  const [filter, setFilterState] = useState<FilterType>("all");
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredTodos = useMemo<Todo[]>(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  const addTodo = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date().toISOString();
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    setTodos((prev) => [...prev, newTodo]);
  }, [setTodos]);

  const editTodo = useCallback((id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, text: trimmed, updatedAt: new Date().toISOString() }
          : t
      )
    );
  }, [setTodos]);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, [setTodos]);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      )
    );
  }, [setTodos]);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, [setTodos]);

  const setFilter = useCallback((value: FilterType) => {
    setFilterState(value);
  }, []);

  /**
   * Updates state with an external snapshot.
   * Bypasses local side effects to prevent infinite sync loops.
   */
  const syncFromExternal = useCallback(
    (incomingTodos: ReadonlyArray<Todo>) => {
      setTodos([...incomingTodos]);
    },
    [setTodos]
  );

  return {
    todos,
    filteredTodos,
    filter,
    editingId,
    activeCount,
    completedCount,
    addTodo,
    editTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    setFilter,
    setEditingId,
    syncFromExternal,
  };
}
