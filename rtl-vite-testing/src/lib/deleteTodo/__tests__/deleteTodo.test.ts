import { server } from "../../../mocks/server";
import deleteTodo from "../deleteTodo";
import { http, HttpResponse } from "msw";

const mockTodo = {
  userId: 1,
  title: "Wave hello! 👋",
  completed: false,
  id: 1,
};

describe("deleteTodo lib function", () => {
  it("should return a delete todo id", async () => {
    const deletedTodo = await deleteTodo(mockTodo);
    expect(deletedTodo).toEqual({ id: 1 });
  });

  it("should fail with an error", async () => {
    server.use(
      http.delete("/todo/:id", () => {
        new HttpResponse({ status: 400 });
      }),
    );

    try {
      await deleteTodo(mockTodo);
    } catch (e) {
      if (e instanceof Error)
        expect(e.message).toEqual("Failed to delete todo");
    }
  });
});
