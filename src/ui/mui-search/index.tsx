import { lazy } from "react";
const TextField = lazy(() => import("@mui/material/TextField"));
const SearchIcon = lazy(() => import("@mui/icons-material/Search"));
const InputAdornment = lazy(() => import("@mui/material/InputAdornment"));

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const SearchBar = ({ value, onChange }: Props) => {
  return (
    <div className="border-b border-neutral-500 pb-4">
      <p className="text-sm font-bold text-gray-700 pb-1">Search List</p>

      <TextField
        size="small"
        placeholder="Enter flight no, origin, destination..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        fullWidth
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
    </div>
  );
};

export default SearchBar;
