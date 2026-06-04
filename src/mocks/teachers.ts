import type { Teacher } from "@/types";

const avatar = (seed: string) =>
  `https://i.pravatar.cc/200?u=${encodeURIComponent(seed)}`;

export const teachers: Teacher[] = [
  { id: "t1", name: "Dra. Laura Méndez", role: "PhD en Electrónica", avatar: avatar("laura"), bio: "Especialista en diseño de circuitos analógicos con 15 años de experiencia." },
  { id: "t2", name: "Ing. Diego Ramírez", role: "Ingeniero en Telecomunicaciones", avatar: avatar("diego"), bio: "Lidera proyectos de redes 5G e infraestructura de comunicaciones." },
  { id: "t3", name: "Ing. Sofía Castro", role: "Especialista en Robótica", avatar: avatar("sofia"), bio: "Investigadora en robótica móvil y visión artificial." },
  { id: "t4", name: "Ing. Martín Ortega", role: "Arquitecto de Sistemas Embebidos", avatar: avatar("martin"), bio: "Desarrollador de firmware para dispositivos críticos." },
  { id: "t5", name: "Ing. Valentina Ruiz", role: "Ingeniera de Automatización", avatar: avatar("valentina"), bio: "Experta en PLC y control industrial." },
  { id: "t6", name: "Ing. Pablo Herrera", role: "Diseñador FPGA", avatar: avatar("pablo"), bio: "Diseño digital de alto rendimiento con VHDL y Verilog." },
  { id: "t7", name: "Ing. Camila Flores", role: "Especialista en IoT", avatar: avatar("camila"), bio: "Arquitecta de soluciones IoT y edge computing." },
  { id: "t8", name: "Ing. Andrés Soto", role: "Instructor de Arduino", avatar: avatar("andres"), bio: "Apasionado por la electrónica educativa y los makers." },
];
