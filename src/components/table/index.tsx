import { lazy } from "react";
import { List } from "react-window";
import type { Flight } from "../../types/flight";
import type { Filters } from "../../types/filters";
import { flightColumns } from "../../types/columns";
import { useVisibleFlights } from "../../hooks/flights-filter.hook";

import FlightRow from "./row";
const NoData = lazy(() => import("./nodata"));
const FlightHeader = lazy(() => import("./header"));

type Props = {
  flights: Flight[];
  filters: Filters;
  search: string;
  selectedIds: Set<string>;
  deletingIds: Set<string>;
  toggleSelect: (id: string) => void;
  deleteFlight: (id: string) => void;
  deleteSelected: () => void;
  toggleStatus: (id: string) => void;
  editing: {
    id: string | null;
    values: Partial<Flight>;
  };
  savingIds: Set<string>;
  errorId: string | null;
  startEdit: (flight: Flight) => void;
  updateEditingField: <K extends keyof Flight>(
    key: K,
    value: Flight[K],
  ) => void;
  saveEdit: () => void;
  cancelEdit: () => void;
};

function VirtualizedTable({
  flights,
  filters,
  selectedIds,
  deletingIds,
  toggleSelect,
  deleteFlight,
  deleteSelected,
  toggleStatus,
  editing,
  savingIds,
  errorId,
  startEdit,
  updateEditingField,
  saveEdit,
  cancelEdit,
  search,
}: Props) {
  const visibleFlights = useVisibleFlights({
    flights,
    filters,
    search,
  });

  return (
    <div className="p-4 my-2 bg-zinc-100 rounded-lg">
      <div className="overflow-x-auto hide-scrollbar">
        <div className="min-w-max">
          <FlightHeader
            columns={flightColumns}
            selectedIds={selectedIds}
            deleteSelected={deleteSelected}
            deletingIds={deletingIds}
          />

          {visibleFlights.length > 0 ? (
            <div className="h-[calc(100vh-300px)] md:h-[calc(100vh-220px)]">
              <List
                rowComponent={FlightRow}
                rowCount={visibleFlights.length}
                rowHeight={56}
                rowProps={{
                  flights: visibleFlights,
                  selectedIds,
                  deletingIds,
                  toggleStatus,
                  deleteFlight,
                  toggleSelect,
                  editing,
                  savingIds,
                  errorId,
                  startEdit,
                  updateEditingField,
                  saveEdit,
                  cancelEdit,
                }}
              />
            </div>
          ) : (
            <NoData />
          )}
        </div>
      </div>
    </div>
  );
}

export default VirtualizedTable;
