# Copilot Instructions for porto-web

## Project snapshot
- This is a single-page portfolio built with Next.js App Router (Next 15) + React 19 + TypeScript + Tailwind CSS v4.
- Main composition is in `src/app/page.tsx`, rendered as section blocks: Navbar → Hero → Work → Experience → Stack → Education → Footer.
- Global metadata/layout is in `src/app/layout.tsx`.

## Architecture and data flow (important)
- Treat `src/lib/data.ts` as the single source of truth for portfolio content.
- UI sections are mostly presentational and map arrays from `data.ts` (`projects`, `experiences`, `techStack`, `education`, `certifications`, `publications`).
- Prefer updating data in `data.ts` over hardcoding copy in components.
- Keep `projects` flexible: `src/components/WorkSection.tsx` now renders dynamically based on array length.

## Server/client boundaries
- Default to Server Components.
- Use `"use client"` only when needed for hooks/browser APIs (example: `src/components/Navbar.tsx` uses `useState` + `useEffect` for scroll/menu behavior).

## Styling conventions used in this repo
- Tailwind v4 is configured via `@import "tailwindcss"` and `@theme` tokens in `src/app/globals.css`.
- Use existing semantic tokens (`primary`, `background-dark`, `neutral-dark`, `divider`) instead of introducing new arbitrary palette values.
- Design language is minimal Swiss editorial: uppercase labels, tight tracking, border/divider structure, low-noise hover effects.
- Reuse helper classes from `globals.css` such as `.grid-guide` and `.bg-number` for layout rhythm.

## Next.js / assets integration points
- Remote images must be allowed in `next.config.ts` (`images.remotePatterns` currently allows `lh3.googleusercontent.com`).
- If adding another host for `next/image`, update `next.config.ts` first.
- Import via alias `@/*` (configured in `tsconfig.json`), not long relative paths.

## Build, lint, and local workflow
- **Install deps (sekali / saat dependency berubah):** `bun i`
- **Run dev lokal (hot reload):** `bun run dev`
- **Lint check:** `bun run lint`
- **Production build check (wajib sebelum deploy):** `bun run build`

### Build & run flow (local)
1. Install dependency: `bun i`
2. Jalankan development server: `bun run dev`
3. Verifikasi tidak ada error lint: `bun run lint`
4. Verifikasi build produksi: `bun run build`

### Build & run flow (production-like local)
1. Build app: `bun run build`
2. Jalankan mode production: `bun run start`
3. Cek endpoint lokal (default Next.js): `http://localhost:3000`

## Deployment workflow used on this VPS
- `next.config.ts` uses `output: "standalone"`.
- After `bun run build`, copy runtime assets:
  - `cp -r .next/static .next/standalone/.next/static`
  - `cp -r public .next/standalone/public` (if `public` exists)
- App runs via systemd service `porto-web` on port `8080`, typically behind nginx for `bevansatria.my.id`.

### Deploy flow (VPS yang sedang dipakai)
1. Build terbaru di repo: `bun run build`
2. Copy static/runtime assets:
   - `cp -r .next/static .next/standalone/.next/static`
   - `cp -r public .next/standalone/public` (skip jika folder tidak ada)
3. Restart service app: `sudo systemctl restart porto-web`
4. Cek status service: `sudo systemctl status porto-web --no-pager`
5. Cek health domain: `curl -I https://bevansatria.my.id`

### Operasional deploy (systemd + nginx)
- Service name: `porto-web`
- Service file: `/etc/systemd/system/porto-web.service`
- App bind: `127.0.0.1:8080`
- Nginx reverse proxy site: `/etc/nginx/sites-available/portfolio`
- Reload nginx setelah perubahan config: `sudo nginx -t && sudo systemctl reload nginx`

## Content sync rule for this repo
- When asked to sync portfolio content with `Profile (2).md`, update `src/lib/data.ts` first.
- Keep `WorkSection` aligned with entries explicitly marked `(project)` in `Profile (2).md` unless instructed otherwise.

## Change strategy
- Make focused edits; avoid broad refactors.
- Preserve existing class naming, spacing rhythm, and section order unless the task explicitly asks to redesign structure.