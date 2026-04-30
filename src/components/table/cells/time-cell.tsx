import { lazy } from "react";
const CustomTimePicker = lazy(() => import("../../../ui/mui-timepicker"));

type Props = {
  value?: string;
  isEditing: boolean;
  onChange: (value: string) => void;
};

const TimeCell = ({ value, isEditing, onChange }: Props) => {
  if (isEditing) {
    return <CustomTimePicker value={value} onChange={onChange} />;
  }

  return <span>{value}</span>;
};

export default TimeCell;
