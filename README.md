# Tech Academy — Plataforma de Cursos de Electrónica e Ingeniería

Plataforma web moderna de cursos online (electrónica, robótica, telecomunicaciones, ingeniería) construida como producto SaaS profesional.

## Stack

- **Next.js 15.5** (App Router) — *ver nota sobre Next 16 abajo*
- **TypeScript** (strict)
- **Tailwind CSS v4** + tokens OKLCH (light/dark)
- **Shadcn/UI** (componentes en `src/components/ui`)
- **Framer Motion** (animaciones)
- **React Hook Form + Zod** (formularios + validación)
- **Zustand** (favoritos / historial / UI)
- **next-intl** (i18n con routing `[locale]`, ES/EN)
- **Lucide Icons**, **sonner** (toasts), **cmdk** (command palette)

## Scripts

```bash
pnpm install      # instala dependencias
pnpm dev          # servidor de desarrollo (http://localhost:3000)
pnpm build        # build de producción
pnpm start        # sirve el build
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
```

## Credenciales demo

- Usuario: `admin`
- Contraseña: `1234`

La sesión se guarda en `localStorage` (+ cookie espejo para que el middleware proteja `/dashboard`). No hay backend.

## Arquitectura

<img width="8035" height="4690" alt="Next js 15 Auth and Data-2026-06-04-194937" src="https://github.com/user-attachments/assets/c5b59a4e-33e0-4b5a-95f5-be91019f425b" />


```
src/
  app/                # App Router
    [locale]/         # todas las rutas localizadas (es/en)
      page.tsx              # Home
      courses/              # Catálogo + detalle [slug]
      dashboard/            # Panel protegido (layout + 4 secciones)
      about/ contact/ login/
      layout.tsx  error.tsx  not-found.tsx
    layout.tsx        # shell raíz (mínimo)
    sitemap.ts  robots.ts
  components/
    ui/               # primitivos shadcn (button, card, select, dialog…)
    common/           # motion, counters, scroll, theme/lang toggles…
    layout/           # header, footer, providers, command-palette
    home/ courses/ dashboard/ forms/
  features/           # lógica por dominio (auth, courses, shared stores)
  services/           # capa de datos pura (courses, auth) — fácil de cambiar a API real
  hooks/              # useDebounce, useMounted, useScrollProgress
  mocks/              # 32 cursos, profesores, testimonios, stats
  types/  constants/  lib/  i18n/
```

### Principios aplicados

- **Separación de responsabilidades**: `services/` no conoce React; los componentes no contienen lógica de filtrado/orden.
- **DRY**: `CourseCard`, `SectionHeading`, primitivos UI reutilizados en toda la app.
- **Mock desacoplado**: `services/courses.service.ts` es la única capa que toca los datos. Reemplazar mocks por `fetch` no requiere tocar la UI.
- **Filtros en URL**: el catálogo serializa búsqueda/categoría/nivel/orden/página al query string (compartible y persistente).

## Funcionalidades

- Home: hero animado, contadores, últimos cursos, categorías, beneficios, testimonios, FAQ, CTA, newsletter.
- Catálogo: búsqueda con debounce, filtros (categoría/profesor/nivel), orden, paginación (9/pág), vista grid/lista.
- Detalle de curso: banner, instructor, objetivos, temario, cursos relacionados, registro en historial.
- Auth mock + dashboard protegido (inicio, cursos con favoritos/historial, perfil, configuración).
- i18n ES/EN con selector, dark mode persistente, command palette (Ctrl/Cmd+K), scroll progress, scroll-to-top, skeletons, empty/error states, breadcrumbs, toasts.
- SEO: Metadata API, Open Graph, sitemap, robots, JSON-LD.

## Nota sobre Next.js 16

El pedido especificaba Next 16. Al momento de generar el proyecto Next 16 no estaba como release estable para garantizar un build reproducible, así que se usó **Next 15.5** (mismo App Router y paradigma async params/`generateStaticParams`). Migrar es directo:

```bash
pnpm add next@latest eslint-config-next@latest
```

No se usó ninguna API removida en 16; el código ya emplea `params: Promise<…>` (async) y `setRequestLocale`.

## Imágenes

Se usan hosts remotos de demo (`picsum.photos`, `i.pravatar.cc`) ya configurados en `next.config.ts` → `images.remotePatterns`.
