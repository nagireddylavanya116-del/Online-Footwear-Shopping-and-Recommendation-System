
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Loader from "./Loader";

describe("Loader Component Testing", () => {
  it("should render Loader component", () => {
    const { container } = render(<Loader />);

    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display Loading text", () => {
    render(<Loader />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("should display spinner", () => {
    render(<Loader />);

    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("should have spinner-border class", () => {
    const { container } = render(<Loader />);

    expect(
      container.querySelector(".spinner-border")
    ).toBeInTheDocument();
  });

  it("should have text-center class", () => {
    const { container } = render(<Loader />);

    expect(
      container.querySelector(".text-center")
    ).toBeInTheDocument();
  });

  it("should have py-5 class", () => {
    const { container } = render(<Loader />);

    expect(
      container.querySelector(".py-5")
    ).toBeInTheDocument();
  });

  it("should have mt-2 class on loading text", () => {
    const { container } = render(<Loader />);

    expect(
      container.querySelector(".mt-2")
    ).toBeInTheDocument();
  });
});

