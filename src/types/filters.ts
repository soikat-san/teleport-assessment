export type Filters = {
  dateRange?: {
    from: string | null;
    to: string | null;
  };
  daysOfOperation?: number[];
  status?: string | null;
  aoc?: string | null;
  bodyType?: string | null;
};
