
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "./ProductCard";

const mockProduct = {
  id: 1,
  name: "Nike Air Max",
  price: 4999,
  image: "https://example.com/shoe.jpg",
};

describe("ProductCard Component Testing", () => {
  const renderProductCard = () =>
    render(
      <MemoryRouter>
        <ProductCard product={mockProduct} />
      </MemoryRouter>
    );

  it("should render ProductCard component", () => {
    const { container } = renderProductCard();
    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display product name", () => {
    renderProductCard();
    expect(screen.getByText("Nike Air Max")).toBeInTheDocument();
  });

  it("should display product price", () => {
    renderProductCard();
    expect(screen.getByText("₹4,999")).toBeInTheDocument();
  });

  it("should display product image", () => {
    renderProductCard();
    expect(screen.getByAltText("Nike Air Max")).toBeInTheDocument();
  });

  it("should display correct image source", () => {
    renderProductCard();
    expect(screen.getByAltText("Nike Air Max")).toHaveAttribute(
      "src",
      mockProduct.image
    );
  });

  it("should display AURA ORIGINALS brand", () => {
    renderProductCard();
    expect(screen.getByText("AURA ORIGINALS")).toBeInTheDocument();
  });

  it("should display View Details button", () => {
    renderProductCard();
    expect(
      screen.getByRole("link", { name: "View Details" })
    ).toBeInTheDocument();
  });

  it("should navigate to correct product details page", () => {
    renderProductCard();
    expect(
      screen.getByRole("link", { name: "View Details" })
    ).toHaveAttribute("href", "/product/1");
  });

  it("should have product-card class", () => {
    const { container } = renderProductCard();
    expect(container.querySelector(".product-card")).toBeInTheDocument();
  });

  it("should have product-image class", () => {
    const { container } = renderProductCard();
    expect(container.querySelector(".product-image")).toBeInTheDocument();
  });
});
