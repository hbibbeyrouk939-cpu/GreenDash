# GreenDash — Smart Home & Green IT Eco-Dashboard

Portfolio-grade frontend application built with **React 19.3 + Vite + TypeScript**, combining smart home device management with real-time carbon footprint monitoring and Green IT session auditing.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build & Deploy (Vercel / GitHub)

```bash
npm run typecheck
npm run build
npm run preview
```

`vercel.json` is pre-configured with SPA route rewrites, immutable asset caching, and security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Key Capabilities

- **Bilingual RTL / LTR:** Instant Arabic (`dir="rtl"`, IBM Plex Sans Arabic) and French (`dir="ltr"`, Plus Jakarta Sans + JetBrains Mono `tabular-nums`) switching with preserved filter state.
- **3 Display Modes:** Dark Mode (default `#090D0B` / `#111815` + `#10B981`), Light Mode (`#F7FAF8` / `#FFFFFF`, WCAG 2.2 AA), and persistent **Low-Carbon Mode** (disables transitions, shadows, gradients, periodic polling, and simplifies charts).
- **4 Routes with Route-Level Code Splitting:** `/` (Overview), `/devices` (CRUD + Undo + Shared Element Detail), `/eco-audit` (Green IT session metrics + 120+ `content-visibility: auto` history rows), and `/settings` (preferences, JSON export, LocalStorage reset).
- **Accessibility (WCAG 2.2 AA):** Semantic landmarks, Skip link, `44×44px` touch targets, `aria-live="polite"` toasts, full keyboard support (`Tab`/`Enter`/`Space`/`Escape`), and `prefers-reduced-motion`.
