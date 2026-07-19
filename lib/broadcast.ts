import type { BroadcastMessage, Todo } from "@/types/todo.types";
import { BROADCAST_CHANNEL } from "@/lib/constants";

/**
 * Creates a `BroadcastChannel` scoped to the application.
 * Returns null if the BroadcastChannel API is unavailable (e.g., SSR).
 */
export function createChannel(): BroadcastChannel | null {
  if (typeof window === "undefined" || !("BroadcastChannel" in window)) {
    return null;
  }
  return new BroadcastChannel(BROADCAST_CHANNEL);
}

/** Posts a `TODOS_UPDATED` message to the given broadcast channel. */
export function postTodosUpdate(
  channel: BroadcastChannel | null,
  todos: ReadonlyArray<Todo>,
  sourceTabId: string
): void {
  if (!channel) return;

  const message: BroadcastMessage = {
    type: "TODOS_UPDATED",
    payload: todos,
    sourceTabId,
    timestamp: new Date().toISOString(),
  };

  channel.postMessage(message);
}

/** Runtime type guard checking if data is a valid BroadcastMessage. */
export function isBroadcastMessage(data: unknown): data is BroadcastMessage {
  return (
    typeof data === "object" &&
    data !== null &&
    (data as Record<string, unknown>)["type"] === "TODOS_UPDATED" &&
    Array.isArray((data as Record<string, unknown>)["payload"]) &&
    typeof (data as Record<string, unknown>)["sourceTabId"] === "string" &&
    typeof (data as Record<string, unknown>)["timestamp"] === "string"
  );
}
