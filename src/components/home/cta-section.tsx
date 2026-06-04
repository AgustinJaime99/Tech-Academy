"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/motion";

export function CtaSection() {
  const t = useTranslations("home.cta");

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent px-8 py-16 text-center text-white shadow-xl sm:px-16">
            <div className="absolute -left-10 -top-10 size-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-10 -right-10 size-56 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <h2 className="text-3xl font-bold sm:text-4xl">{t("title")}</h2>
              <p className="mx-auto mt-4 max-w-xl text-white/90">{t("subtitle")}</p>
              <Button
                asChild
                size="lg"
                className="mt-8 bg-white text-primary hover:bg-white/90"
              >
                <Link href="/login">
                  {t("button")} <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
