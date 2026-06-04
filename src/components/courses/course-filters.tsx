"use client";

import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, X, LayoutGrid, List } from "lucide-react";
import { useTranslations } from "next-intl";
import type { CourseFilters as Filters, SortOption, ViewMode } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, LEVELS, SORT_OPTIONS } from "@/constants";
import { getUniqueTeachers } from "@/mocks/courses";
import { useDebounce } from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";

interface CourseFiltersProps {
  filters: Filters;
  view: ViewMode;
  hasActiveFilters: boolean;
  onUpdate: (patch: Partial<Filters>) => void;
  onReset: () => void;
  onViewChange: (view: ViewMode) => void;
}

export function CourseFilters({
  filters,
  view,
  hasActiveFilters,
  onUpdate,
  onReset,
  onViewChange,
}: CourseFiltersProps) {
  const t = useTranslations("courses");
  const tCommon = useTranslations("common");
  const tCat = useTranslations("categories");
  const tLevel = useTranslations("levels");

  const [searchInput, setSearchInput] = useState(filters.search);
  const debounced = useDebounce(searchInput, 300);
  const teachers = getUniqueTeachers();

  // Push the debounced search term up to the URL.
  useEffect(() => {
    if (debounced !== filters.search) onUpdate({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  // Keep local input in sync when filters are reset externally.
  useEffect(() => {
    if (filters.search === "" && searchInput !== "") setSearchInput("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="pl-9"
            aria-label={t("searchPlaceholder")}
          />
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={filters.sort}
            onValueChange={(v) => onUpdate({ sort: v as SortOption })}
          >
            <SelectTrigger className="w-[170px]">
              <SlidersHorizontal className="mr-1.5 size-4" />
              <SelectValue placeholder={t("sortBy")} />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {t(
                    opt === "newest"
                      ? "sortNewest"
                      : opt === "oldest"
                        ? "sortOldest"
                        : opt === "name"
                          ? "sortName"
                          : "sortDuration",
                  )}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center rounded-lg border p-0.5">
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="size-8"
              onClick={() => onViewChange("grid")}
              aria-label={t("gridView")}
              aria-pressed={view === "grid"}
            >
              <LayoutGrid className="size-4" />
            </Button>
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="icon"
              className="size-8"
              onClick={() => onViewChange("list")}
              aria-label={t("listView")}
              aria-pressed={view === "list"}
            >
              <List className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={filters.category}
          onValueChange={(v) => onUpdate({ category: v as Filters["category"] })}
        >
          <SelectTrigger className="w-[190px]">
            <SelectValue placeholder={t("category")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allCategories")}</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {tCat(c.labelKey)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.teacher}
          onValueChange={(v) => onUpdate({ teacher: v })}
        >
          <SelectTrigger className="w-[190px]">
            <SelectValue placeholder={t("teacher")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allTeachers")}</SelectItem>
            {teachers.map((teacher) => (
              <SelectItem key={teacher.id} value={teacher.id}>
                {teacher.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.level}
          onValueChange={(v) => onUpdate({ level: v as Filters["level"] })}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder={t("level")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allLevels")}</SelectItem>
            {LEVELS.map((l) => (
              <SelectItem key={l} value={l}>
                {tLevel(l)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className={cn("text-muted-foreground")}
          >
            <X className="size-4" /> {tCommon("clearFilters")}
          </Button>
        )}
      </div>
    </div>
  );
}
