import { lazy } from "react";
const CustomDatePicker = lazy(() => import("../mui-datepicker"));

type Props = {
  value: { from: string | null; to: string | null };
  onChange: (val: Props["value"]) => void;
};

const DateRangeFilter = ({ value, onChange }: Props) => {
  return (
    <div className="flex flex-col gap-6 mt-4 border-b border-neutral-500 pb-4">
      <div className="flex flex-col">
        <p className="text-sm font-bold text-gray-700 pb-1">Start Date</p>
        <CustomDatePicker
          value={value.from || ""}
          onChange={(v) => onChange({ ...value, from: v })}
        />
      </div>

      <div className="flex flex-col">
        <p className="text-sm font-bold text-gray-700 pb-1">End Date</p>
        <CustomDatePicker
          value={value.to || ""}
          minDate={value.from || undefined}
          onChange={(v) => onChange({ ...value, to: v })}
        />
      </div>
    </div>
  );
};

export default DateRangeFilter;
