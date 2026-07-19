import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { TodoProvider } from "@/context/TodoProvider";
import { TodoApp } from "@/components/todo/TodoApp";

/** Main page composing the Todo provider, app shell, header, and main workspace. */
export default function Home(): React.JSX.Element {
  return (
    <TodoProvider>
      <AppShell>
        <PageHeader />
        <TodoApp />
      </AppShell>
    </TodoProvider>
  );
}
