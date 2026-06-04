"use client";

import { Heart, History } from "lucide-react";
import { useTranslations } from "next-intl";
import { useUserStore } from "@/features/shared/user-store";
import { getCoursesByIds } from "@/services/courses.service";
import { useMounted } from "@/hooks/use-mounted";
import { CourseCard } from "@/components/courses/course-card";
import { EmptyState } from "@/components/common/empty-state";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CourseGridSkeleton } from "@/components/courses/course-card-skeleton";

export default function DashboardCoursesPage() {
  const t = useTranslations("dashboard");
  const mounted = useMounted();
  const favorites = useUserStore((s) => s.favorites);
  const history = useUserStore((s) => s.history);

  if (!mounted) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">{t("nav.courses")}</h1>
        <CourseGridSkeleton count={3} />
      </div>
    );
  }

  const favCourses = getCoursesByIds(favorites);
  // Preserve recency order for history.
  const histMap = new Map(getCoursesByIds(history).map((c) => [c.id, c]));
  const histCourses = history.map((id) => histMap.get(id)).filter(Boolean);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t("nav.courses")}</h1>

      <Tabs defaultValue="favorites">
        <TabsList>
          <TabsTrigger value="favorites">
            <Heart className="size-4" /> {t("favorites")}
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="size-4" /> {t("viewHistory")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="favorites">
          {favCourses.length === 0 ? (
            <EmptyState title={t("noFavorites")} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favCourses.map((c, i) => (
                <CourseCard key={c.id} course={c} index={i} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="history">
          {histCourses.length === 0 ? (
            <EmptyState title={t("noHistory")} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {histCourses.map((c, i) => (
                <CourseCard key={c!.id} course={c!} index={i} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
