"use client";

import { Monitor, Award, Download, Users, MessagesSquare } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/common/section-heading";
import { Stagger, StaggerItem } from "@/components/common/motion";

export function BenefitsSection() {
  const t = useTranslations("home.benefits");

  const items = [
    { icon: Monitor, key: "online" },
    { icon: Award, key: "certificate" },
    { icon: Download, key: "material" },
    { icon: Users, key: "teachers" },
    { icon: MessagesSquare, key: "community" },
  ] as const;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={t("badge")} title={t("title")} subtitle={t("subtitle")} />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.key}>
              <div className="flex h-full flex-col gap-3 rounded-xl border bg-card p-6 transition-colors hover:border-primary/30">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                  <item.icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold">{t(`${item.key}.title`)}</h3>
                <p className="text-sm text-muted-foreground">{t(`${item.key}.desc`)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
