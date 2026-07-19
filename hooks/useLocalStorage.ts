"use client";

import { useState, useEffect, useCallback } from "react";
import { readStorage, writeStorage } from "@/lib/storage";

type Updater<T> = (prev: T) => T;

/** Type predicate to check if the state setter input is a functional updater. */
function isUpdater<T>(valOrUpdater: T | Updater<T>): valOrUpdater is Updater<T> {
  return typeof valOrUpdater === "function";
}

/**
 * Synchronises a state value with `localStorage`.
 * SSR-safe: reads storage lazily in a mount effect.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (valOrUpdater: T | Updater<T>) => void] {
  const [value, setValueState] = useState<T>(initialValue);

  useEffect(() => {
    const stored = readStorage<T>(key);
    if (stored !== null) {
      setValueState(stored);
    }
  }, [key]);

  useEffect(() => {
    writeStorage<T>(key, value);
  }, [key, value]);

  const setValue = useCallback((valOrUpdater: T | Updater<T>) => {
    setValueState((prev) =>
      isUpdater(valOrUpdater) ? valOrUpdater(prev) : valOrUpdater
    );
  }, []);

  return [value, setValue];
}
