import { todos } from "@/lib/todos-data";

import { AddTodoForm } from "../../AddTodoForm";
import { TodoList } from "./components/TodoList";

export default function TodosPage() {
  console.log("サーバーで一覧を組み立てる");
  return (
    <main>
      <h1>TODO</h1>
      <AddTodoForm />
      <TodoList todos={todos} />
    </main>
  );
}