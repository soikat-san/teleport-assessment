import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import TimeCell from "../time-cell";

vi.mock("../../../../ui/mui-timepicker", () => ({
  default: ({
    value,
    onChange,
  }: {
    value?: string;
    onChange: (v: string) => void;
  }) => (
    <div data-testid="timepicker">
      <span data-testid="time-value">{value || "EMPTY"}</span>
      <button data-testid="time-change" onClick={() => onChange("12:30")}>
        change
      </button>
    </div>
  ),
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("TimeCell", () => {
  it("renders value when not editing", () => {
    renderWithSuspense(
      <TimeCell value="10:00" isEditing={false} onChange={vi.fn()} />,
    );

    expect(screen.getByText("10:00")).toBeInTheDocument();
  });

  it("renders empty when value is undefined", () => {
    renderWithSuspense(
      <TimeCell value={undefined} isEditing={false} onChange={vi.fn()} />,
    );

    expect(screen.getByText("", { selector: "span" })).toBeInTheDocument();
  });

  it("renders timepicker when editing", async () => {
    renderWithSuspense(
      <TimeCell value="10:00" isEditing={true} onChange={vi.fn()} />,
    );

    expect(await screen.findByTestId("timepicker")).toBeInTheDocument();
  });

  it("passes value to timepicker", async () => {
    renderWithSuspense(
      <TimeCell value="10:00" isEditing={true} onChange={vi.fn()} />,
    );

    expect(await screen.findByText("10:00")).toBeInTheDocument();
  });

  it("calls onChange when timepicker changes", async () => {
    const onChange = vi.fn();

    renderWithSuspense(
      <TimeCell value="10:00" isEditing={true} onChange={onChange} />,
    );

    fireEvent.click(await screen.findByTestId("time-change"));

    expect(onChange).toHaveBeenCalledWith("12:30");
  });
});
