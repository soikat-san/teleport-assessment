import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Suspense } from "react";
import SearchBar from "../index";

/**
 * ✅ Mock MUI pieces used by the component
 */
vi.mock("@mui/material/TextField", () => {
  return {
    default: ({
      value,
      onChange,
      placeholder,
      slotProps,
    }: {
      value: string;
      onChange: (e: { target: { value: string } }) => void;
      placeholder?: string;
      slotProps?: {
        input?: {
          endAdornment?: React.ReactNode;
        };
      };
    }) => (
      <div>
        <input
          data-testid="input"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange({ target: { value: e.target.value } })}
        />
        {/* expose endAdornment so we can assert it's rendered */}
        <div data-testid="adornment">{slotProps?.input?.endAdornment}</div>
      </div>
    ),
  };
});

vi.mock("@mui/material/InputAdornment", () => {
  return {
    default: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="input-adornment">{children}</div>
    ),
  };
});

vi.mock("@mui/icons-material/Search", () => {
  return {
    default: () => <span data-testid="search-icon">🔍</span>,
  };
});

const renderWithSuspense = (ui: React.ReactNode) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("SearchBar", () => {
  it("renders input with value and placeholder", async () => {
    renderWithSuspense(<SearchBar value="AI101" onChange={() => {}} />);

    const input = await screen.findByTestId("input");

    expect(input).toHaveValue("AI101");
    expect(input).toHaveAttribute(
      "placeholder",
      "Enter flight no, origin, destination...",
    );
  });

  it("calls onChange when typing", async () => {
    const handleChange = vi.fn();

    renderWithSuspense(<SearchBar value="" onChange={handleChange} />);

    const input = await screen.findByTestId("input");

    fireEvent.change(input, { target: { value: "DEL" } });

    expect(handleChange).toHaveBeenCalledWith("DEL");
  });

  it("renders search icon inside adornment", async () => {
    renderWithSuspense(<SearchBar value="" onChange={() => {}} />);

    // wait for lazy to resolve
    await screen.findByTestId("input");

    expect(screen.getByTestId("input-adornment")).toBeInTheDocument();
    expect(screen.getByTestId("search-icon")).toBeInTheDocument();
  });
});
