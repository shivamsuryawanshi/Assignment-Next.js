# Todo Workspace

A production-quality Todo application built with Next.js 15 and the App Router. Demonstrates clean architecture, strong TypeScript typing, React Context with custom hooks, localStorage persistence, and real-time cross-tab synchronisation via the BroadcastChannel API.

---

## Features

- ✅ **Add** todos with keyboard or button
- ✏️ **Edit** todos inline with auto-focus
- 🗑️ **Delete** individual todos
- ☑️ **Toggle** complete / incomplete
- 🔍 **Filter** by All · Active · Completed
- 🧹 **Clear** all completed in one action
- 💾 **LocalStorage** persistence across page reloads
- 🔄 **Cross-tab sync** — changes propagate instantly to other open tabs
- 📱 **Responsive** layout for all screen sizes
- 🌑 **Premium dark UI** with glassmorphism and smooth transitions

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode) |
| UI | React 19 |
| Styling | Tailwind CSS |
| State | React Context API + Custom Hooks |
| Persistence | LocalStorage |
| Cross-tab sync | BroadcastChannel API + storage event fallback |
| Icons | Lucide React |

---

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout and global styles
│   └── page.tsx            # Home page — composes provider and UI
│
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx    # Full-screen dark backdrop + glass card
│   │   └── PageHeader.tsx  # App title, icon badge, subtitle
│   └── todo/
│       ├── TodoApp.tsx     # Context consumer — assembles the full UI
│       ├── TodoInput.tsx   # Controlled input for creating todos
│       ├── TodoFilters.tsx # Segmented filter control
│       ├── TodoList.tsx    # Maps todos → TodoItem rows
│       ├── TodoItem.tsx    # Single row with inline edit mode
│       ├── TodoFooter.tsx  # Item count + Clear Completed
│       └── EmptyState.tsx  # Contextual empty state illustration
│
├── context/
│   ├── TodoContext.tsx     # createContext + useTodoContext guard hook
│   └── TodoProvider.tsx    # Wires useTodos + useCrossTabSync into context
│
├── hooks/
│   ├── useLocalStorage.ts  # Generic typed localStorage hook
│   ├── useTodos.ts         # Core CRUD state machine
│   └── useCrossTabSync.ts  # BroadcastChannel + storage event sync
│
├── lib/
│   ├── constants.ts        # Storage key, channel name, filter options
│   ├── storage.ts          # SSR-safe localStorage adapter
│   └── broadcast.ts        # Channel factory, typed message utils
│
└── types/
    └── todo.types.ts       # All shared TypeScript interfaces
```

---

## Getting Started

**Install dependencies**

```bash
npm install
```

**Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To test cross-tab sync, open the app in two browser tabs and make changes in one — the other will update instantly.

---

## Architecture & Design Principles

### Layered Dependency Direction
```
types/ → lib/ → hooks/ → context/ → components/
```
No layer imports from a layer above it.

### Principles Applied

| Principle | Implementation |
|---|---|
| **Single Responsibility** | Each hook, utility, and component does exactly one thing |
| **Composition over Inheritance** | Page is assembled from small, focused components |
| **Immutable State** | All state updates produce new objects — no direct mutation |
| **Strong Typing** | `strict` TypeScript, `ReadonlyArray`, no `any` anywhere |
| **Accessibility** | Semantic HTML, `aria-label`, `aria-pressed`, `role`, `aria-live` |
| **SSR Safety** | localStorage and BroadcastChannel access is guarded for server environments |

---

## Cross-Tab Synchronisation

Changes broadcast instantly via two channels for maximum compatibility:

1. **BroadcastChannel** — fast in-memory messaging between same-origin tabs
2. **storage event** — fallback for older browsers and external writes

Echo loops are prevented with a session-scoped `sourceTabId` stored in `sessionStorage`. Receiving tabs discard messages that originate from themselves.

---

## Future Improvements

- [ ] Framer Motion animations for list transitions
- [ ] Unit and integration tests (Vitest + React Testing Library)
- [ ] Drag & drop reordering
- [ ] Due dates and priority levels
- [ ] Category / tag support
- [ ] Cloud sync with user authentication
