import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import dayjs from "dayjs";
import CustomDatePicker from "../index";

vi.mock("@mui/x-date-pickers/DatePicker", () => {
  return {
    DatePicker: ({
      value,
      onChange,
    }: {
      value: unknown;
      onChange: (val: unknown) => void;
    }) => (
      <div>
        <button
          data-testid="change-date"
          onClick={() => onChange(dayjs("2026-02-10"))}
        >
          change
        </button>

        <button data-testid="clear-date" onClick={() => onChange(null)}>
          clear
        </button>

        <span data-testid="value">{value ? "HAS_VALUE" : "NO_VALUE"}</span>
      </div>
    ),
  };
});

describe("CustomDatePicker", () => {
  it("renders with no value", () => {
    const { getByTestId } = render(
      <CustomDatePicker value="" onChange={() => {}} />,
    );

    expect(getByTestId("value").textContent).toBe("NO_VALUE");
  });

  it("renders with provided value", () => {
    const { getByTestId } = render(
      <CustomDatePicker value="01/01/2026" onChange={() => {}} />,
    );

    expect(getByTestId("value").textContent).toBe("HAS_VALUE");
  });

  it("calls onChange with formatted date", () => {
    const handleChange = vi.fn();

    const { getByTestId } = render(
      <CustomDatePicker value="" onChange={handleChange} />,
    );

    getByTestId("change-date").click();

    expect(handleChange).toHaveBeenCalledWith("10/02/2026");
  });

  it("calls onChange with empty string when cleared", () => {
    const handleChange = vi.fn();

    const { getByTestId } = render(
      <CustomDatePicker value="01/01/2026" onChange={handleChange} />,
    );

    getByTestId("clear-date").click();

    expect(handleChange).toHaveBeenCalledWith("");
  });

  it("respects custom format", () => {
    const handleChange = vi.fn();

    const { getByTestId } = render(
      <CustomDatePicker value="" onChange={handleChange} format="YYYY-MM-DD" />,
    );

    getByTestId("change-date").click();

    expect(handleChange).toHaveBeenCalledWith("2026-02-10");
  });
});
