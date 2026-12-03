# Portfolio redesign: "ops console" — design

**Approved mockup:** https://claude.ai/artifact/LhMgD5k2X2JkhUMtJhbaZi (private to the owner)

## Intent

Recast the portfolio so a recruiter sees a backend / DevOps developer within one screen. The current site is a v0 template (generic hero, placeholder metadata, 69 unused shadcn components, a stray Elysia app inside `app/`) and its Vercel deployment no longer exists. The terminal hero is the one part the owner wants kept.

## Goals

- One page, sections in this order: header (status bar) → hero + terminal → highlights strip → "Running services" (projects) → "How I ship" (CI pipeline) → `stack.yaml` → `git log` (hackathons & activities) → contact → footer.
- Light and dark mode. Default follows the OS (`prefers-color-scheme`); a toggle in the header overrides it and is remembered.
- Every claim is true and matches the repos (PocketLinks is Bun + Elysia, not Go).
- Works at 375 px wide.
- Live on Vercel again; repo homepage and profile README point to it.

## Non-goals

- No blog, CMS, contact form, analytics dashboards, i18n, or animations beyond a blinking cursor.
- No GitHub API calls at runtime; content is static data in the repo.

## Anti-goals

- Invented stats or fake metrics.
- Publishing the resume PDF (it contains a phone number).
- A terminal that wraps every JSON token onto its own line or shows a white scrollbar (the bug in the current hero).

## Constraints

- Keep the stack already in the repo: Next.js 16 App Router, React 19, Tailwind CSS 4, `next-themes`, Bun as package manager.
- Fonts: JetBrains Mono (mono / UI), Space Grotesk (headings), Inter (body), via `next/font/google`.
- Text contrast ≥ 4.5:1 in both themes. In light mode, accent-coloured text uses the darker "ink" shade.

## Approaches

1. **Rewrite in place (chosen).** Keep the repo and its history, delete the template leftovers, rebuild the page from the mockup. Lowest risk, keeps the existing Vercel project link possible.
2. New repo from scratch: clean, but loses history and links for no gain.
3. Keep shadcn/ui and restyle it: drags 69 components and ~30 Radix deps along to render a page that needs none of them.

## Decided

- Theme tokens (CSS variables; `.dark` class set by `next-themes`):

| token | dark | light |
|---|---|---|
| bg | `#0A0C0B` | `#F7F8F6` |
| surface | `#0F1211` | `#FFFFFF` |
| border | `#1E2522` | `#DDE3DF` |
| border-strong | `#2C3531` | `#C5CDC8` |
| chip | `#161B19` | `#EEF2EF` |
| text | `#E6EDE8` | `#111614` |
| text-2 | `#B4BEB8` | `#3B4440` |
| muted | `#9AA59F` | `#56615C` |
| warn | `#FCD34D` | `#A16207` |
| accent (fills) | `#4ADE80` | `#4ADE80` |
| accent-ink (text) | `#4ADE80` | `#15803D` |

- The terminal and the `stack.yaml` block stay dark in both themes.
- Project status badges: `live` (green), `source` (blue: public repo, no deployment), `private` (muted, shows "private repo · details on request").
- Content is exactly the mockup's copy (projects, pipeline stages, stack, activities, highlights).
- Contact: email `siwakon.hongwiangjan@gmail.com` + GitHub. No resume button.
- Activities with no known year (YES Talent Camp, KMUTT TA) render without a year.

## Left to the builder

Component file split, exact Tailwind classes, spacing within the mockup's rhythm.
