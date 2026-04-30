import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Suspense } from "react";
import CustomSelect from "../index";

/**
 * ✅ Mock all MUI lazy imports
 */

vi.mock("@mui/material/Box", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@mui/material/FormControl", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@mui/material/InputLabel", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <label>{children}</label>
  ),
}));

vi.mock("@mui/material/MenuItem", () => ({
  default: ({
    children,
    value,
  }: {
    children: React.ReactNode;
    value: string;
  }) => <option value={value}>{children}</option>,
}));

vi.mock("@mui/material/Select", () => ({
  default: ({
    value,
    onChange,
    children,
    renderValue,
  }: {
    value: string;
    onChange: (e: { target: { value: string } }) => void;
    children: React.ReactNode;
    renderValue?: (val: string) => React.ReactNode;
  }) => (
    <div>
      <select
        data-testid="select"
        value={value}
        onChange={(e) => onChange({ target: { value: e.target.value } })}
      >
        {children}
      </select>

      {/* simulate renderValue */}
      <div data-testid="render-value">
        {renderValue ? renderValue(value) : value}
      </div>
    </div>
  ),
}));

const renderWithSuspense = (ui: React.ReactNode) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("CustomSelect", () => {
  const options = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
  ];

  it("renders placeholder when no value selected", async () => {
    renderWithSuspense(
      <CustomSelect value="" onChange={() => {}} options={options} />,
    );

    const display = await screen.findByTestId("render-value");

    expect(display.textContent).toBe("Select...");
  });

  it("renders selected label", async () => {
    renderWithSuspense(
      <CustomSelect value="Active" onChange={() => {}} options={options} />,
    );

    const display = await screen.findByTestId("render-value");

    expect(display.textContent).toBe("Active");
  });

  it("calls onChange when selection changes", async () => {
    const handleChange = vi.fn();

    renderWithSuspense(
      <CustomSelect value="" onChange={handleChange} options={options} />,
    );

    const select = await screen.findByTestId("select");

    fireEvent.change(select, { target: { value: "Inactive" } });

    expect(handleChange).toHaveBeenCalledWith("Inactive");
  });

  it("renders label when provided", async () => {
    renderWithSuspense(
      <CustomSelect
        value=""
        onChange={() => {}}
        options={options}
        label="Status"
      />,
    );

    expect(await screen.findByText("Status")).toBeInTheDocument();
  });

  it("renders custom placeholder", async () => {
    renderWithSuspense(
      <CustomSelect
        value=""
        onChange={() => {}}
        options={options}
        placeholder="Choose status"
      />,
    );

    const display = await screen.findByTestId("render-value");

    expect(display.textContent).toBe("Choose status");
  });
});
