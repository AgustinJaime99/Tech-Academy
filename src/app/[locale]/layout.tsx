import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Providers } from "@/components/layout/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/common/scroll-progress";
import { ScrollToTop } from "@/components/common/scroll-to-top";
import { SITE } from "@/constants";
import "../globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "TechAcademy — Cursos de Electrónica e Ingeniería",
    template: "%s — TechAcademy",
  },
  description:
    "Plataforma de cursos online de electrónica, robótica, telecomunicaciones e ingeniería.",
  keywords: ["electrónica", "robótica", "ingeniería", "cursos online", "arduino", "PLC"],
  openGraph: {
    type: "website",
    siteName: "TechAcademy",
    title: "TechAcademy",
    description:
      "Formando los profesionales de la electrónica del futuro.",
  },
  twitter: { card: "summary_large_image" },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} suppressHydrationWarning className={geist.variable}>
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider>
          <Providers>
            <ScrollProgress />
            <Header />
            <main className="min-h-[60vh]">{children}</main>
            <Footer />
            <ScrollToTop />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
