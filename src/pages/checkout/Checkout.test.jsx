
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Checkout from "./Checkout";

describe("Checkout Component", () => {

  it("should render Checkout component", () => {
    render(<Checkout />);

    expect(screen.getByText("Checkout")).toBeInTheDocument();
  });

  it("should display checkout heading", () => {
    render(<Checkout />);

    expect(
      screen.getByRole("heading", { name: "Checkout" })
    ).toBeInTheDocument();
  });

  it("should display order completion message", () => {
    render(<Checkout />);

    expect(
      screen.getByText("Complete your order here.")
    ).toBeInTheDocument();
  });

  it("should render container", () => {
    const { container } = render(<Checkout />);

    expect(
      container.querySelector(".container")
    ).toBeInTheDocument();
  });

  it("should apply py-5 class", () => {
    const { container } = render(<Checkout />);

    expect(
      container.querySelector(".py-5")
    ).toBeInTheDocument();
  });

});
