import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useFlights } from "../flights.hook";
import type { Flight } from "../../types/flight";

const mockFlights: Flight[] = [
  {
    id: "1",
    flightNumber: "AI101",
    origin: "DEL",
    destination: "BOM",
    status: "Active",
    aoc: "AI",
    bodyType: "narrow_body",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    std: "10:00",
    sta: "12:00",
    daysOfOperation: [1, 2],
  },
];

describe("useFlights", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0.9);
  });

  it("toggles status", () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.toggleStatus("1");
    });

    expect(result.current.flights[0].status).toBe("Inactive");
  });

  it("selects and unselects a flight", () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.toggleSelect("1");
    });

    expect(result.current.selectedIds.has("1")).toBe(true);

    act(() => {
      result.current.toggleSelect("1");
    });

    expect(result.current.selectedIds.has("1")).toBe(false);
  });

  it("deletes a flight", async () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.deleteFlight("1");
    });

    expect(result.current.deletingIds.has("1")).toBe(true);

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.flights).toHaveLength(0);
    expect(result.current.deletingIds.has("1")).toBe(false);
  });

  it("deletes selected flights", async () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.toggleSelect("1");
    });

    act(() => {
      result.current.deleteSelected();
    });

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.flights).toHaveLength(0);
    expect(result.current.selectedIds.size).toBe(0);
  });

  it("starts editing with formatted dates", () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.startEdit(mockFlights[0]);
    });

    expect(result.current.editing.id).toBe("1");
    expect(result.current.editing.values.startDate).toBe("01/01/2026");
  });

  it("updates editing field", () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.startEdit(mockFlights[0]);
    });

    act(() => {
      result.current.updateEditingField("status", "Inactive");
    });

    expect(result.current.editing.values.status).toBe("Inactive");
  });

  it("cancels edit", () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.startEdit(mockFlights[0]);
    });

    act(() => {
      result.current.cancelEdit();
    });

    expect(result.current.editing.id).toBeNull();
  });

  it("saves edit successfully", async () => {
    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.startEdit(mockFlights[0]);
    });

    act(() => {
      result.current.updateEditingField("status", "Inactive");
      result.current.updateEditingField("startDate", "02/02/2026");
    });

    await act(async () => {
      result.current.saveEdit();
      vi.advanceTimersByTime(1000);
    });

    const updated = result.current.flights[0];

    expect(updated.status).toBe("Inactive");
    expect(updated.startDate).toBe("2026-02-02");
    expect(result.current.editing.id).toBeNull();
  });

  it("handles save failure", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0.1);

    const { result } = renderHook(() => useFlights(mockFlights));

    act(() => {
      result.current.startEdit(mockFlights[0]);
    });

    await act(async () => {
      result.current.saveEdit();
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.errorId).toBe("1");
    expect(result.current.editing.id).toBe("1");
  });
});
