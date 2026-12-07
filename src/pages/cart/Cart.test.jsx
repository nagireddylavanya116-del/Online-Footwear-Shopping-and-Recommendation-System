import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Cart from "./Cart";

describe("Cart Component Testing", () => {
  it("should render Cart component", () => {
    const { container } = render(<Cart />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display Your Cart heading", () => {
    render(<Cart />);
    expect(
      screen.getByRole("heading", { name: "Your Cart" })
    ).toBeInTheDocument();
  });

  it("should display selected products message", () => {
    render(<Cart />);
    expect(
      screen.getByText("Your selected products will appear here.")
    ).toBeInTheDocument();
  });

  it("should have container class", () => {
    const { container } = render(<Cart />);
    expect(container.firstChild).toHaveClass("container");
  });

  it("should have py-5 class", () => {
    const { container } = render(<Cart />);
    expect(container.firstChild).toHaveClass("py-5");
  });

  it("should display heading as h2", () => {
    render(<Cart />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Your Cart"
    );
  });
});