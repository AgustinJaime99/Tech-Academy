"use client";

import { GraduationCap, Loader, CheckCircle2, Award } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/features/auth/auth-context";
import { dashboardStats, recentActivity } from "@/mocks/data";
import { getLatestCourses } from "@/mocks/courses";
import { StatCard } from "@/components/dashboard/stat-card";
import { ActivityList } from "@/components/dashboard/activity-list";
import { CourseCard } from "@/components/courses/course-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardHome() {
  const t = useTranslations("dashboard");
  const { user } = useAuth();
  const latest = getLatestCourses(3);

  const stats = [
    { icon: GraduationCap, label: t("totalCourses"), value: dashboardStats.totalCourses },
    { icon: Loader, label: t("inProgress"), value: dashboardStats.inProgress },
    { icon: CheckCircle2, label: t("completed"), value: dashboardStats.completed },
    { icon: Award, label: t("certificates"), value: dashboardStats.certificates },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="text-muted-foreground">
          {t("welcome")}, {user?.name} 👋
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={s.icon} label={s.label} value={s.value} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold">{t("recentCourses")}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {latest.slice(0, 2).map((c, i) => (
              <CourseCard key={c.id} course={c} index={i} />
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("recentActivity")}</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityList items={recentActivity} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
