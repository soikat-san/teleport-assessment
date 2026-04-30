import dayjs from "dayjs";
import { lazy } from "react";
const CustomDatePicker = lazy(() => import("../../../ui/mui-datepicker"));

type Props = {
  value?: string;
  isEditing: boolean;
  onChange: (value: string) => void;
};

const DateCell = ({ value, isEditing, onChange }: Props) => {
  if (isEditing) {
    return <CustomDatePicker value={value} onChange={onChange} />;
  }

  return <span>{value ? dayjs(value).format("DD/MM/YYYY") : ""}</span>;
};

export default DateCell;
