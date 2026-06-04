import { Home } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("errors");

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-bold">{t("notFoundTitle")}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{t("notFoundText")}</p>
      <Button asChild variant="gradient" className="mt-8">
        <Link href="/">
          <Home className="size-4" /> {t("goHome")}
        </Link>
      </Button>
    </div>
  );
}
