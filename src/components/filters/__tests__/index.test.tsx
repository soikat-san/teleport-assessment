import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import FlightFilters from "..";
import type { Filters } from "../../../types/filters";

vi.mock("../../../ui/mui-search", () => ({
  default: ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (v: string) => void;
  }) => (
    <input
      data-testid="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

vi.mock("../../../ui/mui-select", () => ({
  default: ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (v: string) => void;
  }) => (
    <button data-testid="select" onClick={() => onChange("Active")}>
      {value || "EMPTY"}
    </button>
  ),
}));

vi.mock("../../../ui/mui-dayspicker", () => ({
  default: ({ onChange }: { onChange: (v: number[]) => void }) => (
    <button data-testid="days" onClick={() => onChange([1, 2])}>
      days
    </button>
  ),
}));

vi.mock("../../../ui/mui-daterangepicker", () => ({
  default: ({
    onChange,
  }: {
    onChange: (v: { from: string | null; to: string | null }) => void;
  }) => (
    <button
      data-testid="date-range"
      onClick={() => onChange({ from: "01/01/2026", to: "31/01/2026" })}
    >
      date
    </button>
  ),
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

const defaultFilters: Filters = {
  dateRange: { from: null, to: null },
  daysOfOperation: [],
  status: null,
  aoc: null,
  bodyType: null,
};

describe("FlightFilters", () => {
  it("renders title", async () => {
    renderWithSuspense(
      <FlightFilters
        search=""
        setSearch={() => {}}
        filters={defaultFilters}
        setFilters={() => {}}
      />,
    );

    expect(await screen.findByText("Flight Filters")).toBeInTheDocument();
  });

  it("updates search", async () => {
    const setSearch = vi.fn();

    renderWithSuspense(
      <FlightFilters
        search=""
        setSearch={setSearch}
        filters={defaultFilters}
        setFilters={() => {}}
      />,
    );

    const input = await screen.findByTestId("search");

    fireEvent.change(input, { target: { value: "AI101" } });

    expect(setSearch).toHaveBeenCalledWith("AI101");
  });

  it("updates date range filter", async () => {
    const setFilters = vi.fn();

    renderWithSuspense(
      <FlightFilters
        search=""
        setSearch={() => {}}
        filters={defaultFilters}
        setFilters={setFilters}
      />,
    );

    fireEvent.click(await screen.findByTestId("date-range"));

    expect(setFilters).toHaveBeenCalledWith({
      ...defaultFilters,
      dateRange: {
        from: "01/01/2026",
        to: "31/01/2026",
      },
    });
  });

  it("updates days filter", async () => {
    const setFilters = vi.fn();

    renderWithSuspense(
      <FlightFilters
        search=""
        setSearch={() => {}}
        filters={defaultFilters}
        setFilters={setFilters}
      />,
    );

    fireEvent.click(await screen.findByTestId("days"));

    expect(setFilters).toHaveBeenCalledWith({
      ...defaultFilters,
      daysOfOperation: [1, 2],
    });
  });

  it("updates select filters", async () => {
    const setFilters = vi.fn();

    renderWithSuspense(
      <FlightFilters
        search=""
        setSearch={() => {}}
        filters={defaultFilters}
        setFilters={setFilters}
      />,
    );

    const selects = await screen.findAllByTestId("select");

    fireEvent.click(selects[0]);
    fireEvent.click(selects[1]);

    expect(setFilters).toHaveBeenCalled();
  });

  it("clears all filters", async () => {
    const setFilters = vi.fn();

    renderWithSuspense(
      <FlightFilters
        search=""
        setSearch={() => {}}
        filters={{
          dateRange: { from: "01/01/2026", to: "02/01/2026" },
          daysOfOperation: [1],
          status: "Active",
          aoc: "AI",
          bodyType: "narrow_body",
        }}
        setFilters={setFilters}
      />,
    );

    fireEvent.click(await screen.findByText("Clear All"));

    expect(setFilters).toHaveBeenCalledWith({
      dateRange: { from: null, to: null },
      daysOfOperation: [],
      status: null,
      aoc: null,
      bodyType: null,
    });
  });
});
