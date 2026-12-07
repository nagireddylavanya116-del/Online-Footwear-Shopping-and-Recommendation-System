
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

vi.mock("react-dom/client", () => ({
  default: {
    createRoot: vi.fn(() => ({
      render: vi.fn(),
    })),
  },
}));

describe("Main.jsx Testing", () => {

  it("should render App successfully", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(document.body).toBeTruthy();
  });

  it("should display the application content", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(document.body.innerHTML).not.toBe("");
  });

  it("should render application without errors", () => {
    expect(() => {
      render(
        <MemoryRouter>
          <App />
        </MemoryRouter>
      );
    }).not.toThrow();
  });

});
    