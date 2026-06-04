"use client";

import { useEffect } from "react";
import { useUserStore } from "@/features/shared/user-store";

/** Records a course visit into the (persisted) viewing history. */
export function HistoryTracker({ courseId }: { courseId: string }) {
  const addToHistory = useUserStore((s) => s.addToHistory);

  useEffect(() => {
    addToHistory(courseId);
  }, [courseId, addToHistory]);

  return null;
}
