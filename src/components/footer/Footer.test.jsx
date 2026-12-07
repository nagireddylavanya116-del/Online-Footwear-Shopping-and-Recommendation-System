
import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer Component Testing", () => {
  it("should render Footer component", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("should display ShoeAura brand name", () => {
    render(<Footer />);

    expect(screen.getByText("ShoeAura")).toBeInTheDocument();
  });

  it("should display brand description", () => {
    render(<Footer />);

    expect(
      screen.getByText("Step into style and comfort with ShoeAura.")
    ).toBeInTheDocument();
  });

  it("should display Quick Links heading", () => {
    render(<Footer />);

    expect(
      screen.getByRole("heading", { name: "Quick Links" })
    ).toBeInTheDocument();
  });

  it("should display Customer Service heading", () => {
    render(<Footer />);

    expect(
      screen.getByRole("heading", { name: "Customer Service" })
    ).toBeInTheDocument();
  });

  it("should display Follow Us heading", () => {
    render(<Footer />);

    expect(
      screen.getByRole("heading", { name: "Follow Us" })
    ).toBeInTheDocument();
  });

  it("should display navigation links", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Products" })).toHaveAttribute("href", "/shop");
    expect(screen.getByRole("link", { name: "Wishlist" })).toHaveAttribute("href", "/wishlist");
    expect(screen.getByRole("link", { name: "Cart" })).toHaveAttribute("href", "/cart");
  });

  it("should display customer service links", () => {
    render(<Footer />);

    expect(screen.getByText("Contact Us")).toBeInTheDocument();
    expect(screen.getByText("Shipping")).toBeInTheDocument();
    expect(screen.getByText("Returns")).toBeInTheDocument();
    expect(screen.getByText("FAQs")).toBeInTheDocument();
  });

  it("should display social media links", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/"
    );

    expect(screen.getByRole("link", { name: "Facebook" })).toHaveAttribute(
      "href",
      "https://www.facebook.com/"
    );

    expect(screen.getByRole("link", { name: "Twitter" })).toHaveAttribute(
      "href",
      "https://x.com/"
    );
  });

  it("should display copyright text", () => {
    render(<Footer />);

    expect(
      screen.getByText("© 2026 ShoeAura. All Rights Reserved.")
    ).toBeInTheDocument();
  });

  it("should have footer CSS classes", () => {
    const { container } = render(<Footer />);

    expect(container.querySelector(".shoe-footer")).toBeInTheDocument();
    expect(container.querySelector(".footer-container")).toBeInTheDocument();
    expect(container.querySelector(".footer-bottom")).toBeInTheDocument();
  });
});
