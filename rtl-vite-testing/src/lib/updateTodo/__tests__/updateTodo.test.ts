import updateTodo from "../updateTodo";
import { server } from "../../../mocks/server";
import { http, HttpResponse } from "msw";

const mockTodo = {
  userId: 1,
  title: "Wave hello! 👋",
  completed: false,
  id: 1,
};

describe("updateTodo lib function", () => {
  it("should returm the updated todo item", async () => {
    const updatedTodo = await updateTodo(mockTodo);
    expect(updatedTodo).toEqual({ ...mockTodo, completed: true });
  });

  it("should fail with an error", async () => {
    server.use(
      http.put("/todo/:id", () => {
        new HttpResponse({ status: 400 });
      }),
    );

    try {
      await updateTodo(mockTodo);
    } catch (e) {
      if (e instanceof Error) {
        expect(e.message).toEqual("Failed to update todo");
      }
    }
  });
});
