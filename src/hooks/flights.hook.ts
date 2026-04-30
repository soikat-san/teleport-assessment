import { useState, useCallback } from "react";
import type { Flight } from "../types/flight";
import dayjs from "dayjs";

export const useFlights = (initialFlights: Flight[]) => {
  const [flights, setFlights] = useState<Flight[]>(initialFlights);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

  const [editing, setEditing] = useState<{
    id: string | null;
    values: Partial<Flight>;
  }>({ id: null, values: {} });

  const [savingIds, setSavingIds] = useState<Set<string>>(new Set());
  const [errorId, setErrorId] = useState<string | null>(null);

  const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const toggleStatus = useCallback((id: string) => {
    setFlights((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, status: f.status === "Active" ? "Inactive" : "Active" }
          : f,
      ),
    );
  }, []);

  const deleteFlight = useCallback(async (id: string) => {
    setDeletingIds((prev) => new Set(prev).add(id));
    await delay(1000);
    setFlights((prev) => prev.filter((f) => f.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });

    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const deleteSelected = useCallback(async () => {
    const idsToDelete = new Set(selectedIds);

    setDeletingIds((prev) => {
      const next = new Set(prev);
      idsToDelete.forEach((id) => next.add(id));
      return next;
    });

    await delay(1000);
    setFlights((prev) => prev.filter((f) => !idsToDelete.has(f.id)));
    setSelectedIds(new Set());
    setDeletingIds((prev) => {
      const next = new Set(prev);
      idsToDelete.forEach((id) => next.delete(id));
      return next;
    });
  }, [selectedIds]);

  const startEdit = useCallback((flight: Flight) => {
    setEditing({
      id: flight.id,
      values: {
        ...flight,
        startDate: dayjs(flight.startDate).format("DD/MM/YYYY"),
        endDate: dayjs(flight.endDate).format("DD/MM/YYYY"),
      },
    });
    setErrorId(null);
  }, []);

  const updateEditingField = useCallback(
    <K extends keyof Flight>(key: K, value: Flight[K]) => {
      setEditing((prev) => ({
        ...prev,
        values: { ...prev.values, [key]: value },
      }));
    },
    [],
  );

  const cancelEdit = useCallback(() => {
    setEditing({ id: null, values: {} });
    setErrorId(null);
  }, []);

  const saveEdit = useCallback(async () => {
    if (!editing.id) return;
    const id = editing.id;
    setSavingIds((prev) => new Set(prev).add(id));
    await delay(1000);
    const shouldFail = Math.random() < 0.2;

    if (shouldFail) {
      setErrorId(id);
    } else {
      setFlights((prev) =>
        prev.map((f) => {
          if (f.id !== id) return f;

          return {
            ...f,
            ...editing.values,

            startDate: editing.values.startDate
              ? dayjs(editing.values.startDate, "DD/MM/YYYY").format(
                  "YYYY-MM-DD",
                )
              : f.startDate,

            endDate: editing.values.endDate
              ? dayjs(editing.values.endDate, "DD/MM/YYYY").format("YYYY-MM-DD")
              : f.endDate,
          };
        }),
      );

      setEditing({ id: null, values: {} });
      setErrorId(null);
    }

    setSavingIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, [editing]);

  return {
    flights,
    selectedIds,
    deletingIds,
    editing,
    savingIds,
    errorId,
    toggleStatus,
    deleteFlight,
    toggleSelect,
    deleteSelected,
    startEdit,
    updateEditingField,
    saveEdit,
    cancelEdit,
  };
};
