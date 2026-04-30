import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Suspense } from "react";
import DateRangeFilter from "../index";

/**
 * ✅ IMPORTANT: correct relative path
 */
vi.mock("../../mui-datepicker", () => {
  return {
    default: ({
      value,
      onChange,
    }: {
      value?: string;
      onChange: (val: string) => void;
    }) => (
      <div>
        <span data-testid="value">{value || "EMPTY"}</span>
        <button data-testid="change" onClick={() => onChange("10/02/2026")}>
          change
        </button>
      </div>
    ),
  };
});

const renderWithSuspense = (ui: React.ReactNode) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("DateRangeFilter", () => {
  const baseValue = {
    from: "01/01/2026",
    to: "31/12/2026",
  };

  it("renders both date pickers with correct values", async () => {
    renderWithSuspense(
      <DateRangeFilter value={baseValue} onChange={() => {}} />,
    );

    const values = await screen.findAllByTestId("value");

    expect(values[0].textContent).toBe("01/01/2026");
    expect(values[1].textContent).toBe("31/12/2026");
  });

  it("updates start date correctly", async () => {
    const handleChange = vi.fn();

    renderWithSuspense(
      <DateRangeFilter value={baseValue} onChange={handleChange} />,
    );

    const buttons = await screen.findAllByTestId("change");

    fireEvent.click(buttons[0]);

    expect(handleChange).toHaveBeenCalledWith({
      from: "10/02/2026",
      to: "31/12/2026",
    });
  });

  it("updates end date correctly", async () => {
    const handleChange = vi.fn();

    renderWithSuspense(
      <DateRangeFilter value={baseValue} onChange={handleChange} />,
    );

    const buttons = await screen.findAllByTestId("change");

    fireEvent.click(buttons[1]);

    expect(handleChange).toHaveBeenCalledWith({
      from: "01/01/2026",
      to: "10/02/2026",
    });
  });

  it("handles empty values", async () => {
    renderWithSuspense(
      <DateRangeFilter value={{ from: null, to: null }} onChange={() => {}} />,
    );

    const values = await screen.findAllByTestId("value");

    expect(values[0].textContent).toBe("EMPTY");
    expect(values[1].textContent).toBe("EMPTY");
  });
});
