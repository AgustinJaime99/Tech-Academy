import type { MetadataRoute } from "next";
import { SITE } from "@/constants";
import { routing } from "@/i18n/routing";
import { courses } from "@/mocks/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/courses", "/about", "/contact", "/login"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: path === "" ? 1 : 0.7,
      });
    }
    for (const course of courses) {
      entries.push({
        url: `${SITE.url}/${locale}/courses/${course.slug}`,
        lastModified: new Date(course.updatedAt),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
