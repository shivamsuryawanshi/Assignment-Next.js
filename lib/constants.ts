import type { FilterType } from "@/types/todo.types";

export const STORAGE_KEY = "cartigram-todo-storage" as const;

export const BROADCAST_CHANNEL = "cartigram-todo-channel" as const;

export const FILTER_OPTIONS: readonly FilterType[] = [
  "all",
  "active",
  "completed",
] as const;
