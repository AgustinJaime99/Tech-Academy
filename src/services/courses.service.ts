import type { Course, CourseFilters, SortOption } from "@/types";
import { courses as allCourses } from "@/mocks/courses";
import { COURSES_PER_PAGE } from "@/constants";

/**
 * Pure course query layer. Today it reads from mock data; swapping these
 * functions for real API calls (e.g. fetch) is the only change required.
 */

function matchesSearch(course: Course, term: string): boolean {
  if (!term) return true;
  const q = term.toLowerCase();
  return (
    course.title.toLowerCase().includes(q) ||
    course.teacher.name.toLowerCase().includes(q) ||
    course.category.toLowerCase().includes(q)
  );
}

function sortCourses(list: Course[], sort: SortOption): Course[] {
  const sorted = [...list];
  switch (sort) {
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    case "oldest":
      return sorted.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
    case "name":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "duration":
      return sorted.sort((a, b) => b.duration - a.duration);
    default:
      return sorted;
  }
}

export interface CourseQueryResult {
  items: Course[];
  total: number;
  totalPages: number;
  page: number;
}

export function queryCourses(filters: CourseFilters): CourseQueryResult {
  let result = allCourses.filter((course) => {
    if (!matchesSearch(course, filters.search)) return false;
    if (filters.category !== "all" && course.category !== filters.category)
      return false;
    if (filters.teacher !== "all" && course.teacher.id !== filters.teacher)
      return false;
    if (filters.level !== "all" && course.level !== filters.level) return false;
    return true;
  });

  result = sortCourses(result, filters.sort);

  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / COURSES_PER_PAGE));
  const page = Math.min(Math.max(1, filters.page), totalPages);
  const start = (page - 1) * COURSES_PER_PAGE;
  const items = result.slice(start, start + COURSES_PER_PAGE);

  return { items, total, totalPages, page };
}

export function getCoursesByIds(ids: string[]): Course[] {
  const set = new Set(ids);
  return allCourses.filter((c) => set.has(c.id));
}

export const DEFAULT_FILTERS: CourseFilters = {
  search: "",
  category: "all",
  teacher: "all",
  level: "all",
  sort: "newest",
  page: 1,
};
