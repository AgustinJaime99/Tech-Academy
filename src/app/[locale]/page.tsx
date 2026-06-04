import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { StatsSection } from "@/components/home/stats-section";
import { LatestCourses } from "@/components/home/latest-courses";
import { CategoriesSection } from "@/components/home/categories-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";
import { OrganizationJsonLd } from "@/components/common/json-ld";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <StatsSection />
      <LatestCourses />
      <CategoriesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
