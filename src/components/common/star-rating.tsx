import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  className,
  showValue = true,
}: {
  rating: number;
  className?: string;
  showValue?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
      {showValue && <span className="text-sm font-medium">{rating.toFixed(1)}</span>}
    </span>
  );
}
