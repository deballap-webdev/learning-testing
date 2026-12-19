import { render, screen } from "@testing-library/react";
import TodoList from "../TodoList";

const mockTodos = [
  {
    userId: 1,
    title: "Write Code! 💻",
    completed: false,
    id: 1,
  },
  {
    userId: 1,
    title: "Get Some Sleep 😴💤",
    completed: false,
    id: 2,
  },
];

const mockSetTodos = vitest.fn();

describe("TodoList", () => {
  it('should render "No Todos Available" when the array is empty', () => {
    render(<TodoList todos={[]} setTodos={mockSetTodos} />); //Arrange
    const message = screen.getByText("No Todos Available"); //Act
    expect(message).toBeInTheDocument(); //Assert
  });

  it("should render a list with the correct number of items", () => {
    render(<TodoList todos={mockTodos} setTodos={mockSetTodos} />); //Arrange
    const todosArray = screen.getAllByRole("article"); //Act
    expect(todosArray.length).toBe(mockTodos.length); //Assert
  });

  it("should render the todos with in the correct order", () => {
    render(<TodoList todos={mockTodos} setTodos={mockSetTodos} />); //Arrange
    const firstItem = screen.getAllByTestId("todo-item")[0]; //Act
    expect(firstItem).toHaveTextContent("Get Some Sleep 😴💤"); //Assert
  });
});
