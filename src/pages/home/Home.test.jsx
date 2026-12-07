import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

describe("Home Component Testing", () => {
  const renderHome = () =>
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

  it("should render Home component", () => {
    const { container } = renderHome();
    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display main heading", () => {
    renderHome();
    expect(
      screen.getByRole("heading", {
        name: "Step Into Style with ShoeAura",
      })
    ).toBeInTheDocument();
  });

  it("should display description", () => {
    renderHome();
    expect(
      screen.getByText(
        "Discover stylish, comfortable and affordable footwear."
      )
    ).toBeInTheDocument();
  });

  it("should display Shop Now button", () => {
    renderHome();
    expect(
      screen.getByRole("link", { name: "Shop Now" })
    ).toHaveAttribute("href", "/products");
  });

  it("should display Featured Products heading", () => {
    renderHome();
    expect(
      screen.getByRole("heading", { name: "Featured Products" })
    ).toBeInTheDocument();
  });

  it("should display Nike Running Shoes", () => {
    renderHome();
    expect(screen.getByText("Nike Running Shoes")).toBeInTheDocument();
  });

  it("should display Casual Sneakers", () => {
    renderHome();
    expect(screen.getByText("Casual Sneakers")).toBeInTheDocument();
  });

  it("should display Sports Shoes", () => {
    renderHome();
    expect(screen.getByText("Sports Shoes")).toBeInTheDocument();
  });

  it("should display Classic White Shoes", () => {
    renderHome();
    expect(screen.getByText("Classic White Shoes")).toBeInTheDocument();
  });

  it("should display all four featured product images", () => {
    renderHome();
    expect(screen.getAllByRole("img")).toHaveLength(4);
  });

  it("should display product prices", () => {
    renderHome();

    expect(screen.getByText("₹2,499")).toBeInTheDocument();
    expect(screen.getByText("₹1,799")).toBeInTheDocument();
    expect(screen.getByText("₹2,199")).toBeInTheDocument();
    expect(screen.getByText("₹1,499")).toBeInTheDocument();
  });

  it("should display four View Product buttons", () => {
    renderHome();
    expect(
      screen.getAllByRole("button", { name: "View Product" })
    ).toHaveLength(4);
  });

  it("should display View All Products link", () => {
    renderHome();
    expect(
      screen.getByRole("link", { name: "View All Products" })
    ).toHaveAttribute("href", "/products");
  });

  it("should have product images with alt text", () => {
    renderHome();

    expect(
      screen.getByAltText("Nike Running Shoes")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("Casual Sneakers")
    ).toBeInTheDocument();
  });

  it("should have product links pointing to products page", () => {
    renderHome();

    const productLinks = screen.getAllByRole("link").filter(
      (link) => link.getAttribute("href") === "/products"
    );

    expect(productLinks.length).toBeGreaterThanOrEqual(6);
  });
});