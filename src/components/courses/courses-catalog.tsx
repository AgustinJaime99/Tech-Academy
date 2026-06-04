"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import type { ViewMode } from "@/types";
import { useCourseFilters } from "@/features/courses/use-course-filters";
import { queryCourses } from "@/services/courses.service";
import { CourseFilters } from "./course-filters";
import { CourseCard } from "./course-card";
import { Pagination } from "./pagination";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CoursesCatalog() {
  const t = useTranslations("courses");
  const { filters, update, reset, hasActiveFilters } = useCourseFilters();
  const [view, setView] = useState<ViewMode>("grid");

  const result = useMemo(() => queryCourses(filters), [filters]);

  return (
    <div>
      <CourseFilters
        filters={filters}
        view={view}
        hasActiveFilters={hasActiveFilters}
        onUpdate={update}
        onReset={reset}
        onViewChange={setView}
      />

      <p className="mt-6 text-sm text-muted-foreground">
        {t("showing")} <span className="font-medium text-foreground">{result.total}</span>{" "}
        {result.total === 1 ? t("course") : t("courses_plural")}
      </p>

      {result.total === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t("empty")}
            action={
              <Button variant="outline" size="sm" onClick={reset}>
                {t("filters")}
              </Button>
            }
          />
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${view}-${filters.page}-${filters.search}-${filters.category}-${filters.level}-${filters.teacher}-${filters.sort}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "mt-8",
              view === "grid"
                ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-5",
            )}
          >
            {result.items.map((course, i) => (
              <CourseCard key={course.id} course={course} view={view} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      <Pagination
        page={result.page}
        totalPages={result.totalPages}
        onChange={(page) => update({ page }, false)}
      />
    </div>
  );
}
