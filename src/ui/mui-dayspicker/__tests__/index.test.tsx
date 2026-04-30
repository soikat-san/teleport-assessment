import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Suspense } from "react";
import DaysFilter from "../index";

vi.mock("@mui/material/Checkbox", () => {
  return {
    default: ({
      checked,
      onChange,
    }: {
      checked: boolean;
      onChange: () => void;
    }) => (
      <input
        type="checkbox"
        data-testid="checkbox"
        checked={checked}
        onChange={onChange}
      />
    ),
  };
});

const renderWithSuspense = (ui: React.ReactNode) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("DaysFilter", () => {
  it("renders all days", async () => {
    renderWithSuspense(<DaysFilter value={[]} onChange={() => {}} />);

    expect(await screen.findByText("Mon")).toBeInTheDocument();
    expect(screen.getByText("Tue")).toBeInTheDocument();
    expect(screen.getByText("Wed")).toBeInTheDocument();
    expect(screen.getByText("Thu")).toBeInTheDocument();
    expect(screen.getByText("Fri")).toBeInTheDocument();
    expect(screen.getByText("Sat")).toBeInTheDocument();
    expect(screen.getByText("Sun")).toBeInTheDocument();
  });

  it("checks selected days", async () => {
    renderWithSuspense(<DaysFilter value={[1, 3]} onChange={() => {}} />);

    const checkboxes = await screen.findAllByTestId("checkbox");

    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();
  });

  it("adds a day when unchecked is clicked", async () => {
    const handleChange = vi.fn();

    renderWithSuspense(<DaysFilter value={[1]} onChange={handleChange} />);

    const checkboxes = await screen.findAllByTestId("checkbox");

    fireEvent.click(checkboxes[1]);

    expect(handleChange).toHaveBeenCalledWith([1, 2]);
  });

  it("removes a day when checked is clicked", async () => {
    const handleChange = vi.fn();

    renderWithSuspense(<DaysFilter value={[1, 2]} onChange={handleChange} />);

    const checkboxes = await screen.findAllByTestId("checkbox");

    fireEvent.click(checkboxes[0]);

    expect(handleChange).toHaveBeenCalledWith([2]);
  });
});
