import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import SelectCell from "../select-cell";

describe("SelectCell", () => {
  it("renders checked checkbox", () => {
    render(<SelectCell checked={true} onChange={vi.fn()} />);

    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
  });

  it("renders unchecked checkbox", () => {
    render(<SelectCell checked={false} onChange={vi.fn()} />);

    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
  });

  it("is disabled when disabled prop is true", () => {
    render(<SelectCell checked={false} disabled onChange={vi.fn()} />);

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeDisabled();
  });

  it("is enabled when disabled prop is false", () => {
    render(<SelectCell checked={false} disabled={false} onChange={vi.fn()} />);

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeDisabled();
  });

  it("calls onChange when clicked", () => {
    const onChange = vi.fn();

    render(<SelectCell checked={false} onChange={onChange} />);

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("does NOT trigger change when disabled (userEvent)", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<SelectCell checked={false} disabled onChange={onChange} />);

    const checkbox = screen.getByRole("checkbox");

    await user.click(checkbox);

    expect(onChange).not.toHaveBeenCalled(); // ✅ works
  });
});
