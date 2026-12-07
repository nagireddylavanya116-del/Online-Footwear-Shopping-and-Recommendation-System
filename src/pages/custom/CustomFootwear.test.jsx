import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CustomFootwear from "./CustomFootwear";

describe("CustomFootwear Component Testing", () => {
  it("should render CustomFootwear component", () => {
    const { container } = render(<CustomFootwear />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("should display main heading", () => {
    render(<CustomFootwear />);
    expect(
      screen.getByRole("heading", { name: "Create Your Own Shoes" })
    ).toBeInTheDocument();
  });

  it("should display intro heading", () => {
    render(<CustomFootwear />);
    expect(
      screen.getByRole("heading", { name: "Make It Uniquely Yours" })
    ).toBeInTheDocument();
  });

  it("should display customization form heading", () => {
    render(<CustomFootwear />);
    expect(
      screen.getByRole("heading", { name: "Customize Your Footwear" })
    ).toBeInTheDocument();
  });

  it("should display name input", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
  });

  it("should display email input", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
  });

  it("should display footwear type dropdown", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Footwear Type/i)).toBeInTheDocument();
  });

  it("should display shoe size dropdown", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Shoe Size/i)).toBeInTheDocument();
  });

  it("should display preferred color dropdown", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Preferred Color/i)).toBeInTheDocument();
  });

  it("should display preferred material dropdown", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Preferred Material/i)).toBeInTheDocument();
  });

  it("should display budget input", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Budget/i)).toBeInTheDocument();
  });

  it("should display design details textarea", () => {
    render(<CustomFootwear />);
    expect(screen.getByLabelText(/Design Details/i)).toBeInTheDocument();
  });

  it("should update name input", () => {
    render(<CustomFootwear />);
    const nameInput = screen.getByLabelText(/Full Name/i);

    fireEvent.change(nameInput, {
      target: { value: "Bharath" },
    });

    expect(nameInput).toHaveValue("Bharath");
  });

  it("should update footwear type", () => {
    render(<CustomFootwear />);
    const shoeType = screen.getByLabelText(/Footwear Type/i);

    fireEvent.change(shoeType, {
      target: { value: "Running Shoes" },
    });

    expect(shoeType).toHaveValue("Running Shoes");
  });

  it("should submit form and display success message", () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    render(<CustomFootwear />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Bharath" },
    });

    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "bharath@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/Design Details/i), {
      target: { value: "Black sneakers with a custom logo" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Custom Request/i })
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Thank you, Bharath!"
    );

    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});