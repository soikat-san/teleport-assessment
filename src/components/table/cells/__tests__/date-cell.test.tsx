import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import DateCell from "../date-cell";

vi.mock("../../../../ui/mui-datepicker", () => ({
  default: ({
    value,
    onChange,
  }: {
    value?: string;
    onChange: (v: string) => void;
  }) => (
    <button data-testid="datepicker" onClick={() => onChange("02/02/2026")}>
      {value || "EMPTY"}
    </button>
  ),
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("DateCell", () => {
  it("renders formatted date when not editing", () => {
    render(
      <DateCell value="2026-02-02" isEditing={false} onChange={vi.fn()} />,
    );

    expect(screen.getByText("02/02/2026")).toBeInTheDocument();
  });

  it("renders empty span when no value", () => {
    const { container } = render(
      <DateCell value="" isEditing={false} onChange={vi.fn()} />,
    );

    expect(container.querySelector("span")?.textContent).toBe("");
  });

  it("renders datepicker when editing", async () => {
    renderWithSuspense(
      <DateCell value="01/01/2026" isEditing={true} onChange={vi.fn()} />,
    );

    expect(await screen.findByTestId("datepicker")).toBeInTheDocument();
  });

  it("calls onChange when datepicker changes", async () => {
    const onChange = vi.fn();

    renderWithSuspense(
      <DateCell value="01/01/2026" isEditing={true} onChange={onChange} />,
    );

    fireEvent.click(await screen.findByTestId("datepicker"));

    expect(onChange).toHaveBeenCalledWith("02/02/2026");
  });

  it("handles undefined value safely", () => {
    const { container } = render(
      <DateCell value={undefined} isEditing={false} onChange={vi.fn()} />,
    );

    expect(container.querySelector("span")?.textContent).toBe("");
  });
});
