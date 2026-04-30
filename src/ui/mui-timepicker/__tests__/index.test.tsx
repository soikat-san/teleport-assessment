import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import dayjs from "dayjs";
import CustomTimePicker from "../index";

/**
 * ✅ Mock MUI TimePicker
 */
vi.mock("@mui/x-date-pickers/TimePicker", () => {
  return {
    TimePicker: ({
      value,
      onChange,
    }: {
      value: unknown;
      onChange: (val: unknown) => void;
    }) => (
      <div>
        <button
          data-testid="change-time"
          onClick={() => onChange(dayjs("2026-01-01T14:30"))}
        >
          change
        </button>

        <button data-testid="clear-time" onClick={() => onChange(null)}>
          clear
        </button>

        <span data-testid="value">{value ? "HAS_VALUE" : "NO_VALUE"}</span>
      </div>
    ),
  };
});

describe("CustomTimePicker", () => {
  it("renders with no value", () => {
    render(<CustomTimePicker value="" onChange={() => {}} />);

    expect(screen.getByTestId("value").textContent).toBe("NO_VALUE");
  });

  it("renders with value", () => {
    render(<CustomTimePicker value="10:30" onChange={() => {}} />);

    expect(screen.getByTestId("value").textContent).toBe("HAS_VALUE");
  });

  it("calls onChange with formatted time", () => {
    const handleChange = vi.fn();

    render(<CustomTimePicker value="" onChange={handleChange} />);

    fireEvent.click(screen.getByTestId("change-time"));

    expect(handleChange).toHaveBeenCalledWith("14:30");
  });

  it("does NOT call onChange when cleared", () => {
    const handleChange = vi.fn();

    render(<CustomTimePicker value="10:30" onChange={handleChange} />);

    fireEvent.click(screen.getByTestId("clear-time"));

    expect(handleChange).not.toHaveBeenCalled();
  });

  it("respects custom format", () => {
    const handleChange = vi.fn();

    render(
      <CustomTimePicker value="" onChange={handleChange} format="hh:mm A" />,
    );

    fireEvent.click(screen.getByTestId("change-time"));

    expect(handleChange).toHaveBeenCalledWith("02:30 PM");
  });
});
