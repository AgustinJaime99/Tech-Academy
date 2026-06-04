"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/common/section-heading";
import { Stagger, StaggerItem } from "@/components/common/motion";
import { testimonials } from "@/mocks/data";

export function TestimonialsSection() {
  const t = useTranslations("home.testimonials");

  return (
    <section className="bg-muted/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={t("badge")} title={t("title")} />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="flex h-full flex-col gap-4 rounded-xl border bg-card p-6">
                <Quote className="size-7 text-primary/40" />
                <blockquote className="flex-1 text-sm text-foreground/90">
                  {item.content}
                </blockquote>
                <div className="flex gap-0.5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <figcaption className="flex items-center gap-3 border-t pt-4">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold">{item.name}</div>
                    <div className="text-xs text-muted-foreground">{item.role}</div>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
