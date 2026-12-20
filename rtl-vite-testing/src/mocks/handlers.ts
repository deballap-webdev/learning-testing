import { http, HttpResponse } from "msw";
import type { Todo } from "../types/Todo";

interface PostBody {
  title: string;
}

export const handlers = [
  http.get("/todos", () => {
    return HttpResponse.json(
      [
        {
          userId: 1,
          title: "Wave hello! 👋",
          completed: false,
          id: 1,
        },
        {
          userId: 1,
          title: "Get Coffee ☕☕☕",
          completed: false,
          id: 2,
        },
        {
          userId: 1,
          title: "Go to Work ⚒",
          completed: false,
          id: 3,
        },
        {
          userId: 1,
          title: "Write Code 💻",
          completed: false,
          id: 4,
        },
      ],
      { status: 200 },
    );
  }),

  http.post("/todo", async ({ request }) => {
    const { title } = (await request.json()) as PostBody;
    return HttpResponse.json(
      {
        userId: 1,
        title,
        completed: false,
        id: 5,
      },
      { status: 201 },
    );
  }),

  http.put("/todos/:id", async ({ request }) => {
    const { id, userId, title, completed } = (await request.json()) as Todo;

    return HttpResponse.json(
      {
        userId,
        title,
        completed,
        id,
      },
      {
        status: 200,
      },
    );
  }),

  http.delete("/todo/:id", async (request) => {
    const { id } = request.params;
    return HttpResponse.json({
      id: Number(id),
    });
  }),
];
