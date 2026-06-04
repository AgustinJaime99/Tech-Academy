import {
  Activity,
  Antenna,
  Binary,
  Bot,
  CircuitBoard,
  Cpu,
  Factory,
  Grid3x3,
  type LucideIcon,
  MemoryStick,
  Microchip,
  RadioTower,
  SlidersHorizontal,
  Wifi,
  Zap,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Activity,
  Binary,
  RadioTower,
  Bot,
  Cpu,
  Factory,
  Zap,
  CircuitBoard,
  Antenna,
  SlidersHorizontal,
  Microchip,
  Grid3x3,
  MemoryStick,
  Wifi,
};

export function CategoryIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Cpu;
  return <Icon className={className} aria-hidden />;
}
