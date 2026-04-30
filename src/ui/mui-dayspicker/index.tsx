import { lazy } from "react";
const Checkbox = lazy(() => import("@mui/material/Checkbox"));

const DAYS = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 7 },
];

type Props = {
  value: number[];
  onChange: (val: number[]) => void;
};

const DaysFilter = ({ value, onChange }: Props) => {
  const toggle = (day: number) => {
    if (value.includes(day)) {
      onChange(value.filter((d) => d !== day));
    } else {
      onChange([...value, day]);
    }
  };

  return (
    <div className="gap-2 border-b border-neutral-500 pb-4">
      <p className="text-sm font-bold text-gray-700 pb-1">Days of Operation</p>

      <div className="flex flex-wrap gap-2">
        {DAYS.map((d) => (
          <label key={d.value} className="flex items-center gap-1 text-xs">
            <Checkbox
              size="small"
              checked={value.includes(d.value)}
              onChange={() => toggle(d.value)}
            />
            {d.label}
          </label>
        ))}
      </div>
    </div>
  );
};

export default DaysFilter;
