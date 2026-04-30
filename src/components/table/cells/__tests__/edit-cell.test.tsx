import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import EditCell from "../edit-cell";

vi.mock("@mui/icons-material/Cancel", () => ({
  default: () => <span data-testid="cancel-icon" />,
}));

vi.mock("@mui/icons-material/SaveAs", () => ({
  default: () => <span data-testid="save-icon" />,
}));

vi.mock("@mui/icons-material/Warning", () => ({
  default: () => <span data-testid="warning-icon" />,
}));

vi.mock("@mui/icons-material/ModeEdit", () => ({
  default: () => <span data-testid="edit-icon" />,
}));

vi.mock("@mui/material/CircularProgress", () => ({
  default: () => <div data-testid="loader" />,
}));

const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

const baseProps = {
  flight: {} as never,
  onStartEdit: vi.fn(),
  onSave: vi.fn(),
  onCancel: vi.fn(),
};

describe("EditCell", () => {
  it("renders loader when saving", async () => {
    renderWithSuspense(
      <EditCell {...baseProps} isEditing={false} isSaving={true} />,
    );

    expect(await screen.findByTestId("loader")).toBeInTheDocument();
  });

  it("renders Edit button when not editing", async () => {
    renderWithSuspense(
      <EditCell {...baseProps} isEditing={false} isSaving={false} />,
    );

    expect(await screen.findByText("Edit")).toBeInTheDocument();
    expect(screen.getByTestId("edit-icon")).toBeInTheDocument();
  });

  it("calls onStartEdit when Edit clicked", async () => {
    const onStartEdit = vi.fn();

    renderWithSuspense(
      <EditCell
        {...baseProps}
        onStartEdit={onStartEdit}
        isEditing={false}
        isSaving={false}
      />,
    );

    fireEvent.click(await screen.findByText("Edit"));

    expect(onStartEdit).toHaveBeenCalled();
  });

  it("renders Save + Cancel buttons when editing", async () => {
    renderWithSuspense(
      <EditCell {...baseProps} isEditing={true} isSaving={false} />,
    );

    expect(await screen.findByText("Save")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("calls onSave and onCancel", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();

    renderWithSuspense(
      <EditCell
        {...baseProps}
        onSave={onSave}
        onCancel={onCancel}
        isEditing={true}
        isSaving={false}
      />,
    );

    fireEvent.click(await screen.findByText("Save"));
    fireEvent.click(screen.getByText("Cancel"));

    expect(onSave).toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalled();
  });

  it("shows Save icon when no error", async () => {
    renderWithSuspense(
      <EditCell
        {...baseProps}
        isEditing={true}
        isSaving={false}
        hasError={false}
      />,
    );

    expect(await screen.findByTestId("save-icon")).toBeInTheDocument();
  });

  it("shows Warning icon when hasError", async () => {
    renderWithSuspense(
      <EditCell
        {...baseProps}
        isEditing={true}
        isSaving={false}
        hasError={true}
      />,
    );

    expect(await screen.findByTestId("warning-icon")).toBeInTheDocument();
  });
});
