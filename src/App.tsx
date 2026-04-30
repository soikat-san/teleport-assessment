import { lazy, useState } from "react";
import { useFlights } from "./hooks/flights.hook";
import type { Filters } from "./types/filters";
import { flights as initialFlights } from "./data/flights";

const Layout = lazy(() => import("./components/layout"));
const FlightFilters = lazy(() => import("./components/filters"));
const VirtualizedTable = lazy(() => import("./components/table"));

function App() {
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState<Filters>({
    dateRange: { from: null, to: null },
    daysOfOperation: [],
    status: null,
    aoc: null,
    bodyType: null,
  });

  const {
    flights,
    selectedIds,
    deletingIds,
    editing,
    savingIds,
    errorId,
    toggleStatus,
    deleteFlight,
    toggleSelect,
    deleteSelected,
    startEdit,
    updateEditingField,
    saveEdit,
    cancelEdit,
  } = useFlights(initialFlights);

  return (
    <Layout>
      <section className="grid grid-cols-12 gap-4">
        <section className="col-span-12  md:col-span-3">
          <FlightFilters
            search={search}
            setSearch={setSearch}
            filters={filters}
            setFilters={setFilters}
          />
        </section>

        <section className="col-span-12  md:col-span-9">
          <VirtualizedTable
            flights={flights}
            filters={filters}
            search={search}
            selectedIds={selectedIds}
            deletingIds={deletingIds}
            toggleSelect={toggleSelect}
            deleteFlight={deleteFlight}
            deleteSelected={deleteSelected}
            toggleStatus={toggleStatus}
            editing={editing}
            savingIds={savingIds}
            errorId={errorId}
            startEdit={startEdit}
            updateEditingField={updateEditingField}
            saveEdit={saveEdit}
            cancelEdit={cancelEdit}
          />
        </section>
      </section>
    </Layout>
  );
}

export default App;
