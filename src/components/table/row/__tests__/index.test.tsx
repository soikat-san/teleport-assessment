import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import FlightRow from "../index";
import type { Flight } from "../../../../types/flight";
import type { Column } from "../../../../types/columns";

vi.mock("../../../../util/get-flight-cells", () => ({
  getFlightRowCells: vi.fn(),
}));

vi.mock("../../../../util/get-cell-alignment", () => ({
  getAlignClass: () => "text-left",
}));

vi.mock("../../../../types/columns", () => ({
  flightColumns: [
    {
      key: "flightNumber",
      label: "Flight No",
      width: 100,
      align: "left",
    },
    {
      key: "origin",
      label: "Origin",
      width: 100,
      align: "left",
    },
  ] satisfies Column<Flight>[],
}));

import { getFlightRowCells } from "../../../../util/get-flight-cells";

const mockFlight: Flight = {
  id: "1",
  flightNumber: "AI101",
  origin: "DEL",
  destination: "BOM",
  status: "Active",
  startDate: "2026-01-01",
  endDate: "2026-01-10",
  std: "10:00",
  sta: "12:00",
  daysOfOperation: [1, 2],
  aoc: "AI",
  bodyType: "narrow_body",
};

const baseProps = {
  index: 0,
  style: {},
  ariaAttributes: {
    "aria-posinset": 1,
    "aria-setsize": 1,
    role: "listitem" as const,
  },
  flights: [mockFlight],
  selectedIds: new Set<string>(),
  deletingIds: new Set<string>(),
  savingIds: new Set<string>(),
  toggleStatus: vi.fn(),
  deleteFlight: vi.fn(),
  toggleSelect: vi.fn(),
  editing: { id: null, values: {} },
  saveEdit: vi.fn(),
  cancelEdit: vi.fn(),
  errorId: null,
  startEdit: vi.fn(),
  updateEditingField: vi.fn(),
};

describe("FlightRow", () => {
  it("renders row with cells", () => {
    (getFlightRowCells as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      isEditing: false,
      renderCell: (col: Column<Flight>) => (
        <span data-testid={`cell-${String(col.key)}`}>
          {mockFlight[col.key as keyof Flight] as string}
        </span>
      ),
    });

    render(<FlightRow {...baseProps} />);

    expect(screen.getByTestId("cell-flightNumber")).toBeInTheDocument();
    expect(screen.getByTestId("cell-origin")).toBeInTheDocument();
  });

  it("applies editing styles when editing", () => {
    (getFlightRowCells as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      isEditing: true,
      renderCell: () => <span>cell</span>,
    });

    const { container } = render(<FlightRow {...baseProps} />);

    expect(container.querySelector(".border-yellow-400")).toBeInTheDocument();
  });

  it("applies normal styles when not editing", () => {
    (getFlightRowCells as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      isEditing: false,
      renderCell: () => <span>cell</span>,
    });

    const { container } = render(<FlightRow {...baseProps} />);

    expect(container.querySelector(".border-slate-300")).toBeInTheDocument();
  });

  it("calls renderCell for each column", () => {
    const renderCell = vi.fn(() => <span>cell</span>);

    (getFlightRowCells as unknown as ReturnType<typeof vi.fn>).mockReturnValue({
      isEditing: false,
      renderCell,
    });

    render(<FlightRow {...baseProps} />);

    expect(renderCell).toHaveBeenCalledTimes(2);
  });

  it("returns null if flight not found", () => {
    const { container } = render(<FlightRow {...baseProps} flights={[]} />);

    expect(container.firstChild).toBeNull();
  });
});
