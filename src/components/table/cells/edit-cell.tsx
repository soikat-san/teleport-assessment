import { lazy } from "react";
import type { Flight } from "../../../types/flight";

const CancelIcon = lazy(() => import("@mui/icons-material/Cancel"));
const SaveAsIcon = lazy(() => import("@mui/icons-material/SaveAs"));
const WarningIcon = lazy(() => import("@mui/icons-material/Warning"));
const ModeEditIcon = lazy(() => import("@mui/icons-material/ModeEdit"));
const CircularProgress = lazy(() => import("@mui/material/CircularProgress"));

type Props = {
  flight: Flight;
  isEditing: boolean;
  isSaving: boolean;
  onStartEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  hasError?: boolean;
};

const EditCell = ({
  isEditing,
  isSaving,
  onStartEdit,
  onSave,
  onCancel,
  hasError,
}: Props) => {
  if (isSaving) {
    return <CircularProgress size={14} />;
  }

  if (isEditing) {
    return (
      <div className="flex gap-1">
        <button
          onClick={onSave}
          className={`px-2 py-1 text-xs ${hasError ? "bg-stone-500" : "bg-green-500"}  text-white rounded cursor-pointer flex items-center ${hasError ? "hover:bg-stone-600" : "hover:bg-green-600"}`}
        >
          {hasError ? (
            <WarningIcon className="text-red-700 mr-2" />
          ) : (
            <SaveAsIcon className="mr-1" sx={{ fontSize: 16 }} />
          )}
          Save
        </button>
        <button
          onClick={onCancel}
          className="px-2 py-1 text-xs bg-gray-400 text-white rounded cursor-pointer flex items-center hover:bg-gray-500"
        >
          <CancelIcon className="mr-1" sx={{ fontSize: 16 }} />
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onStartEdit}
      className="px-2 py-1 rounded bg-yellow-600 text-amber-100 cursor-pointer text-xs flex items-center"
    >
      <ModeEditIcon className="mr-1" sx={{ fontSize: 16 }} />
      Edit
    </button>
  );
};

export default EditCell;
