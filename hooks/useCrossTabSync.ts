"use client";

import { useEffect, useRef } from "react";
import type { Todo } from "@/types/todo.types";
import { STORAGE_KEY } from "@/lib/constants";
import { createChannel, postTodosUpdate, isBroadcastMessage } from "@/lib/broadcast";
import { readStorage } from "@/lib/storage";

function getTabId(): string {
  const KEY = "todo_tab_id";
  let id = sessionStorage.getItem(KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(KEY, id);
  }
  return id;
}

/**
 * Synchronises todo state across multiple browser tabs using the
 * BroadcastChannel API and localStorage storage events.
 */
export function useCrossTabSync(
  todos: ReadonlyArray<Todo>,
  syncFromExternal: (todos: ReadonlyArray<Todo>) => void
): void {
  const channelRef = useRef<BroadcastChannel | null>(null);
  const tabIdRef = useRef<string>("");

  // Callback ref pattern to hold the latest function reference without re-binding listeners
  const syncRef = useRef(syncFromExternal);
  useEffect(() => {
    syncRef.current = syncFromExternal;
  }, [syncFromExternal]);

  useEffect(() => {
    tabIdRef.current = getTabId();
    channelRef.current = createChannel();

    const handleMessage = (event: MessageEvent): void => {
      if (!isBroadcastMessage(event.data)) return;
      if (event.data.sourceTabId === tabIdRef.current) return;
      syncRef.current(event.data.payload);
    };

    const handleStorageEvent = (event: StorageEvent): void => {
      if (event.key !== STORAGE_KEY || event.newValue === null) return;
      const incoming = readStorage<ReadonlyArray<Todo>>(STORAGE_KEY);
      if (incoming !== null) {
        syncRef.current(incoming);
      }
    };

    channelRef.current?.addEventListener("message", handleMessage);
    window.addEventListener("storage", handleStorageEvent);

    return () => {
      channelRef.current?.removeEventListener("message", handleMessage);
      channelRef.current?.close();
      window.removeEventListener("storage", handleStorageEvent);
    };
  }, []);

  const isMounted = useRef(false);

  useEffect(() => {
    // Avoid broadcasting state on initial render/hydration
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }
    postTodosUpdate(channelRef.current, todos, tabIdRef.current);
  }, [todos]);
}
