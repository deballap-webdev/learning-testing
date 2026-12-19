import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddTodo from "../AddTodo";

const mockSetTodos = vitest.fn();

describe("AddTodo", () => {
  describe("Render", () => {
    it("should render the input", () => {
      render(<AddTodo setTodos={mockSetTodos} />); // ARRANGE
      const input = screen.getByPlaceholderText("New Todo"); // ACT
      expect(input).toBeInTheDocument(); // ASSERT
    });

    it("should render a  disabled button", () => {
      render(<AddTodo setTodos={mockSetTodos} />); // ARRANGE
      const button = screen.getByRole("button", {
        name: "Submit",
      }); // ACT
      expect(button).toBeDisabled(); // ASSERT
    });
  });

  describe("Behavior", () => {
    it("should be able to add text to the input", async () => {
      render(<AddTodo setTodos={mockSetTodos} />); //Arrange
      //Act
      const input = screen.getByPlaceholderText("New Todo");
      await userEvent.type(input, "Hey there");
      expect(input).toHaveValue("Hey there"); // Assert
    });

    it("should enable submit button when text in input", async () => {
      render(<AddTodo setTodos={mockSetTodos} />); //Arrange

      //Act
      const input = screen.getByPlaceholderText("New Todo");
      await userEvent.type(input, "Hey there");
      const button = screen.getByRole("button", {
        name: "Submit",
      });

      expect(button).toBeEnabled(); //Assert
    });

    it("should empty the text input when submitted", async () => {
      render(<AddTodo setTodos={mockSetTodos} />); //Arrange

      //Act
      const input = screen.getByPlaceholderText("New Todo");
      await userEvent.type(input, "Hey there");
      const button = screen.getByRole("button", {
        name: "Submit",
      });
      await userEvent.click(button);

      expect(input).toHaveValue(""); //Assert
    });

    it("should call 'setTodos' function when submitted", async () => {
      render(<AddTodo setTodos={mockSetTodos} />); //Arrange

      //Act
      const input = screen.getByPlaceholderText("New Todo");
      await userEvent.type(input, "Hey there");
      const button = screen.getByRole("button", {
        name: "Submit",
      });
      await userEvent.click(button);

      expect(mockSetTodos).toHaveBeenCalled(); // Assert
    });
  });
});
