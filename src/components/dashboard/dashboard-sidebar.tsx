"use client";

import {
  LayoutDashboard,
  GraduationCap,
  User,
  Settings,
  LogOut,
  CircuitBoard,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useAuth } from "@/features/auth/auth-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ITEMS: {
  href: string;
  key: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}[] = [
  { href: "/dashboard", key: "home", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/courses", key: "courses", icon: GraduationCap },
  { href: "/dashboard/profile", key: "profile", icon: User },
  { href: "/dashboard/settings", key: "settings", icon: Settings },
];

export function DashboardSidebar() {
  const t = useTranslations("dashboard.nav");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-card/40 lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2 border-b px-6 font-bold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
          <CircuitBoard className="size-4" />
        </span>
        TechAcademy
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive(item.href, item.exact)
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon className="size-5" />
            {t(item.key)}
          </Link>
        ))}
      </nav>

      <div className="border-t p-4">
        {user && (
          <div className="mb-3 flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">{user.name}</div>
              <div className="truncate text-xs text-muted-foreground">
                {user.email}
              </div>
            </div>
          </div>
        )}
        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start"
          onClick={handleLogout}
        >
          <LogOut className="size-4" /> {tNav("logout")}
        </Button>
      </div>
    </aside>
  );
}
