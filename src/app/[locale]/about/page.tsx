import Image from "next/image";
import type { Metadata } from "next";
import { Target, Eye, Check } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/motion";
import { Card, CardContent } from "@/components/ui/card";
import { teachers } from "@/mocks/teachers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tNav = await getTranslations("nav");

  const values = t.raw("valuesList") as string[];
  const milestones = t.raw("milestones") as {
    year: string;
    title: string;
    desc: string;
  }[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: tNav("home"), href: "/" }, { label: tNav("about") }]}
      />

      <header className="mt-8 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">{t("title")}</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* History */}
      <section className="mt-14 grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-2xl font-bold">{t("history")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {t("historyText")}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80">
            <Image
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=600&fit=crop"
              alt=""
              fill
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Mission / Vision */}
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {[
          { icon: Target, title: t("mission"), text: t("missionText") },
          { icon: Eye, title: t("vision"), text: t("visionText") },
        ].map((item) => (
          <Card key={item.title}>
            <CardContent className="p-7">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Values */}
      <section className="mt-16">
        <SectionHeading title={t("values")} align="left" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {values.map((v) => (
            <div
              key={v}
              className="flex items-center gap-3 rounded-xl border bg-card p-4"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Check className="size-4" />
              </span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-20">
        <SectionHeading title={t("timeline")} />
        <div className="relative mt-12 space-y-8 before:absolute before:left-4 before:top-2 before:h-full before:w-px before:bg-border sm:before:left-1/2">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 0.05}>
              <div
                className={`relative flex flex-col gap-2 pl-12 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:ml-auto sm:pl-12"
                }`}
              >
                <span
                  className={`absolute left-2.5 top-1.5 size-3 rounded-full bg-primary ring-4 ring-background sm:left-auto ${
                    i % 2 === 0 ? "sm:-right-1.5" : "sm:-left-1.5"
                  }`}
                />
                <span className="text-sm font-bold text-primary">{m.year}</span>
                <h3 className="text-lg font-semibold">{m.title}</h3>
                <p className="text-sm text-muted-foreground">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="mt-20">
        <SectionHeading title={t("team")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.slice(0, 4).map((teacher) => (
            <Card key={teacher.id} className="overflow-hidden text-center">
              <div className="relative mx-auto mt-6 size-24 overflow-hidden rounded-full">
                <Image
                  src={teacher.avatar}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="pt-4">
                <h3 className="font-semibold">{teacher.name}</h3>
                <p className="text-sm text-muted-foreground">{teacher.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
