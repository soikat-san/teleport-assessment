import "./styles.css";
import dayjs, { Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";

dayjs.extend(customParseFormat);

type Props = {
  value?: string;
  onChange: (value: string) => void;
  format?: string;
};

const CustomTimePicker = ({ value, onChange, format = "HH:mm" }: Props) => {
  return (
    <TimePicker
      className="custom-time-picker"
      format={format}
      value={value ? dayjs(value, format) : null}
      onChange={(newValue: Dayjs | null) => {
        if (newValue) {
          onChange(newValue ? newValue.format(format) : "");
        }
      }}
    />
  );
};

export default CustomTimePicker;
