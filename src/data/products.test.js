
import { describe, it, expect } from "vitest";
import products from "./products";

describe("Products Data Testing", () => {

  it("should export products as an array", () => {
    expect(Array.isArray(products)).toBe(true);
  });

  it("should contain 6 products", () => {
    expect(products).toHaveLength(6);
  });

  it("should have all required product properties", () => {
    products.forEach((product) => {
      expect(product).toHaveProperty("id");
      expect(product).toHaveProperty("name");
      expect(product).toHaveProperty("price");
      expect(product).toHaveProperty("category");
      expect(product).toHaveProperty("image");
    });
  });

  it("should have unique product IDs", () => {
    const ids = products.map((product) => product.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("should have valid product names", () => {
    products.forEach((product) => {
      expect(typeof product.name).toBe("string");
      expect(product.name.length).toBeGreaterThan(0);
    });
  });

  it("should have valid product prices", () => {
    products.forEach((product) => {
      expect(typeof product.price).toBe("number");
      expect(product.price).toBeGreaterThan(0);
    });
  });

  it("should have valid product categories", () => {
    products.forEach((product) => {
      expect(typeof product.category).toBe("string");
      expect(product.category.length).toBeGreaterThan(0);
    });
  });

  it("should have valid image URLs", () => {
    products.forEach((product) => {
      expect(product.image).toMatch(/^https?:\/\//);
    });
  });

  it("should contain Running category products", () => {
    const runningProducts = products.filter(
      (product) => product.category === "Running"
    );

    expect(runningProducts.length).toBeGreaterThan(0);
  });

});
