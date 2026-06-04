"use client";

import { RotateCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("errors");

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold">{t("genericTitle")}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{t("genericText")}</p>
      <Button onClick={reset} variant="gradient" className="mt-8">
        <RotateCw className="size-4" /> {t("retry")}
      </Button>
    </div>
  );
}
