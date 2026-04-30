import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import DeleteCell from "../delete-cell";

vi.mock("@mui/material/CircularProgress", () => ({
  default: () => <div data-testid="loader" />,
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("DeleteCell", () => {
  it("renders Delete text when not deleting", () => {
    render(
      <DeleteCell isDeleting={false} isSaving={false} onDelete={vi.fn()} />,
    );

    expect(screen.getByText("Delete")).toBeInTheDocument();
  });

  it("renders loader when deleting", async () => {
    renderWithSuspense(
      <DeleteCell isDeleting={true} isSaving={false} onDelete={vi.fn()} />,
    );

    expect(await screen.findByTestId("loader")).toBeInTheDocument();
  });

  it("disables button when deleting", async () => {
    renderWithSuspense(
      <DeleteCell isDeleting={true} isSaving={false} onDelete={vi.fn()} />,
    );

    const button = await screen.findByRole("button");
    expect(button).toBeDisabled();
  });

  it("disables button when saving", () => {
    render(
      <DeleteCell isDeleting={false} isSaving={true} onDelete={vi.fn()} />,
    );

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("calls onDelete when clicked", () => {
    const onDelete = vi.fn();

    render(
      <DeleteCell isDeleting={false} isSaving={false} onDelete={onDelete} />,
    );

    fireEvent.click(screen.getByRole("button"));

    expect(onDelete).toHaveBeenCalled();
  });

  it("does NOT call onDelete when disabled", async () => {
    const onDelete = vi.fn();

    renderWithSuspense(
      <DeleteCell isDeleting={true} isSaving={false} onDelete={onDelete} />,
    );

    fireEvent.click(await screen.findByRole("button"));

    expect(onDelete).not.toHaveBeenCalled();
  });
});
