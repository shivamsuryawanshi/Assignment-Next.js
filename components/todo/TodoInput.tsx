"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Plus } from "lucide-react";

interface TodoInputProps {
  readonly onAddTodo: (text: string) => void;
}

/** Controlled input form for adding new todo items. */
export function TodoInput({ onAddTodo }: TodoInputProps): React.JSX.Element {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const isEmpty = text.trim().length === 0;

  const handleSubmit = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddTodo(trimmed);
    setText("");
  }, [text, onAddTodo]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") handleSubmit();
    },
    [handleSubmit]
  );

  return (
    <div className="flex items-center gap-3 mb-6">
      <input
        ref={inputRef}
        id="todo-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new task…"
        aria-label="New todo text"
        className={[
          "flex-1 rounded-full",
          "border border-zinc-800",
          "bg-zinc-950/70",
          "px-5 py-3",
          "text-zinc-100 placeholder:text-zinc-500",
          "focus:outline-none focus:ring-2 focus:ring-blue-500/40",
          "transition-all duration-200",
        ].join(" ")}
      />

      <button
        onClick={handleSubmit}
        disabled={isEmpty}
        aria-label="Add todo"
        className={[
          "rounded-full px-5 py-3",
          "bg-blue-600 hover:bg-blue-500",
          "text-white font-medium",
          "flex items-center gap-2",
          "transition-all duration-200",
          "disabled:opacity-50 disabled:cursor-not-allowed",
        ].join(" ")}
      >
        <Plus size={18} strokeWidth={2} aria-hidden="true" />
        <span className="hidden sm:inline">Add</span>
      </button>
    </div>
  );
}
