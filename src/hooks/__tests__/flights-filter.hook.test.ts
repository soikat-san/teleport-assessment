import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import type { Flight } from "../../types/flight";
import type { Filters } from "../../types/filters";
import { useVisibleFlights } from "../flights-filter.hook";

vi.mock("../../util/apply-filters", () => ({
  applyFiltersAndSearch: vi.fn(),
}));

import { applyFiltersAndSearch } from "../../util/apply-filters";

const flights: Flight[] = [
  {
    id: "1",
    flightNumber: "AI101",
    origin: "DEL",
    destination: "BOM",
    status: "Active",
    aoc: "AI",
    bodyType: "narrow_body",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    std: "10:00",
    sta: "12:00",
    daysOfOperation: [1],
  },
];

const filters: Filters = {
  dateRange: { from: null, to: null },
  daysOfOperation: [],
  status: null,
  aoc: null,
  bodyType: null,
};

describe("useVisibleFlights", () => {
  it("calls applyFiltersAndSearch with correct params", () => {
    (applyFiltersAndSearch as ReturnType<typeof vi.fn>).mockReturnValue([]);

    renderHook(() => useVisibleFlights({ flights, filters, search: "AI" }));

    expect(applyFiltersAndSearch).toHaveBeenCalledWith(flights, filters, "AI");
  });

  it("returns filtered result", () => {
    const mockResult = [{ ...flights[0], id: "2" }];

    (applyFiltersAndSearch as ReturnType<typeof vi.fn>).mockReturnValue(
      mockResult,
    );

    const { result } = renderHook(() =>
      useVisibleFlights({ flights, filters, search: "" }),
    );

    expect(result.current).toEqual(mockResult);
  });

  it("recomputes when search changes", () => {
    const mock = applyFiltersAndSearch as unknown as ReturnType<typeof vi.fn>;
    mock.mockReturnValue([]);

    const { rerender } = renderHook(
      ({ search }) => useVisibleFlights({ flights, filters, search }),
      {
        initialProps: { search: "" },
      },
    );

    const initialCalls = mock.mock.calls.length;

    rerender({ search: "DEL" });

    expect(mock.mock.calls.length).toBeGreaterThan(initialCalls);
  });

  it("does NOT recompute when deps unchanged", () => {
    const mock = applyFiltersAndSearch as unknown as ReturnType<typeof vi.fn>;
    mock.mockReturnValue([]);

    const { rerender } = renderHook(
      ({ search }) => useVisibleFlights({ flights, filters, search }),
      {
        initialProps: { search: "" },
      },
    );

    const initialCalls = mock.mock.calls.length;

    rerender({ search: "" });

    expect(mock.mock.calls.length).toBe(initialCalls);
  });
});
