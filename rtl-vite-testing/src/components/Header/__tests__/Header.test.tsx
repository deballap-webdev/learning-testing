import { render, screen } from "@testing-library/react";
import Header from "../Header";

describe("Header", () => {
  it('should render the "React Todos" heading', () => {
    render(<Header title="React Todos" />); // ARRANGE

    //ACT
    const header = screen.getByRole("heading", {
      name: "React Todos",
    });

    expect(header).toBeInTheDocument(); //ASSERT
  });

  it('should render "Debbie" as heading', () => {
    render(<Header title="Debbie" />); // ARRANGE

    //ACT
    const header = screen.getByRole("heading", {
      name: "Debbie",
    });

    expect(header).toBeInTheDocument(); //ASSERT
  });
});
