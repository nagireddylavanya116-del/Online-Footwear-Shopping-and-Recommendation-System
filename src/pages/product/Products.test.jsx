
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";
import "@testing-library/jest-dom/vitest";

import Products from "./Products";

describe("Products Component", () => {
  const renderProducts = () => {
    return render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );
  };

  test("should render Products page successfully", () => {
    renderProducts();

    expect(
      screen.getByRole("heading", { name: "Our Products" })
    ).toBeInTheDocument();
  });

  test("should display product description", () => {
    renderProducts();

    expect(
      screen.getByText(
        "Explore our collection of stylish and comfortable footwear."
      )
    ).toBeInTheDocument();
  });

  test("should display All Products heading", () => {
    renderProducts();

    expect(
      screen.getByRole("heading", { name: "All Products" })
    ).toBeInTheDocument();
  });

  test("should display total product count", () => {
    renderProducts();

    expect(screen.getByText("4 Products")).toBeInTheDocument();
  });

  test("should display all four product names", () => {
    renderProducts();

    expect(screen.getByText("Nike Running Shoes")).toBeInTheDocument();
    expect(screen.getByText("Casual Sneakers")).toBeInTheDocument();
    expect(screen.getByText("Sports Shoes")).toBeInTheDocument();
    expect(screen.getByText("Classic White Shoes")).toBeInTheDocument();
  });

  test("should display all product prices", () => {
    renderProducts();

    expect(screen.getByText("₹2,499")).toBeInTheDocument();
    expect(screen.getByText("₹1,799")).toBeInTheDocument();
    expect(screen.getByText("₹2,199")).toBeInTheDocument();
    expect(screen.getByText("₹1,499")).toBeInTheDocument();
  });

  test("should display all four product images", () => {
    renderProducts();

    const images = screen.getAllByRole("img");

    expect(images).toHaveLength(4);
  });

  test("should display correct image alternative text", () => {
    renderProducts();

    expect(
      screen.getByAltText("Nike Running Shoes")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("Casual Sneakers")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("Sports Shoes")
    ).toBeInTheDocument();

    expect(
      screen.getByAltText("Classic White Shoes")
    ).toBeInTheDocument();
  });

  test("should display View Product links for all products", () => {
    renderProducts();

    const viewLinks = screen.getAllByRole("link", {
      name: "View Product",
    });

    expect(viewLinks).toHaveLength(4);

    viewLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/products");
    });
  });

  test("should navigate Shop page links to Products route", () => {
    renderProducts();

    const links = screen.getAllByRole("link");

    links.forEach((link) => {
      expect(link).toHaveAttribute("href", "/products");
    });
  });

  test("should display ShoeAura collection labels", () => {
    renderProducts();

    const labels = screen.getAllByText("SHoeAURA COLLECTION");

    expect(labels).toHaveLength(4);
  });

  test("should apply responsive Bootstrap grid classes", () => {
    const { container } = renderProducts();

    const productColumns = container.querySelectorAll(
      ".col-lg-3.col-md-6.col-sm-6"
    );

    expect(productColumns).toHaveLength(4);
  });

  test("should render product cards with shadow and border styling", () => {
    const { container } = renderProducts();

    const cards = container.querySelectorAll(".product-card");

    expect(cards).toHaveLength(4);

    cards.forEach((card) => {
      expect(card).toHaveClass("shadow-sm");
      expect(card).toHaveClass("border-0");
      expect(card).toHaveClass("h-100");
    });
  });

  test("should render product images with correct styling", () => {
    renderProducts();

    const images = screen.getAllByRole("img");

    images.forEach((img) => {
      expect(img).toHaveStyle({
        height: "220px",
        objectFit: "cover",
      });
    });
  });
});
