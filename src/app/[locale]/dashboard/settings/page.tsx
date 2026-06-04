"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const t = useTranslations("dashboard.settings");
  const tCommon = useTranslations("common");
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const themes = [
    { key: "light", icon: Sun, label: tCommon("light") },
    { key: "dark", icon: Moon, label: tCommon("dark") },
    { key: "system", icon: Monitor, label: tCommon("system") },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <Card>
        <CardHeader>
          <CardTitle>{t("appearance")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {themes.map((th) => (
            <Button
              key={th.key}
              variant={mounted && theme === th.key ? "default" : "outline"}
              onClick={() => setTheme(th.key)}
              className={cn("gap-2")}
            >
              <th.icon className="size-4" /> {th.label}
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("language")}</CardTitle>
        </CardHeader>
        <CardContent>
          <LanguageSwitcher />
        </CardContent>
      </Card>
    </div>
  );
}
