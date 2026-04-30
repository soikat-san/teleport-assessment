import "./styles.css";
import React, { lazy } from "react";

const Box = lazy(() => import("@mui/material/Box"));
const Select = lazy(() => import("@mui/material/Select"));
const MenuItem = lazy(() => import("@mui/material/MenuItem"));
const InputLabel = lazy(() => import("@mui/material/InputLabel"));
const FormControl = lazy(() => import("@mui/material/FormControl"));

type Option = {
  label: string;
  value: string;
};

type Props = {
  value?: string;
  onChange: (value: string) => void;
  options: Option[];
  label?: string;
  placeholder?: string;
};

const CustomSelect = ({
  value = "",
  onChange,
  options,
  label,
  placeholder = "Select...",
}: Props) => {
  const labelId = React.useId();

  const handleChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | {
          target: { value: unknown; name: string };
        },
  ) => {
    onChange(event.target.value as string);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <FormControl fullWidth size="small">
        {label && <InputLabel id={labelId}>{label}</InputLabel>}

        <Select
          labelId={labelId}
          value={value}
          label={label}
          onChange={handleChange}
          displayEmpty
          className="custom-select"
          renderValue={(selected) => {
            const val = selected as string;

            if (!val) {
              return (
                <span className="text-gray-400 text-sm">{placeholder}</span>
              );
            }

            const selectedOption = options.find((opt) => opt.value === val);

            return selectedOption?.label || val;
          }}
          MenuProps={{
            slotProps: {
              paper: {
                sx: { zIndex: 9999 },
              },
            },
          }}
        >
          <MenuItem value="">
            <em>{placeholder}</em>
          </MenuItem>

          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default CustomSelect;
