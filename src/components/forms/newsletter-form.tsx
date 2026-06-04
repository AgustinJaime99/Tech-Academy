"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  newsletterSchema,
  type NewsletterValues,
} from "@/features/shared/schemas";

export function NewsletterForm() {
  const t = useTranslations("home.newsletter");
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (values: NewsletterValues) => {
    // Mock submit — simulate network latency.
    await new Promise((r) => setTimeout(r, 600));
    toast.success(t("success"), { description: values.email });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <Input
        type="email"
        placeholder={t("placeholder")}
        aria-label="Email"
        {...register("email")}
      />
      <Button type="submit" size="icon" disabled={isSubmitting} aria-label={t("button")}>
        <Send className="size-4" />
      </Button>
    </form>
  );
}
