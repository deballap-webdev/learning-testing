import fetchTodos from "../fetchTodos";
import { server } from "../../../mocks/server";
import { http, HttpResponse } from "msw";

describe("fetchTodos lib function", () => {
  it("should return the correct number of todo items", async () => {
    const todosArray = await fetchTodos();
    expect(todosArray.length).toBe(4);
  });

  it("should return an empty array with an error", async () => {
    server.use(
      http.get("/todos", () => {
        return new HttpResponse({ status: 400 });
      }),
    );

    const todosArray = await fetchTodos();
    expect(todosArray).toStrictEqual([]);
  });
});
