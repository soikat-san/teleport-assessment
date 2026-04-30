import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import StatusCell from "../status-cell";
import type { Flight } from "../../../../types/flight";

vi.mock("../../../../ui/mui-select", () => ({
  default: ({
    value,
    onChange,
  }: {
    value?: string;
    onChange: (v: string) => void;
  }) => (
    <div>
      <span data-testid="select-value">{value || "EMPTY"}</span>
      <button data-testid="select-change" onClick={() => onChange("Inactive")}>
        change
      </button>
    </div>
  ),
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

const baseFlight: Flight = {
  id: "1",
  flightNumber: "AI101",
  origin: "DEL",
  destination: "BLR",
  status: "Active",
  aoc: "AOC1",
  bodyType: "narrow_body",
  startDate: "2026-01-01",
  endDate: "2026-01-10",
  std: "10:00",
  sta: "12:00",
  daysOfOperation: [1, 2],
};

describe("StatusCell", () => {
  it("renders button with Active status when not editing", () => {
    renderWithSuspense(
      <StatusCell
        flight={baseFlight}
        isEditing={false}
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />,
    );

    const btn = screen.getByText("Active");
    expect(btn).toBeInTheDocument();
  });

  it("renders button with Inactive status", () => {
    renderWithSuspense(
      <StatusCell
        flight={{ ...baseFlight, status: "Inactive" }}
        isEditing={false}
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />,
    );

    expect(screen.getByText("Inactive")).toBeInTheDocument();
  });

  it("calls onToggle when button clicked", () => {
    const onToggle = vi.fn();

    renderWithSuspense(
      <StatusCell
        flight={baseFlight}
        isEditing={false}
        onChange={vi.fn()}
        onToggle={onToggle}
      />,
    );

    fireEvent.click(screen.getByText("Active"));

    expect(onToggle).toHaveBeenCalled();
  });

  it("renders CustomSelect when editing", async () => {
    renderWithSuspense(
      <StatusCell
        flight={baseFlight}
        isEditing={true}
        value="Active"
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />,
    );

    expect(await screen.findByTestId("select-value")).toBeInTheDocument();
  });

  it("passes value to CustomSelect", async () => {
    renderWithSuspense(
      <StatusCell
        flight={baseFlight}
        isEditing={true}
        value="Active"
        onChange={vi.fn()}
        onToggle={vi.fn()}
      />,
    );

    expect(await screen.findByText("Active")).toBeInTheDocument();
  });

  it("calls onChange when select changes", async () => {
    const onChange = vi.fn();

    renderWithSuspense(
      <StatusCell
        flight={baseFlight}
        isEditing={true}
        value="Active"
        onChange={onChange}
        onToggle={vi.fn()}
      />,
    );

    fireEvent.click(await screen.findByTestId("select-change"));

    expect(onChange).toHaveBeenCalledWith("Inactive");
  });
});
