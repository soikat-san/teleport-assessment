import { lazy } from "react";
import type { Flight } from "../../../types/flight";
import type { Column } from "../../../types/columns";
import { getAlignClass } from "../../../util/get-cell-alignment";

const CircularProgress = lazy(() => import("@mui/material/CircularProgress"));
const DeleteForeverIcon = lazy(
  () => import("@mui/icons-material/DeleteForever"),
);

type Props = {
  columns: Column<Flight>[];
  selectedIds: Set<string>;
  deleteSelected: () => void;
  deletingIds: Set<string>;
};

const FlightHeader = ({
  columns,
  selectedIds,
  deleteSelected,
  deletingIds,
}: Props) => {
  const isBulkDeleting =
    selectedIds.size > 0 && [...selectedIds].every((id) => deletingIds.has(id));

  const renderSelectHeader = () => {
    return (
      <div className="flex items-center gap-2">
        <span>{selectedIds.size}</span>

        {isBulkDeleting ? (
          <CircularProgress size={14} />
        ) : (
          <DeleteForeverIcon
            sx={{ fontSize: 16 }}
            className={`text-red-700 ${
              selectedIds.size
                ? "cursor-pointer"
                : "opacity-30 cursor-not-allowed"
            }`}
            onClick={selectedIds.size ? deleteSelected : undefined}
          />
        )}
      </div>
    );
  };

  return (
    <div className="sticky top-0 z-10 border border-slate-700 rounded-md">
      <div className="flex items-center text-xs font-semibold tracking-wide">
        {columns.map((col) => (
          <div
            key={String(col.key)}
            className={`flex items-center ${getAlignClass(col.align)} p-2 border-r border-slate-700 last:border-r-0`}
            style={{ width: col.width, minWidth: col.width }}
          >
            {col.type === "select" ? renderSelectHeader() : col.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightHeader;
