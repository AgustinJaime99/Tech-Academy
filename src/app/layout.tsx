import type { ReactNode } from "react";

// Root layout is intentionally minimal: the real <html>/<body> live in
// app/[locale]/layout.tsx so next-intl can set the correct lang attribute.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
