"use client";

import { CheckCircle2, Award, BookPlus, Heart } from "lucide-react";
import { useLocale } from "next-intl";
import type { ActivityItem } from "@/types";
import { formatDate } from "@/lib/utils";

const ICONS = {
  completed: CheckCircle2,
  certificate: Award,
  enrolled: BookPlus,
  favorite: Heart,
} as const;

export function ActivityList({ items }: { items: ActivityItem[] }) {
  const locale = useLocale();

  return (
    <ul className="space-y-4">
      {items.map((item) => {
        const Icon = ICONS[item.type];
        return (
          <li key={item.id} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-muted text-primary">
              <Icon className="size-4" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">{item.courseTitle}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(item.date, locale)}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
