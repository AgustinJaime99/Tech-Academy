"use client";

import { GraduationCap, Users, UserCheck, Award } from "lucide-react";
import { useTranslations } from "next-intl";
import { AnimatedCounter } from "@/components/common/animated-counter";
import { Stagger, StaggerItem } from "@/components/common/motion";
import { siteStats } from "@/mocks/data";

export function StatsSection() {
  const t = useTranslations("home.stats");

  const items = [
    { icon: GraduationCap, value: siteStats.courses, label: t("courses"), suffix: "+" },
    { icon: Users, value: siteStats.students, label: t("students"), suffix: "+" },
    { icon: UserCheck, value: siteStats.teachers, label: t("teachers"), suffix: "" },
    { icon: Award, value: siteStats.certifications, label: t("certifications"), suffix: "+" },
  ];

  return (
    <section className="border-y bg-muted/20 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Stagger className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem key={item.label}>
              <div className="flex flex-col items-center gap-2 text-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-6" />
                </span>
                <AnimatedCounter
                  value={item.value}
                  suffix={item.suffix}
                  className="text-3xl font-bold sm:text-4xl"
                />
                <span className="text-sm text-muted-foreground">{item.label}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
