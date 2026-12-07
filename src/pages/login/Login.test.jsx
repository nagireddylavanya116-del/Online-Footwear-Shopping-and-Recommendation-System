import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Login from "./Login";

describe("Login Component Testing", () => {
  it("should render Login component", () => {
    const { container } = render(<Login />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display Login heading", () => {
    render(<Login />);
    expect(
      screen.getByRole("heading", { name: "Login" })
    ).toBeInTheDocument();
  });

  it("should display email input", () => {
    render(<Login />);
    expect(
      screen.getByPlaceholderText("Email")
    ).toBeInTheDocument();
  });

  it("should display password input", () => {
    render(<Login />);
    expect(
      screen.getByPlaceholderText("Password")
    ).toBeInTheDocument();
  });

  it("should have email input type", () => {
    render(<Login />);
    expect(
      screen.getByPlaceholderText("Email")
    ).toHaveAttribute("type", "email");
  });

  it("should have password input type", () => {
    render(<Login />);
    expect(
      screen.getByPlaceholderText("Password")
    ).toHaveAttribute("type", "password");
  });

  it("should display Login button", () => {
    render(<Login />);
    expect(
      screen.getByRole("button", { name: "Login" })
    ).toBeInTheDocument();
  });

  it("should have form-control class on email input", () => {
    render(<Login />);
    expect(
      screen.getByPlaceholderText("Email")
    ).toHaveClass("form-control");
  });

  it("should have form-control class on password input", () => {
    render(<Login />);
    expect(
      screen.getByPlaceholderText("Password")
    ).toHaveClass("form-control");
  });

  it("should have dark button styling", () => {
    render(<Login />);
    expect(
      screen.getByRole("button", { name: "Login" })
    ).toHaveClass("btn-dark");
  });

  it("should have full width Login button", () => {
    render(<Login />);
    expect(
      screen.getByRole("button", { name: "Login" })
    ).toHaveClass("w-100");
  });

  it("should have container class", () => {
    const { container } = render(<Login />);
    expect(container.firstChild).toHaveClass("container");
  });
});