"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { range } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const t = useTranslations("common");
  if (totalPages <= 1) return null;

  // Compact window of pages around current.
  const window = 1;
  const start = Math.max(1, page - window);
  const end = Math.min(totalPages, page + window);
  const pages = range(start, end);

  return (
    <nav
      className="mt-12 flex items-center justify-center gap-1.5"
      aria-label="Pagination"
    >
      <Button
        variant="outline"
        size="icon"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label={t("previous")}
      >
        <ChevronLeft className="size-4" />
      </Button>

      {start > 1 && (
        <>
          <PageButton n={1} active={page === 1} onClick={onChange} />
          {start > 2 && <span className="px-1 text-muted-foreground">…</span>}
        </>
      )}

      {pages.map((n) => (
        <PageButton key={n} n={n} active={n === page} onClick={onChange} />
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && (
            <span className="px-1 text-muted-foreground">…</span>
          )}
          <PageButton
            n={totalPages}
            active={page === totalPages}
            onClick={onChange}
          />
        </>
      )}

      <Button
        variant="outline"
        size="icon"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label={t("next")}
      >
        <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
}

function PageButton({
  n,
  active,
  onClick,
}: {
  n: number;
  active: boolean;
  onClick: (n: number) => void;
}) {
  return (
    <Button
      variant={active ? "default" : "outline"}
      size="icon"
      onClick={() => onClick(n)}
      aria-current={active ? "page" : undefined}
      className={cn(active && "pointer-events-none")}
    >
      {n}
    </Button>
  );
}
