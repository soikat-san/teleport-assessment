import { lazy } from "react";
import type { Filters } from "../../types/filters";

const SearchBar = lazy(() => import("../../ui/mui-search"));
const CustomSelect = lazy(() => import("../../ui/mui-select"));
const DaysFilter = lazy(() => import("../../ui/mui-dayspicker"));
const DateRangeFilter = lazy(() => import("../../ui/mui-daterangepicker"));

type Props = {
  search: string;
  setSearch: (v: string) => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
};

function FlightFilters({ search, setSearch, filters, setFilters }: Props) {
  const clearAll = () => {
    setFilters({
      dateRange: { from: null, to: null },
      daysOfOperation: [],
      status: null,
      aoc: null,
      bodyType: null,
    });
  };

  return (
    <aside className="p-4 mt-2 bg-zinc-100 rounded-lg space-y-4">
      <h2 className="font-semibold underline">Flight Filters</h2>

      <SearchBar value={search} onChange={setSearch} />

      <DateRangeFilter
        value={filters.dateRange ?? { from: null, to: null }}
        onChange={(v) => setFilters({ ...filters, dateRange: v })}
      />

      <DaysFilter
        value={filters.daysOfOperation ?? []}
        onChange={(v) => setFilters({ ...filters, daysOfOperation: v })}
      />

      <CustomSelect
        value={filters.status || ""}
        placeholder={"Select Status"}
        onChange={(v) => setFilters({ ...filters, status: v })}
        options={[
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
        ]}
      />

      <CustomSelect
        value={filters.bodyType || ""}
        placeholder={"Select Body Type"}
        onChange={(v) => setFilters({ ...filters, bodyType: v })}
        options={[
          { label: "Narrow Body", value: "narrow_body" },
          { label: "Wide Body", value: "wide_body" },
        ]}
      />

      <button
        onClick={clearAll}
        className="bg-slate-300 w-full rounded-md p-2 cursor-pointer hover:bg-slate-400 transition-colors"
      >
        Clear All
      </button>
    </aside>
  );
}

export default FlightFilters;
