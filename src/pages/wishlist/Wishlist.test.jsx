
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import "@testing-library/jest-dom/vitest";

import Wishlist from "./Wishlist";

describe("Wishlist Component", () => {
  test("renders Wishlist component", () => {
    render(<Wishlist />);
    expect(document.body).toBeInTheDocument();
  });

  test("displays My Wishlist heading", () => {
    render(<Wishlist />);
    expect(
      screen.getByRole("heading", { name: "My Wishlist" })
    ).toBeInTheDocument();
  });

  test("displays wishlist description", () => {
    render(<Wishlist />);
    expect(
      screen.getByText("Your wishlist products will appear here.")
    ).toBeInTheDocument();
  });

  test("heading is an h2 element", () => {
    render(<Wishlist />);
    expect(
      screen.getByRole("heading", { level: 2 })
    ).toHaveTextContent("My Wishlist");
  });

  test("displays container", () => {
    const { container } = render(<Wishlist />);
    expect(container.querySelector(".container")).toBeInTheDocument();
  });

  test("container has Bootstrap vertical padding class", () => {
    const { container } = render(<Wishlist />);
    expect(container.querySelector(".container")).toHaveClass("py-5");
  });

  test("renders only one heading", () => {
    render(<Wishlist />);
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  test("renders description as paragraph", () => {
    render(<Wishlist />);
    expect(screen.getByText(
      "Your wishlist products will appear here."
    ).tagName).toBe("P");
  });

  test("does not display product cards initially", () => {
    const { container } = render(<Wishlist />);
    expect(container.querySelectorAll(".wishlist-product-card")).toHaveLength(0);
  });

  test("matches the expected page content", () => {
    const { container } = render(<Wishlist />);
    expect(container).toHaveTextContent("My Wishlist");
    expect(container).toHaveTextContent(
      "Your wishlist products will appear here."
    );
  });
});
