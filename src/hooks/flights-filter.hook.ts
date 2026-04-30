import { useMemo } from "react";
import type { Flight, Filters } from "../types";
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
