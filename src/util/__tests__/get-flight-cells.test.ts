import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { getFlightRowCells } from "../get-flight-cells";
import type { Flight } from "../../types/flight";
import type { Column } from "../../types/columns";

const baseFlight: Flight = {
  id: "1",
  aoc: "AI",
  flightNumber: "AI101",
  origin: "DEL",
  destination: "BOM",
  std: "10:00",
  sta: "12:00",
  daysOfOperation: [1, 3],
  bodyType: "narrow_body",
  startDate: "2026-01-01",
  endDate: "2026-12-31",
  status: "Active",
};

const makeColumn = <K extends keyof Flight>(
  key: K,
  extra?: Partial<Column<Flight>>,
): Column<Flight> => ({
  key,
  label: "",
  width: 100,
  ...extra,
});

const baseParams = {
  flight: baseFlight,
  savingIds: new Set<string>(),
  selectedIds: new Set<string>(),
  deletingIds: new Set<string>(),
  toggleSelect: vi.fn<(id: string) => void>(),
  toggleStatus: vi.fn<(id: string) => void>(),
  deleteFlight: vi.fn<(id: string) => void>(),
  startEdit: vi.fn<(flight: Flight) => void>(),
  updateEditingField: vi.fn() as unknown as <K extends keyof Flight>(
    key: K,
    value: Flight[K],
  ) => void,
  saveEdit: vi.fn<() => void>(),
  cancelEdit: vi.fn<() => void>(),
  editing: { id: null, values: {} },
  errorId: null,
};

describe("getFlightRowCells", () => {
  it("returns isEditing = false when not editing", () => {
    const { isEditing } = getFlightRowCells(baseParams);
    expect(isEditing).toBe(false);
  });

  it("returns isEditing = true when editing same row", () => {
    const { isEditing } = getFlightRowCells({
      ...baseParams,
      editing: { id: "1", values: {} },
    });

    expect(isEditing).toBe(true);
  });

  it("renders SelectCell", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const element = renderCell(makeColumn("id", { type: "select" }));

    const { container } = render(element);
    expect(container.querySelector("input[type='checkbox']")).toBeTruthy();
  });

  it("calls startEdit when EditCell is interacted with", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const element = renderCell(makeColumn("id", { type: "edit" }));

    render(element);
  });

  it("renders StatusCell and triggers toggle", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const element = renderCell(makeColumn("status"));

    render(element);

    const btn = screen.getByText("Active");
    btn.click();

    expect(baseParams.toggleStatus).toHaveBeenCalledWith("1");
  });

  it("renders DeleteCell and triggers delete", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const element = renderCell(makeColumn("id", { type: "delete" }));

    render(element);

    screen.getByText(/delete/i).click();

    expect(baseParams.deleteFlight).toHaveBeenCalledWith("1");
  });

  it("renders TimeCell (non-edit)", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const element = renderCell(makeColumn("std"));

    render(element);

    expect(screen.getByText("10:00")).toBeInTheDocument();
  });

  it("renders DateCell (non-edit)", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const element = renderCell(makeColumn("startDate"));

    render(element);

    expect(screen.getByText("01/01/2026")).toBeInTheDocument();
  });

  it("formats daysOfOperation", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const result = renderCell(makeColumn("daysOfOperation"));

    expect(result).toBe("1, 3");
  });

  it("formats bodyType", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const result = renderCell(makeColumn("bodyType"));

    expect(result).toBe("Narrow Body");
  });

  it("returns default string value", () => {
    const { renderCell } = getFlightRowCells(baseParams);

    const result = renderCell(makeColumn("origin"));

    expect(result).toBe("DEL");
  });
});
