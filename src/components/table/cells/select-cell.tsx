type Props = {
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
};

const SelectCell = ({ checked, disabled, onChange }: Props) => {
  return (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={onChange}
      className="cursor-pointer disabled:cursor-not-allowed"
    />
  );
};

export default SelectCell;
