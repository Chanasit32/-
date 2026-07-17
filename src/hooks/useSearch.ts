"use client";

import { useMemo, useState, useCallback } from "react";
import type { Officer, FilterState } from "@/types/officer";
import { fullName } from "@/lib/utils";

const INITIAL_FILTERS: FilterState = {
  search: "",
  generation: "",
  station: "",
  command: "",
  status: "",
};

/**
 * ค้นหาและกรองข้าราชการตำรวจ
 * — ค้นหาจากทุกฟิลด์พร้อมกัน (fuzzy substring)
 * — กรองเพิ่มเติมด้วย dropdown filters
 */
export function useSearch(data: Officer[]) {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  const setSearch = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, search: value }));
  }, []);

  const setFilter = useCallback(
    (key: Exclude<keyof FilterState, "search">, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const results = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    return data.filter((officer) => {
      // ─── text search across all fields ───
      if (q) {
        const haystack = [
          fullName(officer),
          String(officer.generation),
          `รุ่นที่ ${officer.generation}`,
          officer.position,
          officer.station,
          officer.command,
          officer.province,
          officer.phone,
          officer.lineId ?? "",
          officer.email ?? "",
          officer.badgeNumber ?? "",
          officer.education ?? "",
          officer.notes ?? "",
          officer.status,
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      // ─── dropdown filters ───
      if (filters.generation && String(officer.generation) !== filters.generation)
        return false;
      if (filters.station && officer.station !== filters.station) return false;
      if (filters.command && officer.command !== filters.command) return false;
      if (filters.status && officer.status !== filters.status) return false;

      return true;
    });
  }, [data, filters]);

  const hasActiveFilters = useMemo(
    () =>
      filters.search !== "" ||
      filters.generation !== "" ||
      filters.station !== "" ||
      filters.command !== "" ||
      filters.status !== "",
    [filters]
  );

  return { results, filters, setSearch, setFilter, resetFilters, hasActiveFilters };
}
