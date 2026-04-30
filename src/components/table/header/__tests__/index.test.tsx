import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import FlightHeader from "..";
import type { Column } from "../../../../types/columns";
import type { Flight } from "../../../../types/flight";

vi.mock("../../../../util/get-cell-alignment", () => ({
  getAlignClass: () => "text-left",
}));

vi.mock("@mui/material/CircularProgress", () => ({
  default: () => <div data-testid="loader" />,
}));

vi.mock("@mui/icons-material/DeleteForever", () => ({
  default: (props: { onClick?: () => void }) => (
    <button data-testid="delete-icon" onClick={props.onClick}>
      delete
    </button>
  ),
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

const columns: Column<Flight>[] = [
  {
    key: "select",
    label: "",
    width: 80,
    align: "left",
    type: "select",
  },
  {
    key: "flightNumber",
    label: "Flight No",
    width: 120,
    align: "left",
  },
];

describe("FlightHeader", () => {
  it("renders column labels", async () => {
    renderWithSuspense(
      <FlightHeader
        columns={columns}
        selectedIds={new Set()}
        deletingIds={new Set()}
        deleteSelected={vi.fn()}
      />,
    );

    expect(await screen.findByText("Flight No")).toBeInTheDocument();
  });

  it("shows selected count", async () => {
    renderWithSuspense(
      <FlightHeader
        columns={columns}
        selectedIds={new Set(["1", "2"])}
        deletingIds={new Set()}
        deleteSelected={vi.fn()}
      />,
    );

    expect(await screen.findByText("2")).toBeInTheDocument();
  });

  it("calls deleteSelected when clicking delete icon", async () => {
    const deleteSelected = vi.fn();

    renderWithSuspense(
      <FlightHeader
        columns={columns}
        selectedIds={new Set(["1"])}
        deletingIds={new Set()}
        deleteSelected={deleteSelected}
      />,
    );

    fireEvent.click(await screen.findByTestId("delete-icon"));

    expect(deleteSelected).toHaveBeenCalled();
  });

  it("does NOT call deleteSelected when nothing selected", async () => {
    const deleteSelected = vi.fn();

    renderWithSuspense(
      <FlightHeader
        columns={columns}
        selectedIds={new Set()}
        deletingIds={new Set()}
        deleteSelected={deleteSelected}
      />,
    );

    fireEvent.click(await screen.findByTestId("delete-icon"));

    expect(deleteSelected).not.toHaveBeenCalled();
  });

  it("shows loader when bulk deleting", async () => {
    renderWithSuspense(
      <FlightHeader
        columns={columns}
        selectedIds={new Set(["1", "2"])}
        deletingIds={new Set(["1", "2"])}
        deleteSelected={vi.fn()}
      />,
    );

    expect(await screen.findByTestId("loader")).toBeInTheDocument();
  });

  it("does NOT show loader if not all selected are deleting", async () => {
    renderWithSuspense(
      <FlightHeader
        columns={columns}
        selectedIds={new Set(["1", "2"])}
        deletingIds={new Set(["1"])}
        deleteSelected={vi.fn()}
      />,
    );

    expect(screen.queryByTestId("loader")).toBeNull();
  });
});
