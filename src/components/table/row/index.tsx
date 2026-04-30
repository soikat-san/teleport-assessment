import { memo } from "react";
import type { Flight } from "../../../types";
import type { RowComponentProps } from "react-window";
import { flightColumns } from "../../../types/columns";
import { getAlignClass } from "../../../util/get-cell-alignment";
import { getFlightRowCells } from "../../../util/get-flight-cells.hook";

type RowData = {
  flights: Flight[];
  savingIds: Set<string>;
  selectedIds: Set<string>;
  deletingIds: Set<string>;
  toggleStatus: (id: string) => void;
  deleteFlight: (id: string) => void;
  toggleSelect: (id: string) => void;
  editing: {
    id: string | null;
    values: Partial<Flight>;
  };
  saveEdit: () => void;
  cancelEdit: () => void;
  errorId: string | null;
  startEdit: (flight: Flight) => void;
  updateEditingField: (key: keyof Flight, value: Partial<Flight>) => void;
};

const FlightRow = memo(
  ({
    index,
    style,
    flights,
    selectedIds,
    toggleStatus,
    deleteFlight,
    toggleSelect,
    deletingIds,
    editing,
    savingIds,
    errorId,
    startEdit,
    updateEditingField,
    saveEdit,
    cancelEdit,
  }: RowComponentProps<RowData>) => {
    const flight = flights[index];
    if (!flight) return null;

    const { renderCell, isEditing } = getFlightRowCells({
      flight,
      selectedIds,
      savingIds,
      deletingIds,
      editing,
      toggleSelect,
      toggleStatus,
      deleteFlight,
      startEdit,
      updateEditingField,
      saveEdit,
      cancelEdit,
      errorId,
    });

    return (
      <div style={style}>
        <div
          className={`flex items-center mb-2 first:mt-4 border ${isEditing ? "border-yellow-400 border-2" : "border-slate-300"} text-sm rounded-md bg-white ${isEditing ? "hover:bg-yellow-100" : "hover:bg-neutral-300"} transition`}
        >
          {flightColumns.map((col) => (
            <div
              key={String(col.key)}
              className={`p-2 border-r border-slate-200 last:border-r-0 box-border flex items-center ${getAlignClass(col.align)}`}
              style={{ width: col.width, minWidth: col.width }}
            >
              {renderCell(col)}
            </div>
          ))}
        </div>
      </div>
    );
  },
);

FlightRow.displayName = "FlightRow";

export default FlightRow;
