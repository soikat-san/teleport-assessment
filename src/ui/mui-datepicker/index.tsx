import "./styles.css";
import dayjs, { Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

dayjs.extend(customParseFormat);

type Props = {
  value?: string;
  onChange: (value: string) => void;
  format?: string;
};

const CustomDatePicker = ({
  value,
  onChange,
  format = "DD/MM/YYYY",
}: Props) => {
  return (
    <DatePicker
      className="custom-date-picker"
      format={format}
      value={value ? dayjs(value, format) : null}
      onChange={(newValue: Dayjs | null) => {
        if (newValue) {
          onChange(newValue.format(format));
        } else {
          onChange("");
        }
      }}
    />
  );
};

export default CustomDatePicker;
