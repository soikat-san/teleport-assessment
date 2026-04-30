import type { Flight } from "../types/flight";
import type { Column } from "../types/columns";

import SelectCell from "../components/table/cells/select-cell";
import EditCell from "../components/table/cells/edit-cell";
import StatusCell from "../components/table/cells/status-cell";
import DeleteCell from "../components/table/cells/delete-cell";
import TimeCell from "../components/table/cells/time-cell";
import DateCell from "../components/table/cells/date-cell";

type Params = {
  flight: Flight;
  savingIds: Set<string>;
  selectedIds: Set<string>;
  deletingIds: Set<string>;
  toggleSelect: (id: string) => void;
  toggleStatus: (id: string) => void;
  deleteFlight: (id: string) => void;
  editing: {
    id: string | null;
    values: Partial<Flight>;
  };
  errorId: string | null;
  saveEdit: () => void;
  cancelEdit: () => void;
  startEdit: (flight: Flight) => void;
  updateEditingField: <K extends keyof Flight>(
    key: K,
    value: Flight[K],
  ) => void;
};

export const getFlightRowCells = ({
  flight,
  editing,
  savingIds,
  selectedIds,
  deletingIds,
  toggleSelect,
  toggleStatus,
  deleteFlight,
  startEdit,
  updateEditingField,
  saveEdit,
  cancelEdit,
  errorId,
}: Params) => {
  const isSelected = selectedIds.has(flight.id);
  const isDeleting = deletingIds.has(flight.id);
  const isEditing = editing.id === flight.id;
  const isSaving = savingIds.has(flight.id);
  const hasError = errorId === flight.id;

  const renderCell = (col: Column<Flight>) => {
    if (col.type === "select") {
      return (
        <SelectCell
          checked={isSelected}
          disabled={isDeleting || isSaving}
          onChange={() => toggleSelect(flight.id)}
        />
      );
    }

    if (col.type === "edit") {
      return (
        <EditCell
          flight={flight}
          isEditing={isEditing}
          isSaving={isSaving}
          onStartEdit={() => startEdit(flight)}
          onSave={saveEdit}
          onCancel={cancelEdit}
          hasError={hasError}
        />
      );
    }

    if (col.key === "status") {
      return (
        <StatusCell
          flight={flight}
          isEditing={isEditing}
          value={editing.values.status as string}
          onChange={(val) =>
            updateEditingField("status", val as Flight["status"])
          }
          onToggle={() => toggleStatus(flight.id)}
        />
      );
    }

    if (col.type === "delete") {
      return (
        <DeleteCell
          isDeleting={isDeleting}
          isSaving={isSaving}
          onDelete={() => deleteFlight(flight.id)}
        />
      );
    }

    if (col.key === "std" || col.key === "sta") {
      return (
        <TimeCell
          value={
            isEditing
              ? (editing.values[col.key] as string)
              : (flight[col.key] as string)
          }
          isEditing={isEditing}
          onChange={(val) => updateEditingField(col.key as "std" | "sta", val)}
        />
      );
    }

    if (col.key === "startDate" || col.key === "endDate") {
      return (
        <DateCell
          value={
            isEditing
              ? (editing.values[col.key] as string)
              : (flight[col.key] as string)
          }
          isEditing={isEditing}
          onChange={(val) =>
            updateEditingField(col.key as "startDate" | "endDate", val)
          }
        />
      );
    }

    if (col.key === "daysOfOperation") {
      return flight.daysOfOperation.join(", ");
    }

    if (col.key === "bodyType") {
      return flight.bodyType
        .split("_")
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(" ");
    }

    return String(flight[col.key as keyof Flight]);
  };

  return { renderCell, isEditing };
};
