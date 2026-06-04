import type { Testimonial, ActivityItem, User } from "@/types";
import { courses } from "./courses";
import { getUniqueTeachers } from "./courses";

export const siteStats = {
  courses: courses.length,
  students: 52400,
  teachers: getUniqueTeachers().length,
  certifications: 18900,
};

export const mockUser: User = {
  id: "u1",
  username: "admin",
  name: "Alex Morgan",
  email: "admin@tech-academy.com",
  role: "Estudiante Premium",
  avatar: "https://i.pravatar.cc/200?u=admin-tech",
};

export const testimonials: Testimonial[] = [
  { id: "ts1", name: "María González", role: "Técnica en Electrónica", avatar: "https://i.pravatar.cc/120?u=maria", content: "Los cursos cambiaron mi carrera. Pasé de no saber soldar a diseñar mis propias placas.", rating: 5 },
  { id: "ts2", name: "Juan Pérez", role: "Estudiante de Ingeniería", avatar: "https://i.pravatar.cc/120?u=juan", content: "La calidad del contenido y los profesores es de otro nivel. 100% recomendado.", rating: 5 },
  { id: "ts3", name: "Lucía Fernández", role: "Desarrolladora IoT", avatar: "https://i.pravatar.cc/120?u=lucia", content: "Gracias a la especialización en IoT conseguí mi primer trabajo en el sector.", rating: 5 },
  { id: "ts4", name: "Carlos Díaz", role: "Técnico de Mantenimiento", avatar: "https://i.pravatar.cc/120?u=carlos", content: "Aprendí PLC y automatización a mi ritmo. El material descargable es excelente.", rating: 4 },
];

export const recentActivity: ActivityItem[] = [
  { id: "a1", type: "completed", courseTitle: "Electrónica Básica para Principiantes", date: "2026-06-01" },
  { id: "a2", type: "certificate", courseTitle: "Proyectos con Arduino desde Cero", date: "2026-05-28" },
  { id: "a3", type: "enrolled", courseTitle: "Sistemas Embebidos con ARM Cortex-M", date: "2026-05-25" },
  { id: "a4", type: "favorite", courseTitle: "IoT End-to-End con ESP32", date: "2026-05-22" },
];

export const dashboardStats = {
  totalCourses: 12,
  inProgress: 3,
  completed: 8,
  certificates: 7,
};
