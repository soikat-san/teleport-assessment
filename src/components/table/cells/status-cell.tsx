import { lazy } from "react";
import type { Flight } from "../../../types/flight";
const CustomSelect = lazy(() => import("../../../ui/mui-select"));

type Props = {
  flight: Flight;
  isEditing: boolean;
  value?: string;
  onChange: (value: string) => void;
  onToggle: () => void;
};

const StatusCell = ({
  flight,
  isEditing,
  value,
  onChange,
  onToggle,
}: Props) => {
  if (isEditing) {
    return (
      <CustomSelect
        value={value}
        onChange={onChange}
        options={[
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
        ]}
      />
    );
  }

  return (
    <button
      onClick={onToggle}
      className={`px-2 py-1 w-14 text-xs rounded flex justify-center ${
        flight.status === "Active"
          ? "bg-sky-500 text-white"
          : "bg-gray-400 text-white"
      }`}
    >
      {flight.status}
    </button>
  );
};

export default StatusCell;
