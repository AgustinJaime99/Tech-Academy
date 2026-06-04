export type CategoryId =
  | "analog"
  | "digital"
  | "communications"
  | "robotics"
  | "embedded"
  | "automation"
  | "basics"
  | "industrial"
  | "telecom"
  | "plc"
  | "arduino"
  | "fpga"
  | "microcontrollers"
  | "iot";

export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface Teacher {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio?: string;
}

export interface SyllabusModule {
  title: string;
  lessons: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  teacher: Teacher;
  duration: number; // hours
  category: CategoryId;
  level: CourseLevel;
  thumbnail: string;
  objectives: string[];
  syllabus: SyllabusModule[];
  lessonsCount: number;
  rating: number;
  studentsCount: number;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

export interface Category {
  id: CategoryId;
  /** i18n key under "categories" */
  labelKey: CategoryId;
  icon: string; // lucide icon name
  color: string; // tailwind gradient classes
  description?: string;
}

export type SortOption = "newest" | "oldest" | "name" | "duration";
export type ViewMode = "grid" | "list";

export interface CourseFilters {
  search: string;
  category: CategoryId | "all";
  teacher: string | "all";
  level: CourseLevel | "all";
  sort: SortOption;
  page: number;
}

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface ActivityItem {
  id: string;
  type: "enrolled" | "completed" | "certificate" | "favorite";
  courseTitle: string;
  date: string;
}
