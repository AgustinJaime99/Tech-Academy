"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@/features/auth/auth-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function ProfilePage() {
  const t = useTranslations("dashboard.profile");
  const { user } = useAuth();
  if (!user) return null;

  const fields = [
    { label: t("name"), value: user.name },
    { label: t("email"), value: user.email },
    { label: t("role"), value: user.role },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{user.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{user.role}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.label} className="space-y-2">
              <Label>{f.label}</Label>
              <Input value={f.value} readOnly />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
