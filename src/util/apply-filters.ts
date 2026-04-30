import type { Flight } from "../types/flight";
import type { Filters } from "../types/filters";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export const applyFiltersAndSearch = (
  flights: Flight[],
  filters: Filters,
  search: string,
) => {
  let result = flights;

  if (search.trim()) {
    const q = search.toLowerCase();

    result = result.filter((f) => {
      return (
        f.flightNumber.toLowerCase().includes(q) ||
        f.origin.toLowerCase().includes(q) ||
        f.destination.toLowerCase().includes(q)
      );
    });
  }

  if (filters.dateRange?.from && filters.dateRange?.to) {
    const from = dayjs(filters.dateRange.from, "DD/MM/YYYY");
    const to = dayjs(filters.dateRange.to, "DD/MM/YYYY");

    result = result.filter((f) => {
      const start = dayjs(f.startDate);
      const end = dayjs(f.endDate);

      return start.isBefore(to) && end.isAfter(from);
    });
  }

  if (filters.daysOfOperation?.length) {
    result = result.filter((f) =>
      f.daysOfOperation.some((d) => filters.daysOfOperation!.includes(d)),
    );
  }

  if (filters.status) {
    result = result.filter((f) => f.status === filters.status);
  }

  if (filters.aoc) {
    result = result.filter((f) => f.aoc === filters.aoc);
  }

  if (filters.bodyType) {
    result = result.filter((f) => f.bodyType === filters.bodyType);
  }

  return result;
};
