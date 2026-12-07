
import { render, screen, fireEvent, within } from "@testing-library/react";
import { describe, test, expect, vi, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";

import Shop from "./Shop";

describe("Shop Component", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("renders Shop component", () => {
    render(<Shop />);
    expect(document.body).toBeInTheDocument();
  });

  test("displays Shop All Shoes heading", () => {
    render(<Shop />);
    expect(
      screen.getByRole("heading", { name: /shop all shoes/i })
    ).toBeInTheDocument();
  });

  test("displays all eight products", () => {
    render(<Shop />);
    expect(screen.getByText("8 products found")).toBeInTheDocument();
  });

  test("displays Nike shoes", () => {
    render(<Shop />);
    expect(
      screen.getByRole("heading", { name: "Nike Red Running Shoes" })
    ).toBeInTheDocument();
  });

  test("displays Casual sneakers", () => {
    render(<Shop />);
    expect(
      screen.getByRole("heading", { name: "Classic White Sneakers" })
    ).toBeInTheDocument();
  });

  test("displays Formal shoes", () => {
    render(<Shop />);
    expect(
      screen.getByRole("heading", { name: "Premium Formal Shoes" })
    ).toBeInTheDocument();
  });

  test("displays Sports shoes", () => {
    render(<Shop />);
    expect(
      screen.getByRole("heading", { name: "Sports Training Shoes" })
    ).toBeInTheDocument();
  });

  test("displays search input", () => {
    render(<Shop />);
    expect(
      screen.getByRole("textbox", { name: "Search shoes" })
    ).toBeInTheDocument();
  });

  test("searches for Nike shoes", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search shoes" }),
      { target: { value: "Nike" } }
    );

    expect(
      screen.getByRole("heading", { name: "Nike Red Running Shoes" })
    ).toBeInTheDocument();

    expect(screen.getByText("1 products found")).toBeInTheDocument();
  });

  test("search is case insensitive", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search shoes" }),
      { target: { value: "NIKE" } }
    );

    expect(
      screen.getByRole("heading", { name: "Nike Red Running Shoes" })
    ).toBeInTheDocument();
  });

  test("displays category filter", () => {
    render(<Shop />);
    expect(
      screen.getByRole("combobox", { name: "Filter by category" })
    ).toBeInTheDocument();
  });

  test("filters Running products", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("combobox", { name: "Filter by category" }),
      { target: { value: "Running" } }
    );

    expect(screen.getByText("2 products found")).toBeInTheDocument();
  });

  test("filters Casual products", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("combobox", { name: "Filter by category" }),
      { target: { value: "Casual" } }
    );

    expect(screen.getByText("3 products found")).toBeInTheDocument();
  });

  test("displays sorting dropdown", () => {
    render(<Shop />);
    expect(
      screen.getByRole("combobox", { name: "Sort products" })
    ).toBeInTheDocument();
  });

  test("sorts products by low price", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("combobox", { name: "Sort products" }),
      { target: { value: "low" } }
    );

    const prices = screen.getAllByText(/^₹/);
    expect(prices[0]).toHaveTextContent("₹1,499");
  });

  test("sorts products by high price", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("combobox", { name: "Sort products" }),
      { target: { value: "high" } }
    );

    const prices = screen.getAllByText(/^₹/);
    expect(prices[0]).toHaveTextContent("₹2,999");
  });

  test("displays Add to Cart buttons", () => {
    render(<Shop />);
    expect(
      screen.getAllByRole("button", { name: /add to cart/i })
    ).toHaveLength(8);
  });

  test("adds product to cart and displays alert", () => {
    const alertMock = vi
      .spyOn(window, "alert")
      .mockImplementation(() => {});

    render(<Shop />);

    const heading = screen.getByRole("heading", {
      name: "Nike Red Running Shoes",
    });

    const card = heading.closest(".shop-product-card");

    fireEvent.click(
      within(card).getByRole("button", { name: /add to cart/i })
    );

    expect(alertMock).toHaveBeenCalledWith(
      "Nike Red Running Shoes added to cart!"
    );
  });

  test("displays empty message for invalid search", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search shoes" }),
      { target: { value: "xyz123" } }
    );

    expect(
      screen.getByRole("heading", { name: /no shoes found/i })
    ).toBeInTheDocument();
  });

  test("clear filters restores products", () => {
    render(<Shop />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "Search shoes" }),
      { target: { value: "xyz123" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: /clear filters/i })
    );

    expect(screen.getByText("8 products found")).toBeInTheDocument();
  });

  test("displays eight product images", () => {
    render(<Shop />);
    expect(screen.getAllByRole("img")).toHaveLength(8);
  });
});
