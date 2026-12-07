
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MainLayout from "./MainLayout";

describe("MainLayout Component Testing", () => {
  it("should render MainLayout component", () => {
    const { container } = render(
      <MemoryRouter>
        <MainLayout>
          <h1>Test Content</h1>
        </MainLayout>
      </MemoryRouter>
    );

    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display Navbar", () => {
    render(
      <MemoryRouter>
        <MainLayout>Content</MainLayout>
      </MemoryRouter>
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("should display Footer", () => {
    render(
      <MemoryRouter>
        <MainLayout>Content</MainLayout>
      </MemoryRouter>
    );

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("should display main element", () => {
    render(
      <MemoryRouter>
        <MainLayout>Content</MainLayout>
      </MemoryRouter>
    );

    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("should display children inside main", () => {
    render(
      <MemoryRouter>
        <MainLayout>
          <h1>Test Content</h1>
        </MainLayout>
      </MemoryRouter>
    );

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { name: "Test Content" })
    );
  });

  it("should display Navbar and Footer together", () => {
    render(
      <MemoryRouter>
        <MainLayout>Content</MainLayout>
      </MemoryRouter>
    );

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
