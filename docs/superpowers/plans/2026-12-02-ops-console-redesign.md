# Ops Console Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the v0 template with the approved "ops console" one-pager, with light/dark mode, and put it back live on Vercel.

**Architecture:** One static App Router page. All copy lives in `lib/content.ts` as typed data; section components in `components/` render it. Theme = CSS variables in `app/globals.css` switched by `next-themes` (`attribute="class"`, `defaultTheme="system"`).

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4, next-themes, Bun (package manager + `bun test`).

**Spec:** `docs/superpowers/specs/2026-12-02-ops-console-redesign-design.md`

## Global Constraints

- Keep Next.js 16 / React 19 / Tailwind 4 / next-themes; no new runtime dependencies.
- Bun is the only package manager: `bun.lock` stays, `pnpm-lock.yaml` goes.
- Fonts via `next/font/google`: JetBrains Mono, Space Grotesk, Inter.
- Theme tokens and hex values exactly as the spec's table.
- Terminal and `stack.yaml` blocks stay dark in both themes.
- Copy matches the mockup; no invented numbers; PocketLinks is Bun + Elysia.
- No resume link. Contact email: `siwakon.hongwiangjan@gmail.com`.
- `next.config.mjs` must not set `typescript.ignoreBuildErrors`.

## Review Focus

- **First paint in the wrong theme (flash):** a visitor whose OS is light must not see a dark flash. `<html suppressHydrationWarning>` + next-themes script; check by loading with OS light. (Task 2)
- **375 px wide:** nav wraps, terminal JSON lines wrap inside the box instead of overflowing, project cards go one-column. (Task 3, Task 4 manual check)
- **Light-mode contrast:** accent-coloured text uses `--accent-ink` (`#15803D`), never `#4ADE80` on white. (Task 2 test)
- **Keyboard:** the theme toggle is a real `<button>` with an `aria-label` that names the target mode, and focus is visible. (Task 3)
- **Reduced motion:** the blinking cursor stops under `prefers-reduced-motion: reduce`. (Task 3)

---

### Task 1: Strip the template

**Files:**
- Delete: `app/package.json`, `app/src/`, `app/README.md`, `app/.gitignore`, `components/ui/`, `components/*.tsx` (all seven sections + `theme-provider.tsx`), `hooks/`, `styles/`, `components.json`, `pnpm-lock.yaml`, `public/placeholder*`
- Modify: `package.json` (deps), `next.config.mjs`, `app/layout.tsx`, `app/page.tsx`

**Interfaces:**
- Produces: a building app whose `app/page.tsx` renders `<main>ops console</main>`; `lib/utils.ts` deleted unless still imported.

- [ ] **Step 1:** Delete the files above. In `package.json` keep only `next`, `react`, `react-dom`, `next-themes`, `@vercel/analytics` as dependencies and `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `tailwindcss`, `@tailwindcss/postcss` as devDependencies; rename `"name"` to `"portfolio"`; add `"test": "bun test"`.
- [ ] **Step 2:** `next.config.mjs` → `export default {}` (drops `ignoreBuildErrors` and `images.unoptimized`).
- [ ] **Step 3:** `app/layout.tsx` metadata: title `Siwakon Hongwiangjan — Backend & DevOps`, description `Backend & DevSecOps-focused developer. Bun/Elysia, Go, Docker, GitHub Actions.`; icons → `public/icon.svg`. Replace `app/page.tsx` with the placeholder.
- [ ] **Step 4:** Run `bun install && bun run build`. Expected: build succeeds with no type errors.
- [ ] **Step 5:** Commit `chore: strip v0 template leftovers`.

### Task 2: Theme tokens, fonts, provider and content data

**Files:**
- Create: `app/globals.css` (rewrite), `components/theme-provider.tsx`, `lib/content.ts`, `lib/content.test.ts`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces CSS variables `--bg --surface --border --border-strong --chip --text --text-2 --muted --warn --accent --accent-ink`, exposed to Tailwind via `@theme inline` as colours `bg surface border border-strong chip fg fg-2 muted warn accent accent-ink`; font vars `--font-mono --font-display --font-sans`.
- Produces from `lib/content.ts`:
  ```ts
  type Status = "live" | "source" | "private";
  type Project = { name: string; role: string; status: Status; desc: string; tags: string[]; links: { label: string; href: string }[] };
  type Stage = { n: string; name: string; desc: string };
  type Activity = { year?: string; role: string; title: string; desc: string };
  type Highlight = { value: string; label: string };
  export const projects: Project[]; export const stages: Stage[];
  export const activities: Activity[]; export const highlights: Highlight[];
  export const stackYaml: [key: string, values: string[]][];
  export const contact: { email: string; github: string };
  ```

- [ ] **Step 1: Write `lib/content.test.ts`**
  ```ts
  test("live projects link to an https site", () => {
    for (const p of projects.filter(p => p.status === "live"))
      expect(p.links.some(l => l.href.startsWith("https://") && !l.href.includes("github.com"))).toBe(true);
  });
  test("private projects have no links", () => {
    for (const p of projects.filter(p => p.status === "private")) expect(p.links).toEqual([]);
  });
  test("no placeholders or wrong stack claims", () => {
    const all = JSON.stringify({ projects, activities, highlights, stackYaml });
    expect(all).not.toMatch(/\[YEAR\]|lorem|TODO/i);
    const pl = projects.find(p => p.name === "pocketlinks")!;
    expect(pl.tags).toContain("Elysia"); expect(pl.tags).not.toContain("Go");
  });
  test("light accent ink is the dark green", async () => {
    const css = await Bun.file("app/globals.css").text();
    expect(css).toMatch(/--accent-ink:\s*#15803D/i);
  });
  ```
- [ ] **Step 2:** `bun test` → FAIL (module not found).
- [ ] **Step 3:** Write `lib/content.ts` with the mockup's six projects (order: pocketlinks, farmruk, lowest-carbon, sairahus, class-scheduling, noir-sql-mystery), six stages, five activities (last two without `year`), four highlights, eight stack rows. Write `globals.css`: `:root` = light tokens, `.dark` = dark tokens, `@custom-variant dark (&:where(.dark, .dark *))`, body uses `--bg`/`--text`, `a:focus-visible, button:focus-visible { outline: 2px solid var(--accent-ink); outline-offset: 2px }`. `components/theme-provider.tsx` re-exports next-themes `ThemeProvider` as a client component. Layout: `<html lang="en" suppressHydrationWarning>`, three `next/font` fonts as CSS vars, `<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>`.
- [ ] **Step 4:** `bun test` → 4 pass; `bun run build` → succeeds.
- [ ] **Step 5:** Commit `feat: theme tokens, fonts and content data`.

### Task 3: Header, theme toggle, hero terminal

**Files:**
- Create: `components/header.tsx`, `components/theme-toggle.tsx`, `components/hero.tsx`, `components/terminal.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: Tailwind colours and `contact` from Task 2.
- Produces: `<Header />`, `<Hero />` (server components except `ThemeToggle`, which is `"use client"` and uses `useTheme()`).

- [ ] **Step 1:** `ThemeToggle`: `<button type="button">`, 44×44, `aria-label` = `"Switch to light mode"` / `"Switch to dark mode"` from `resolvedTheme`; render an empty same-size button until mounted (avoids hydration mismatch); sun icon in dark, moon in light (inline SVG, `aria-hidden`).
- [ ] **Step 2:** `Header`: sticky status bar, `sion@prod:~$` home link, nav `./projects ./pipeline ./stack ./log ./contact` → `#services #pipeline #stack #log #contact`, "open to internships" dot, toggle. Wraps at narrow widths.
- [ ] **Step 3:** `Terminal`: always-dark window (`#0F1211` bg, traffic-light dots, title `bash — dev_env`), a `<pre>` with `white-space: pre-wrap` printing the mockup's `current_status.json` exactly, one key per line, syntax colours `#7DD3FC` keys / `#A7F3D0` strings / `#FCD34D` the `ci` string / `#F9A8D4` numbers; blinking block cursor with `@media (prefers-reduced-motion: reduce) { animation: none }`. No visible scrollbar.
- [ ] **Step 4:** `Hero`: eyebrow, `<h1>` name on two lines, blurb, three links (`$ ls ./projects` → `#services`, GitHub, `ping me` → `#contact`), Terminal to the right; one column below 920 px.
- [ ] **Step 5:** `bun run build` → succeeds. `bun run dev`, check at 1440 and 375 px in both themes: toggle flips and survives reload; JSON never wraps per token.
- [ ] **Step 6:** Commit `feat: header, theme toggle and terminal hero`.

### Task 4: Remaining sections

**Files:**
- Create: `components/highlights.tsx`, `components/services.tsx`, `components/pipeline.tsx`, `components/stack.tsx`, `components/activity-log.tsx`, `components/contact.tsx`, `components/footer.tsx`, `components/section-heading.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: everything from `lib/content.ts`.
- Produces: `SectionHeading({ command: string; title: string; children?: ReactNode })` — the `$ <command>` line + `<h2>`, reused by every section.

- [ ] **Step 1:** Build each section from the mockup: highlights strip (4 cells, auto-fit ≥220 px); services grid (auto-fit ≥520 px) with status badge colours live `#15803D`/`#4ADE80`, source `#0369A1`/`#7DD3FC`, private `muted`, and "private repo · details on request" when `links` is empty; pipeline `<ol>` of 6 stages marked `✓ passed`; `stack.yaml` always-dark `<pre>`; activity `<ul>` timeline (year in `warn` colour, omitted when absent); contact card with `mailto:` and GitHub; footer `exit 0 · © 2026 Siwakon Hongwiangjan` / `Next.js · deployed on Vercel`. External links get `target="_blank" rel="noreferrer"`.
- [ ] **Step 2:** `bun test && bun run build` → pass. Dev check at 375 px and 1440 px, both themes; every nav anchor scrolls to its section.
- [ ] **Step 3:** Commit `feat: services, pipeline, stack, log and contact sections`.

### Task 5: Ship

**Files:** none in the repo beyond what Vercel adds to `.gitignore`.

- [ ] **Step 1:** Push the branch, open a PR, merge after the owner OKs it.
- [ ] **Step 2:** Link/create the Vercel project for `Sionps/portfolio` (framework Next.js, install `bun install`), deploy production. Expected: production URL returns 200.
- [ ] **Step 3:** `gh repo edit Sionps/portfolio --homepage <url>`; in the `Sionps/Sionps` profile README change the Portfolio line to the live URL; commit and push there.
