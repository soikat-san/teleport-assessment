import { lazy } from "react";
const CircularProgress = lazy(() => import("@mui/material/CircularProgress"));

type Props = {
  isDeleting: boolean;
  isSaving?: boolean;
  onDelete: () => void;
};

const DeleteCell = ({ isDeleting, isSaving, onDelete }: Props) => {
  const disabled = isDeleting || isSaving;

  return (
    <button
      disabled={disabled}
      onClick={onDelete}
      className={`px-2 py-1 w-14 text-xs rounded transition ${
        isDeleting
          ? "bg-slate-200 cursor-not-allowed"
          : "bg-red-500 text-white hover:bg-red-600"
      }`}
    >
      {isDeleting ? <CircularProgress size={10} /> : "Delete"}
    </button>
  );
};

export default DeleteCell;
