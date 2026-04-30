import { lazy, useState } from "react";
import type { Filters } from "../../types/filters";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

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
  const [open, setOpen] = useState(false);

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
    <aside className="mt-2 bg-zinc-100 rounded-lg">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between p-4 md:cursor-default"
      >
        <h2 className="font-semibold underline">Flight Filters</h2>

        <span className="md:hidden text-lg">
          {open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </span>
      </button>

      <div
        className={`px-4 pb-4 space-y-4 ${open ? "block" : "hidden"} md:block`}
      >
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
          placeholder="Select Status"
          onChange={(v) => setFilters({ ...filters, status: v })}
          options={[
            { label: "Active", value: "Active" },
            { label: "Inactive", value: "Inactive" },
          ]}
        />

        <CustomSelect
          value={filters.bodyType || ""}
          placeholder="Select Body Type"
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
      </div>
    </aside>
  );
}

export default FlightFilters;
