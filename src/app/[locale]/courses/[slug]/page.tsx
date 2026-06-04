import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  BookOpen,
  BarChart3,
  Calendar,
  Layers,
  Users,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { courses, getCourseBySlug, getRelatedCourses } from "@/mocks/courses";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarRating } from "@/components/common/star-rating";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Reveal } from "@/components/common/motion";
import { CourseCard } from "@/components/courses/course-card";
import { FavoriteButton } from "@/components/courses/favorite-button";
import { HistoryTracker } from "@/components/courses/history-tracker";
import { formatDate, formatNumber } from "@/lib/utils";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.description,
    openGraph: { images: [course.thumbnail], title: course.title },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const t = await getTranslations("courseDetail");
  const tCat = await getTranslations("categories");
  const tLevel = await getTranslations("levels");
  const tNav = await getTranslations("nav");
  const related = getRelatedCourses(course, 3);

  const meta = [
    { icon: Clock, label: t("duration"), value: `${course.duration}h` },
    { icon: BookOpen, label: t("lessons"), value: String(course.lessonsCount) },
    { icon: BarChart3, label: t("level"), value: tLevel(course.level) },
    {
      icon: Calendar,
      label: t("published"),
      value: formatDate(course.createdAt, locale),
    },
  ];

  return (
    <article>
      <HistoryTracker courseId={course.id} />

      {/* Banner */}
      <header className="relative overflow-hidden border-b">
        <div className="absolute inset-0">
          <Image
            src={course.thumbnail}
            alt=""
            fill
            priority
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: tNav("home"), href: "/" },
              { label: tNav("courses"), href: "/courses" },
              { label: course.title },
            ]}
          />
          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{tCat(course.category)}</Badge>
                <Badge variant="accent">{tLevel(course.level)}</Badge>
                <StarRating rating={course.rating} />
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="size-4" />
                  {formatNumber(course.studentsCount, locale)}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                {course.description}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar className="size-11">
                  <AvatarImage src={course.teacher.avatar} alt={course.teacher.name} />
                  <AvatarFallback>{course.teacher.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{course.teacher.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {course.teacher.role}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky enroll card */}
            <aside className="lg:col-span-1">
              <div className="glass sticky top-24 rounded-2xl p-6 shadow-lg">
                <div className="relative mb-4 h-40 overflow-hidden rounded-xl">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <Button variant="gradient" size="lg" className="w-full">
                  {t("enroll")}
                </Button>
                <div className="mt-4 flex items-center justify-between">
                  <FavoriteButton courseId={course.id} className="static" />
                  <span className="text-sm text-muted-foreground">
                    {course.lessonsCount} {t("lessons")}
                  </span>
                </div>
                <Separator className="my-4" />
                <ul className="space-y-3 text-sm">
                  {meta.map((m) => (
                    <li key={m.label} className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-muted-foreground">
                        <m.icon className="size-4" /> {m.label}
                      </span>
                      <span className="font-medium">{m.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            <section>
              <h2 className="text-2xl font-bold">{t("overview")}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {course.longDescription}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("objectives")}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm">{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold">{t("syllabus")}</h2>
              <div className="mt-4 space-y-3">
                {course.syllabus.map((mod, i) => (
                  <div key={i} className="rounded-xl border bg-card p-5">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <Layers className="size-4 text-primary" />
                      {t("module")} {i + 1}: {mod.title}
                    </h3>
                    <ul className="mt-3 space-y-2 pl-6">
                      {mod.lessons.map((lesson, j) => (
                        <li
                          key={j}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <span className="size-1.5 rounded-full bg-primary/50" />
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-lg font-semibold">{t("instructor")}</h2>
              <div className="mt-4 flex items-center gap-3">
                <Avatar className="size-14">
                  <AvatarImage src={course.teacher.avatar} alt={course.teacher.name} />
                  <AvatarFallback>{course.teacher.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{course.teacher.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {course.teacher.role}
                  </div>
                </div>
              </div>
              {course.teacher.bio && (
                <p className="mt-4 text-sm text-muted-foreground">
                  {course.teacher.bio}
                </p>
              )}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t("related")}</h2>
              <Button asChild variant="ghost" size="sm">
                <Link href="/courses">{tNav("courses")}</Link>
              </Button>
            </div>
            <Reveal className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c, i) => (
                <CourseCard key={c.id} course={c} index={i} />
              ))}
            </Reveal>
          </section>
        )}
      </div>
    </article>
  );
}
