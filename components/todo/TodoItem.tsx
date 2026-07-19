"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { CheckCircle2, Check, Pencil, Trash2, X } from "lucide-react";
import type { Todo } from "@/types/todo.types";

interface TodoItemProps {
  readonly todo: Todo;
  readonly onToggle: (id: string) => void;
  readonly onDelete: (id: string) => void;
  readonly onEdit: (id: string, text: string) => void;
}

/** Renders a single todo item row with inline editing capabilities. */
export function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps): React.JSX.Element {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }
  }, [isEditing]);

  const handleStartEdit = useCallback(() => {
    setEditText(todo.text);
    setIsEditing(true);
  }, [todo.text]);

  const handleSave = useCallback(() => {
    const trimmed = editText.trim();
    if (trimmed) onEdit(todo.id, trimmed);
    setIsEditing(false);
  }, [editText, todo.id, onEdit]);

  const handleCancel = useCallback(() => {
    setEditText(todo.text);
    setIsEditing(false);
  }, [todo.text]);

  const handleEditKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") handleSave();
      if (e.key === "Escape") handleCancel();
    },
    [handleSave, handleCancel]
  );

  return (
    <li className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 transition-all duration-200 hover:border-zinc-700 list-none">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
          className="shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          style={{
            borderColor: todo.completed ? "rgb(37 99 235)" : "rgb(63 63 70)",
            backgroundColor: todo.completed ? "rgb(37 99 235)" : "transparent",
          }}
        >
          {todo.completed && (
            <Check size={13} strokeWidth={3} className="text-white" aria-hidden="true" />
          )}
        </button>

        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleEditKeyDown}
            aria-label="Edit todo text"
            className="flex-1 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all duration-200 text-sm"
          />
        ) : (
          <span
            className={[
              "flex-1 text-sm leading-relaxed break-words",
              todo.completed
                ? "line-through text-zinc-500"
                : "text-zinc-100",
            ].join(" ")}
          >
            {todo.text}
          </span>
        )}

        <div className="flex items-center gap-1 shrink-0">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                aria-label="Save edit"
                className="h-8 w-8 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-600/15 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                <CheckCircle2 size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleCancel}
                aria-label="Cancel edit"
                className="h-8 w-8 rounded-full flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-500/40"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleStartEdit}
                aria-label={`Edit "${todo.text}"`}
                className="h-8 w-8 rounded-full flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-500/40"
              >
                <Pencil size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(todo.id)}
                aria-label={`Delete "${todo.text}"`}
                className="h-8 w-8 rounded-full flex items-center justify-center text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/40"
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
}
