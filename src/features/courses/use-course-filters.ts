"use client";

import { useCallback, useMemo } from "react";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import type {
  CategoryId,
  CourseFilters,
  CourseLevel,
  SortOption,
} from "@/types";
import { DEFAULT_FILTERS } from "@/services/courses.service";

/**
 * Reads/writes the catalog filter state to the URL query string, so filters
 * are shareable and survive refresh. Returns the parsed filters plus setters.
 */
export function useCourseFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const filters = useMemo<CourseFilters>(
    () => ({
      search: params.get("q") ?? DEFAULT_FILTERS.search,
      category: (params.get("category") as CategoryId | "all") ?? DEFAULT_FILTERS.category,
      teacher: params.get("teacher") ?? DEFAULT_FILTERS.teacher,
      level: (params.get("level") as CourseLevel | "all") ?? DEFAULT_FILTERS.level,
      sort: (params.get("sort") as SortOption) ?? DEFAULT_FILTERS.sort,
      page: Number(params.get("page")) || DEFAULT_FILTERS.page,
    }),
    [params],
  );

  const update = useCallback(
    (patch: Partial<CourseFilters>, resetPage = true) => {
      const next = new URLSearchParams(params.toString());
      const merged = { ...filters, ...patch };
      if (resetPage && !("page" in patch)) merged.page = 1;

      const map: Record<string, string | number> = {
        q: merged.search,
        category: merged.category,
        teacher: merged.teacher,
        level: merged.level,
        sort: merged.sort,
        page: merged.page,
      };

      for (const [key, value] of Object.entries(map)) {
        const isDefault =
          (key === "q" && value === "") ||
          (key === "category" && value === "all") ||
          (key === "teacher" && value === "all") ||
          (key === "level" && value === "all") ||
          (key === "sort" && value === "newest") ||
          (key === "page" && value === 1);
        if (isDefault) next.delete(key);
        else next.set(key, String(value));
      }

      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, filters, pathname, router],
  );

  const reset = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const hasActiveFilters =
    filters.search !== "" ||
    filters.category !== "all" ||
    filters.teacher !== "all" ||
    filters.level !== "all";

  return { filters, update, reset, hasActiveFilters };
}
