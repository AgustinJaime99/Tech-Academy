"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/common/section-heading";
import { CategoryIcon } from "@/components/common/category-icon";
import { Stagger, StaggerItem } from "@/components/common/motion";
import { CATEGORIES, FEATURED_CATEGORY_IDS } from "@/constants";
import { cn } from "@/lib/utils";

export function CategoriesSection() {
  const t = useTranslations("home.categories");
  const tCat = useTranslations("categories");

  const featured = CATEGORIES.filter((c) =>
    FEATURED_CATEGORY_IDS.includes(c.id as (typeof FEATURED_CATEGORY_IDS)[number]),
  );

  return (
    <section className="bg-muted/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading badge={t("badge")} title={t("title")} subtitle={t("subtitle")} />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/courses?category=${cat.id}`}
                className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-xl border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary/30"
              >
                <span
                  className={cn(
                    "flex size-14 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md",
                    cat.color,
                  )}
                >
                  <CategoryIcon name={cat.icon} className="size-7" />
                </span>
                <div>
                  <h3 className="flex items-center gap-1 text-lg font-semibold">
                    {tCat(cat.labelKey)}
                    <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                </div>
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100",
                    cat.color,
                  )}
                />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
