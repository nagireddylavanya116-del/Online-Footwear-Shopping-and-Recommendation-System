
import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import "@testing-library/jest-dom/vitest";

import Register from "./Register";

describe("Register Component", () => {
  test("should render Register component successfully", () => {
    render(<Register />);

    expect(
      screen.getByRole("heading", { name: "Register" })
    ).toBeInTheDocument();
  });

  test("should display Full Name input field", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Full Name")
    ).toBeInTheDocument();
  });

  test("should display Email input field", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Email")
    ).toBeInTheDocument();
  });

  test("should display Password input field", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Password")
    ).toBeInTheDocument();
  });

  test("should display all three input fields", () => {
    render(<Register />);

    const inputs = screen.getAllByRole("textbox");

    expect(inputs).toHaveLength(2);

    expect(
      screen.getByPlaceholderText("Password")
    ).toBeInTheDocument();
  });

  test("should have email input type", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Email")
    ).toHaveAttribute("type", "email");
  });

  test("should have password input type", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Password")
    ).toHaveAttribute("type", "password");
  });

  test("should have text input type for Full Name", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Full Name")
    ).toHaveAttribute("type", "text");
  });

  test("should display Register button", () => {
    render(<Register />);

    expect(
      screen.getByRole("button", { name: "Register" })
    ).toBeInTheDocument();
  });

  test("should apply Bootstrap container classes", () => {
    const { container } = render(<Register />);

    expect(
      container.querySelector(".container")
    ).toHaveClass("py-5");
  });

  test("should apply Bootstrap form-control classes", () => {
    render(<Register />);

    expect(
      screen.getByPlaceholderText("Full Name")
    ).toHaveClass("form-control", "mb-3");

    expect(
      screen.getByPlaceholderText("Email")
    ).toHaveClass("form-control", "mb-3");

    expect(
      screen.getByPlaceholderText("Password")
    ).toHaveClass("form-control", "mb-3");
  });

  test("should apply Bootstrap button classes", () => {
    render(<Register />);

    expect(
      screen.getByRole("button", { name: "Register" })
    ).toHaveClass("btn", "btn-dark", "w-100");
  });
});
