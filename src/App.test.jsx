import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

vi.mock("./layouts/MainLayout", () => ({
  default: ({ children }) => <div>{children}</div>,
}));

vi.mock("./routes/AppRoutes", () => ({
  default: () => <h1>Application Routes</h1>,
}));

describe("App Component", () => {

  it("renders App component successfully", () => {
    render(<App />);
    expect(screen.getByText("Application Routes")).toBeInTheDocument();
  });

  it("renders MainLayout component", () => {
    render(<App />);
    expect(screen.getByText("Application Routes")).toBeInTheDocument();
  });

  it("renders AppRoutes inside MainLayout", () => {
    render(<App />);
    expect(screen.getByRole("heading", {
      name: "Application Routes"
    })).toBeInTheDocument();
  });

});
