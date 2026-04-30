import { describe, it, expect } from "vitest";
import { applyFiltersAndSearch } from "../apply-filters";
import type { Flight } from "../../types/flight";
import type { Filters } from "../../types/filters";

const flights: Flight[] = [
  {
    id: "1",
    aoc: "AI",
    flightNumber: "AI101",
    origin: "DEL",
    destination: "BOM",
    std: "10:00",
    sta: "12:00",
    daysOfOperation: [1, 3, 5],
    bodyType: "narrow_body",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    status: "Active",
  },
  {
    id: "2",
    aoc: "EK",
    flightNumber: "EK202",
    origin: "DXB",
    destination: "DEL",
    std: "14:00",
    sta: "18:00",
    daysOfOperation: [2, 4],
    bodyType: "wide_body",
    startDate: "2026-03-01",
    endDate: "2026-06-30",
    status: "Inactive",
  },
];

const emptyFilters: Filters = {
  dateRange: { from: null, to: null },
  daysOfOperation: [],
  status: null,
  aoc: null,
  bodyType: null,
};

describe("applyFiltersAndSearch", () => {
  it("filters by flight number", () => {
    const result = applyFiltersAndSearch(flights, emptyFilters, "AI101");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("filters by origin", () => {
    const result = applyFiltersAndSearch(flights, emptyFilters, "DEL");
    expect(result).toHaveLength(2);
  });

  it("returns empty when no match", () => {
    const result = applyFiltersAndSearch(flights, emptyFilters, "XYZ");
    expect(result).toHaveLength(0);
  });

  it("filters by overlapping date range", () => {
    const filters: Filters = {
      ...emptyFilters,
      dateRange: {
        from: "01/01/2026",
        to: "31/12/2026",
      },
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(2);
  });

  it("filters out non-overlapping date range", () => {
    const filters: Filters = {
      ...emptyFilters,
      dateRange: { from: "01/01/2027", to: "31/01/2027" },
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(0);
  });

  it("filters by days of operation (match)", () => {
    const filters: Filters = {
      ...emptyFilters,
      daysOfOperation: [1],
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("filters by days of operation (no match)", () => {
    const filters: Filters = {
      ...emptyFilters,
      daysOfOperation: [7],
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(0);
  });

  it("filters by status", () => {
    const filters: Filters = {
      ...emptyFilters,
      status: "Inactive",
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("2");
  });

  it("filters by aoc", () => {
    const filters: Filters = {
      ...emptyFilters,
      aoc: "AI",
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("filters by bodyType", () => {
    const filters: Filters = {
      ...emptyFilters,
      bodyType: "wide_body",
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("2");
  });

  it("applies multiple filters together (AND logic)", () => {
    const filters: Filters = {
      ...emptyFilters,
      status: "Active",
      bodyType: "narrow_body",
      daysOfOperation: [3],
    };

    const result = applyFiltersAndSearch(flights, filters, "");

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });
});
