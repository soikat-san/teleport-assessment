import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import VirtualizedTable from "../index";
import type { Flight } from "../../../types";
import type { Filters } from "../../../types/filters";

// ✅ mock hook
vi.mock("../../../hooks/flights-filter.hook", () => ({
  useVisibleFlights: vi.fn(),
}));

// ✅ mock react-window List
vi.mock("react-window", () => ({
  List: ({ rowCount }: { rowCount: number }) => (
    <div data-testid="list">rows: {rowCount}</div>
  ),
}));

// ✅ mock lazy components
vi.mock("../header", () => ({
  default: () => <div data-testid="header">Header</div>,
}));

vi.mock("../row", () => ({
  default: () => <div data-testid="row">Row</div>,
}));

vi.mock("../nodata", () => ({
  default: () => <div data-testid="nodata">No Data</div>,
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

const mockFlights: Flight[] = [
  {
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
  },
];

const baseProps = {
  flights: mockFlights,
  filters: {} as Filters,
  search: "",
  selectedIds: new Set<string>(),
  deletingIds: new Set<string>(),
  toggleSelect: vi.fn(),
  deleteFlight: vi.fn(),
  deleteSelected: vi.fn(),
  toggleStatus: vi.fn(),
  editing: { id: null, values: {} },
  savingIds: new Set<string>(),
  errorId: null,
  startEdit: vi.fn(),
  updateEditingField: vi.fn(),
  saveEdit: vi.fn(),
  cancelEdit: vi.fn(),
};

import { useVisibleFlights } from "../../../hooks/flights-filter.hook";

describe("VirtualizedTable", () => {
  it("renders header", async () => {
    (useVisibleFlights as unknown as ReturnType<typeof vi.fn>).mockReturnValue(
      mockFlights,
    );

    renderWithSuspense(<VirtualizedTable {...baseProps} />);

    expect(await screen.findByTestId("header")).toBeInTheDocument();
  });

  it("renders list when flights exist", async () => {
    (useVisibleFlights as unknown as ReturnType<typeof vi.fn>).mockReturnValue(
      mockFlights,
    );

    renderWithSuspense(<VirtualizedTable {...baseProps} />);

    expect(await screen.findByTestId("list")).toBeInTheDocument();
    expect(screen.getByText("rows: 1")).toBeInTheDocument();
  });

  it("renders NoData when no flights", async () => {
    (useVisibleFlights as unknown as ReturnType<typeof vi.fn>).mockReturnValue(
      [],
    );

    renderWithSuspense(<VirtualizedTable {...baseProps} />);

    expect(await screen.findByTestId("nodata")).toBeInTheDocument();
  });

  it("passes correct flights to hook", () => {
    const mock = useVisibleFlights as unknown as ReturnType<typeof vi.fn>;
    mock.mockReturnValue(mockFlights);

    renderWithSuspense(<VirtualizedTable {...baseProps} />);

    expect(mock).toHaveBeenCalledWith({
      flights: mockFlights,
      filters: {},
      search: "",
    });
  });
});
