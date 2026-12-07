
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";

describe("Navbar Component", () => {
  it("should render Navbar component", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("should display ShoeAura brand", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText("ShoeAura")).toBeInTheDocument();
  });

  it("should display Home link", () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("should display Products link", () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>);
    expect(screen.getByText("Products")).toBeInTheDocument();
  });

  it("should display Wishlist link", () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>);
    expect(screen.getByText("Wishlist")).toBeInTheDocument();
  });

  it("should display Cart link", () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>);
    expect(screen.getByText("Cart")).toBeInTheDocument();
  });
});
