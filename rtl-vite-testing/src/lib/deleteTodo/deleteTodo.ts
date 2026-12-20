import type { Todo } from "../../types/Todo";

export default async function deleteTodo(todo: Todo) {
  const res = await fetch(`/todo/${todo.id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: todo.id,
    }),
  });

  if (!res.ok) throw Error("Failed to delete todo");
  return await res.json();
}
