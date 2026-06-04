"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useUserStore } from "@/features/shared/user-store";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  courseId,
  className,
}: {
  courseId: string;
  className?: string;
}) {
  const t = useTranslations("courses");
  const mounted = useMounted();
  const favorites = useUserStore((s) => s.favorites);
  const toggleFavorite = useUserStore((s) => s.toggleFavorite);
  const active = mounted && favorites.includes(courseId);

  return (
    <button
      type="button"
      aria-label={active ? t("removeFavorite") : t("addFavorite")}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(courseId);
      }}
      className={cn(
        "flex size-9 items-center justify-center rounded-full glass transition-transform hover:scale-110",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-4 transition-colors",
          active ? "fill-rose-500 text-rose-500" : "text-foreground",
        )}
      />
    </button>
  );
}
