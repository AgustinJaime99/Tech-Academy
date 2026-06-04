import type { Course, CategoryId, CourseLevel, SyllabusModule } from "@/types";
import { teachers } from "./teachers";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const thumb = (id: number) =>
  `https://picsum.photos/seed/cf-course-${id}/800/500`;

const buildSyllabus = (topics: string[]): SyllabusModule[] =>
  topics.map((title, i) => ({
    title,
    lessons: [
      `Introducción a ${title.toLowerCase()}`,
      `Conceptos clave`,
      `Práctica guiada`,
      `Proyecto del módulo`,
    ].slice(0, 3 + (i % 2)),
  }));

const baseObjectives = [
  "Comprender los fundamentos teóricos del área",
  "Aplicar los conceptos en proyectos prácticos reales",
  "Utilizar herramientas profesionales de la industria",
  "Diseñar e implementar soluciones de forma autónoma",
];

interface Seed {
  title: string;
  category: CategoryId;
  level: CourseLevel;
  teacher: number;
  duration: number;
  topics: string[];
}

const seeds: Seed[] = [
  { title: "Fundamentos de Circuitos Analógicos", category: "analog", level: "beginner", teacher: 0, duration: 18, topics: ["Resistencias y capacitores", "Amplificadores operacionales", "Filtros pasivos", "Fuentes de alimentación"] },
  { title: "Diseño Avanzado con Amplificadores Operacionales", category: "analog", level: "advanced", teacher: 0, duration: 24, topics: ["Topologías de amplificación", "Realimentación", "Filtros activos", "Osciladores"] },
  { title: "Electrónica de Potencia Analógica", category: "analog", level: "intermediate", teacher: 0, duration: 22, topics: ["Conversores DC-DC", "Reguladores", "Disipación térmica"] },
  { title: "Lógica Digital desde Cero", category: "digital", level: "beginner", teacher: 5, duration: 16, topics: ["Álgebra de Boole", "Compuertas lógicas", "Mapas de Karnaugh", "Circuitos combinacionales"] },
  { title: "Diseño de Circuitos Secuenciales", category: "digital", level: "intermediate", teacher: 5, duration: 20, topics: ["Flip-flops", "Registros", "Contadores", "Máquinas de estado"] },
  { title: "Verilog para Diseño Digital", category: "digital", level: "advanced", teacher: 5, duration: 28, topics: ["Sintaxis de Verilog", "Testbenches", "Síntesis lógica"] },
  { title: "Sistemas de Comunicaciones Analógicas", category: "communications", level: "intermediate", teacher: 1, duration: 24, topics: ["Modulación AM/FM", "Demodulación", "Ruido en comunicaciones"] },
  { title: "Comunicaciones Digitales y Modulación", category: "communications", level: "advanced", teacher: 1, duration: 30, topics: ["QAM y PSK", "Codificación de canal", "Teoría de la información"] },
  { title: "Redes 5G e Infraestructura Móvil", category: "communications", level: "advanced", teacher: 1, duration: 26, topics: ["Arquitectura 5G", "Beamforming", "Network slicing"] },
  { title: "Introducción a la Robótica", category: "robotics", level: "beginner", teacher: 2, duration: 20, topics: ["Actuadores y sensores", "Cinemática básica", "Control de motores"] },
  { title: "Robótica Móvil y Navegación", category: "robotics", level: "intermediate", teacher: 2, duration: 26, topics: ["Odometría", "SLAM", "Planificación de rutas"] },
  { title: "Visión Artificial para Robots", category: "robotics", level: "advanced", teacher: 2, duration: 28, topics: ["Procesamiento de imágenes", "Detección de objetos", "Integración con ROS"] },
  { title: "Sistemas Embebidos con ARM Cortex-M", category: "embedded", level: "intermediate", teacher: 3, duration: 30, topics: ["Arquitectura ARM", "Periféricos", "RTOS", "Depuración"] },
  { title: "Firmware en C para Microcontroladores", category: "embedded", level: "intermediate", teacher: 3, duration: 24, topics: ["Punteros y memoria", "Interrupciones", "Drivers"] },
  { title: "RTOS: Sistemas en Tiempo Real", category: "embedded", level: "advanced", teacher: 3, duration: 22, topics: ["Tareas y schedulers", "Sincronización", "Gestión de recursos"] },
  { title: "Automatización Industrial con PLC", category: "automation", level: "beginner", teacher: 4, duration: 22, topics: ["Lógica de escalera", "Entradas y salidas", "Temporizadores"] },
  { title: "SCADA y Control de Procesos", category: "automation", level: "advanced", teacher: 4, duration: 26, topics: ["Sistemas SCADA", "HMI", "Comunicación industrial"] },
  { title: "Neumática y Electroneumática", category: "automation", level: "intermediate", teacher: 4, duration: 18, topics: ["Actuadores neumáticos", "Válvulas", "Circuitos secuenciales"] },
  { title: "Electrónica Básica para Principiantes", category: "basics", level: "beginner", teacher: 7, duration: 14, topics: ["Ley de Ohm", "Componentes básicos", "Soldadura", "Protoboard"] },
  { title: "Lectura e Interpretación de Esquemáticos", category: "basics", level: "beginner", teacher: 7, duration: 12, topics: ["Símbolos electrónicos", "Datasheets", "Diseño de PCB básico"] },
  { title: "Electrónica Industrial Aplicada", category: "industrial", level: "intermediate", teacher: 4, duration: 24, topics: ["Sensores industriales", "Variadores de frecuencia", "Protecciones"] },
  { title: "Mantenimiento de Equipos Industriales", category: "industrial", level: "intermediate", teacher: 4, duration: 20, topics: ["Diagnóstico de fallas", "Instrumentación", "Seguridad eléctrica"] },
  { title: "Fundamentos de Telecomunicaciones", category: "telecom", level: "beginner", teacher: 1, duration: 18, topics: ["Espectro electromagnético", "Antenas", "Propagación"] },
  { title: "Fibra Óptica y Redes de Transporte", category: "telecom", level: "advanced", teacher: 1, duration: 24, topics: ["Principios de fibra", "Multiplexación WDM", "Mediciones OTDR"] },
  { title: "Programación de PLC Siemens S7", category: "plc", level: "intermediate", teacher: 4, duration: 28, topics: ["TIA Portal", "Bloques de programa", "Diagnóstico"] },
  { title: "Proyectos con Arduino desde Cero", category: "arduino", level: "beginner", teacher: 7, duration: 16, topics: ["IDE de Arduino", "Sensores y actuadores", "Comunicación serie", "Proyectos prácticos"] },
  { title: "Arduino Avanzado e Internet de las Cosas", category: "arduino", level: "intermediate", teacher: 7, duration: 20, topics: ["WiFi y MQTT", "Sensores inteligentes", "Dashboards"] },
  { title: "Diseño Digital con FPGA y VHDL", category: "fpga", level: "advanced", teacher: 5, duration: 32, topics: ["VHDL", "Síntesis e implementación", "Optimización de timing"] },
  { title: "Aceleración de Algoritmos en FPGA", category: "fpga", level: "advanced", teacher: 5, duration: 30, topics: ["Pipelining", "Procesamiento paralelo", "DSP en FPGA"] },
  { title: "Microcontroladores STM32 en Profundidad", category: "microcontrollers", level: "intermediate", teacher: 3, duration: 28, topics: ["HAL y registros", "DMA", "Timers y PWM", "ADC"] },
  { title: "Programación de PIC con Assembler y C", category: "microcontrollers", level: "beginner", teacher: 7, duration: 18, topics: ["Arquitectura PIC", "Puertos", "Interrupciones"] },
  { title: "IoT End-to-End con ESP32", category: "iot", level: "intermediate", teacher: 6, duration: 24, topics: ["ESP32", "Protocolos IoT", "Cloud", "Seguridad"] },
  { title: "Edge Computing y Sensores Inteligentes", category: "iot", level: "advanced", teacher: 6, duration: 22, topics: ["TinyML", "Procesamiento en el borde", "Optimización de energía"] },
];

const DAY = 24 * 60 * 60 * 1000;
const baseDate = new Date("2026-05-20T10:00:00.000Z").getTime();

export const courses: Course[] = seeds.map((seed, index) => {
  const teacher = teachers[seed.teacher];
  const createdAt = new Date(baseDate - index * 5 * DAY).toISOString();
  const updatedAt = new Date(baseDate - index * 5 * DAY + 2 * DAY).toISOString();
  const lessonsCount = seed.topics.length * 4 + (index % 3);

  return {
    id: `c${index + 1}`,
    slug: slugify(seed.title),
    title: seed.title,
    description: `Dominá ${seed.title.toLowerCase()} con un enfoque práctico y orientado a la industria.`,
    longDescription: `Este curso de ${seed.title} te lleva paso a paso desde los fundamentos hasta aplicaciones reales. A lo largo de ${seed.duration} horas de contenido, combinarás teoría con proyectos prácticos para consolidar tu aprendizaje. Ideal para nivel ${seed.level}.`,
    teacher,
    duration: seed.duration,
    category: seed.category,
    level: seed.level,
    thumbnail: thumb(index + 1),
    objectives: baseObjectives,
    syllabus: buildSyllabus(seed.topics),
    lessonsCount,
    rating: Number((4.3 + ((index * 7) % 7) / 10).toFixed(1)),
    studentsCount: 320 + ((index * 137) % 2400),
    createdAt,
    updatedAt,
  };
});

export const getCourseBySlug = (slug: string): Course | undefined =>
  courses.find((c) => c.slug === slug);

export const getLatestCourses = (count = 3): Course[] =>
  [...courses]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, count);

export const getRelatedCourses = (course: Course, count = 3): Course[] =>
  courses
    .filter((c) => c.id !== course.id && c.category === course.category)
    .slice(0, count);

export const getUniqueTeachers = () => {
  const map = new Map(courses.map((c) => [c.teacher.id, c.teacher]));
  return [...map.values()];
};
