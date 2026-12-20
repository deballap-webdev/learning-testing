import { render, screen } from "@testing-library/react";
import TodoItem from "../TodoItem";
import userEvent from "@testing-library/user-event";

const mockTodo = {
  userId: 1,
  title: "Write Code! 💻",
  completed: false,
  id: 1,
};

const mockSetTodos = vitest.fn();

describe("AddTodo", () => {
  describe("Render", () => {
    it("should render an article", () => {
      render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />); //ARRANGE
      const article = screen.getByRole("article"); // ACT
      expect(article).toBeInTheDocument(); // ASSERT
    });

    it("should render a label", () => {
      render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />); //ARRANGE
      const label = screen.getByTestId("todo-item"); // ACT
      expect(label).toBeInTheDocument(); // ASSERT
    });

    it("should render a checkbox", () => {
      render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />); //ARRANGE
      const checkbox = screen.getByRole("checkbox"); // ACT
      expect(checkbox).toBeInTheDocument(); // ASSERT
    });

    it("should render a button", () => {
      render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />); //ARRANGE
      const checkbox = screen.getByRole("button"); // ACT
      expect(checkbox).toBeInTheDocument(); // ASSERT
    });
  });

  describe("Behaviour", () => {
    it("should call setTodos when checkbox clicked", async () => {
      render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />); //ARRANGE

      //ACT
      const checkbox = screen.getByRole("checkbox");
      await userEvent.click(checkbox);

      expect(mockSetTodos).toHaveBeenCalled(); // ASSERT
    });

    it("should call setTodos when button clicked", async () => {
      render(<TodoItem todo={mockTodo} setTodos={mockSetTodos} />); //ARRANGE

      //ACT
      const button = screen.getByRole("button");
      await userEvent.click(button);

      expect(mockSetTodos).toHaveBeenCalled(); // ASSERT
    });
  });
});
