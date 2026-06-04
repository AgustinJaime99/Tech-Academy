"use client";

import Image from "next/image";
import { Clock, BookOpen, BarChart3 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import type { Course, ViewMode } from "@/types";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarRating } from "@/components/common/star-rating";
import { FavoriteButton } from "./favorite-button";
import { formatDate, formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
  view?: ViewMode;
  index?: number;
}

export function CourseCard({ course, view = "grid", index = 0 }: CourseCardProps) {
  const t = useTranslations("courses");
  const tCat = useTranslations("categories");
  const tLevel = useTranslations("levels");
  const tDetail = useTranslations("courseDetail");
  const locale = useLocale();

  const href = `/courses/${course.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary/30",
        view === "list" && "sm:flex",
      )}
    >
      <Link
        href={href}
        className={cn(
          "relative block overflow-hidden",
          view === "list" ? "sm:w-72 sm:shrink-0" : "",
        )}
      >
        <div className={cn("relative", view === "list" ? "h-44 sm:h-full" : "h-48")}>
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
        <Badge variant="glass" className="absolute left-3 top-3">
          {tCat(course.category)}
        </Badge>
      </Link>

      <FavoriteButton courseId={course.id} className="absolute right-3 top-3" />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="accent" className="capitalize">
            {tLevel(course.level)}
          </Badge>
          <StarRating rating={course.rating} />
        </div>

        <Link href={href}>
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
            {course.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {course.description}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <Avatar className="size-7">
            <AvatarImage src={course.teacher.avatar} alt={course.teacher.name} />
            <AvatarFallback>{course.teacher.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">
            {t("by")} {course.teacher.name}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" /> {course.duration}h
          </span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="size-3.5" /> {course.lessonsCount}{" "}
            {tDetail("lessons")}
          </span>
          <span className="inline-flex items-center gap-1">
            <BarChart3 className="size-3.5" /> {formatNumber(course.studentsCount, locale)}
          </span>
          <span className="ml-auto">{formatDate(course.createdAt, locale)}</span>
        </div>
      </div>
    </motion.article>
  );
}
