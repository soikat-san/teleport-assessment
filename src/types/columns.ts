import type { Flight } from "../types/flight";

export type Column<T> = {
  key: keyof T | string;
  label: string;
  width: number;
  align?: "left" | "center" | "right";
  type?: "data" | "select" | "delete" | "edit";
};

export const flightColumns: Column<Flight>[] = [
  {
    key: "select",
    label: "",
    width: 50,
    align: "center",
    type: "select",
  },
  { key: "id", label: "UID", width: 80 },
  { key: "aoc", label: "Airline Op Code", width: 120, align: "center" },
  { key: "flightNumber", label: "Flight Number", width: 120, align: "center" },
  { key: "origin", label: "Origin", width: 100, align: "center" },
  { key: "destination", label: "Destination", width: 120, align: "center" },
  { key: "std", label: "Departure Time", width: 120, align: "center" },
  { key: "sta", label: "Arrival Time", width: 120, align: "center" },
  {
    key: "daysOfOperation",
    label: "Operatoes On",
    width: 120,
    align: "center",
  },
  { key: "bodyType", label: "Body", width: 120, align: "center" },
  { key: "startDate", label: "Start Date", width: 150, align: "center" },
  { key: "endDate", label: "End Date", width: 150, align: "center" },
  { key: "status", label: "Flight Status", width: 150, align: "center" },
  {
    key: "edit",
    label: "Edit",
    width: 160,
    align: "center",
    type: "edit",
  },
  {
    key: "delete",
    label: "Delete",
    width: 140,
    align: "center",
    type: "delete",
  },
];
