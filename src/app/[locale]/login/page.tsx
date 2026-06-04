import { Suspense } from "react";
import type { Metadata } from "next";
import { CircuitBoard } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = { title: "Login" };

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("auth");

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-16">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute left-1/4 top-10 size-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-10 right-1/4 size-72 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="glass rounded-2xl p-8 shadow-xl">
          <Link href="/" className="mb-6 flex items-center justify-center gap-2 font-bold">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
              <CircuitBoard className="size-5" />
            </span>
            <span className="text-lg">TechAcademy</span>
          </Link>

          <h1 className="text-center text-2xl font-bold">{t("loginTitle")}</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {t("loginSubtitle")}
          </p>

          <div className="mt-8">
            <Suspense>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
