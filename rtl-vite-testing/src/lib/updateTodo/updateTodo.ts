import type { Todo } from "../../types/Todo";

export default async function updateTodo(todo: Todo) {
  const res = await fetch(`/todo/${todo.id}`, {
    method: "PUT",
    body: JSON.stringify({ ...todo, completed: !todo.completed }),
  });

  if (!res.ok) throw Error("Failed to update todo");
  const updateTodo = await res.json();
  return updateTodo;
}
