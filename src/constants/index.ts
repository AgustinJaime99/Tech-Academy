import type { Category, CourseLevel, SortOption } from "@/types";

export const SITE = {
  name: "TechAcademy",
  url: "https://tech-academy.example.com",
  email: "hola@tech-academy.com",
  phone: "+54 11 5555-0123",
  address: "Av. Tecnología 1234, Buenos Aires, Argentina",
  social: {
    twitter: "https://twitter.com/",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
    instagram: "https://instagram.com/",
  },
} as const;

export const AUTH = {
  username: "admin",
  password: "1234",
  storageKey: "cf_auth_user",
  cookieKey: "cf_session",
} as const;

export const COURSES_PER_PAGE = 9;
export const SEARCH_DEBOUNCE_MS = 300;

export const LEVELS: CourseLevel[] = ["beginner", "intermediate", "advanced"];

export const SORT_OPTIONS: SortOption[] = [
  "newest",
  "oldest",
  "name",
  "duration",
];

export const CATEGORIES: Category[] = [
  { id: "analog", labelKey: "analog", icon: "Activity", color: "from-blue-500 to-cyan-500" },
  { id: "digital", labelKey: "digital", icon: "Binary", color: "from-cyan-500 to-teal-500" },
  { id: "communications", labelKey: "communications", icon: "RadioTower", color: "from-indigo-500 to-blue-500" },
  { id: "robotics", labelKey: "robotics", icon: "Bot", color: "from-violet-500 to-indigo-500" },
  { id: "embedded", labelKey: "embedded", icon: "Cpu", color: "from-sky-500 to-blue-600" },
  { id: "automation", labelKey: "automation", icon: "Factory", color: "from-blue-600 to-indigo-600" },
  { id: "basics", labelKey: "basics", icon: "Zap", color: "from-amber-500 to-orange-500" },
  { id: "industrial", labelKey: "industrial", icon: "CircuitBoard", color: "from-teal-500 to-emerald-500" },
  { id: "telecom", labelKey: "telecom", icon: "Antenna", color: "from-purple-500 to-fuchsia-500" },
  { id: "plc", labelKey: "plc", icon: "SlidersHorizontal", color: "from-rose-500 to-pink-500" },
  { id: "arduino", labelKey: "arduino", icon: "Microchip", color: "from-cyan-600 to-sky-500" },
  { id: "fpga", labelKey: "fpga", icon: "Grid3x3", color: "from-emerald-500 to-green-600" },
  { id: "microcontrollers", labelKey: "microcontrollers", icon: "MemoryStick", color: "from-blue-500 to-indigo-500" },
  { id: "iot", labelKey: "iot", icon: "Wifi", color: "from-sky-500 to-cyan-400" },
];

/** Categories highlighted on the home page. */
export const FEATURED_CATEGORY_IDS = [
  "analog",
  "digital",
  "communications",
  "robotics",
  "embedded",
  "automation",
] as const;

export const NAV_LINKS = [
  { key: "home", href: "/" },
  { key: "courses", href: "/courses" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;
