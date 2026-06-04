import Link from "next/link";

// Root fallback for paths outside the [locale] segment.
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body
        style={{
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          gap: "0.75rem",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>404</h1>
        <p>Page not found.</p>
        <Link href="/es" style={{ color: "#3b6cff" }}>
          Go home
        </Link>
      </body>
    </html>
  );
}
