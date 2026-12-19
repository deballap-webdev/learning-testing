import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe("App", () => {
  it("should add a todo", async () => {
    render(<App />); //Arrange

    //Act
    const input = screen.getByPlaceholderText("New Todo");
    await userEvent.type(input, "Hello");

    //Act
    const button = screen.getByRole("button", {
      name: "Submit",
    });
    await userEvent.click(button);
    const todoItem = await screen.findByText("Hello");

    expect(todoItem).toHaveTextContent("Hello"); // Assert
  });

  it("should edit a todo", async () => {
    render(<App />); // Arrange

    // Act
    const checkbox = screen.getAllByRole("checkbox")[0] as HTMLInputElement;
    expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);

    expect(checkbox).toBeChecked(); //Assert
  });

  it("should delete a todo", async () => {
    render(<App />); // Arrange

    const todoItem = screen.queryByText("Write Code 💻");
    expect(todoItem).toBeInTheDocument(); // Assert

    //Act
    const deleteButton = screen.getAllByTestId("delete-button")[0];
    await userEvent.click(deleteButton);

    expect(todoItem).not.toBeInTheDocument(); // Assert
  });
});
