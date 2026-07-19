const isAvailable = (): boolean =>
  typeof window !== "undefined" && typeof window.localStorage !== "undefined";

/** Reads and deserialises a value from `localStorage`. */
export function readStorage<T>(key: string): T | null {
  if (!isAvailable()) return null;

  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/** Serialises and writes a value to `localStorage`. */
export function writeStorage<T>(key: string, value: T): void {
  if (!isAvailable()) return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or serialisation failure is silently ignored.
  }
}

/** Removes an entry from `localStorage` by key. */
export function removeStorage(key: string): void {
  if (!isAvailable()) return;
  localStorage.removeItem(key);
}
