import { setRequestLocale } from "next-intl/server";
import { AuthGuard } from "@/features/auth/auth-guard";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <AuthGuard>
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl">
        <DashboardSidebar />
        <div className="flex-1 p-6 lg:p-8">{children}</div>
      </div>
    </AuthGuard>
  );
}
