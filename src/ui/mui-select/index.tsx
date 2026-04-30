import "./styles.css";
import React, { lazy } from "react";
import type { SelectChangeEvent } from "@mui/material/Select";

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

  const handleChange = (event: SelectChangeEvent) => {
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
            if (!selected) {
              return (
                <span className="text-gray-400 text-sm">{placeholder}</span>
              );
            }

            const selectedOption = options.find(
              (opt) => opt.value === selected,
            );

            return selectedOption?.label || selected;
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
