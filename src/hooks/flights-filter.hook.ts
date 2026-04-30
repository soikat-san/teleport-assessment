import { useMemo } from "react";
import type { Flight } from "../types/flight";
import type { Filters } from "../types/filters";
import { applyFiltersAndSearch } from "../util/apply-filters";

type Params = {
  flights: Flight[];
  filters: Filters;
  search: string;
};

export const useVisibleFlights = ({ flights, filters, search }: Params) => {
  return useMemo(() => {
    return applyFiltersAndSearch(flights, filters, search);
  }, [flights, filters, search]);
};
