"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import {
  Home,
  GraduationCap,
  Info,
  Mail,
  LayoutDashboard,
  Moon,
  Sun,
  BookOpen,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useRouter } from "@/i18n/navigation";
import { useUiStore } from "@/features/shared/ui-store";
import { courses } from "@/mocks/courses";

const PAGE_ICONS = {
  "/": Home,
  "/courses": GraduationCap,
  "/about": Info,
  "/contact": Mail,
  "/dashboard": LayoutDashboard,
} as const;

export function CommandPalette() {
  const t = useTranslations("command");
  const tNav = useTranslations("nav");
  const open = useUiStore((s) => s.commandOpen);
  const setOpen = useUiStore((s) => s.setCommandOpen);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        useUiStore.getState().toggleCommand();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (path: string) => {
    setOpen(false);
    router.push(path);
  };

  const pages = [
    { path: "/", label: tNav("home") },
    { path: "/courses", label: tNav("courses") },
    { path: "/about", label: tNav("about") },
    { path: "/contact", label: tNav("contact") },
    { path: "/dashboard", label: tNav("dashboard") },
  ] as const;

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder={t("placeholder")} />
      <CommandList>
        <CommandEmpty>{t("empty")}</CommandEmpty>

        <CommandGroup heading={t("pages")}>
          {pages.map((p) => {
            const Icon = PAGE_ICONS[p.path];
            return (
              <CommandItem key={p.path} value={p.label} onSelect={() => go(p.path)}>
                <Icon />
                {p.label}
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandGroup heading={t("courses")}>
          {courses.slice(0, 6).map((c) => (
            <CommandItem
              key={c.id}
              value={c.title}
              onSelect={() => go(`/courses/${c.slug}`)}
            >
              <BookOpen />
              {c.title}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading={t("actions")}>
          <CommandItem
            value="toggle theme"
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              setOpen(false);
            }}
          >
            {resolvedTheme === "dark" ? <Sun /> : <Moon />}
            {t("toggleTheme")}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
