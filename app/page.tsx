import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  activities,
  contact,
  highlights,
  projects,
  stackYaml,
  stages,
  type Status,
} from "@/lib/content";

const wrap = "mx-auto max-w-[1200px] px-6";
const h2 = "m-0 font-display text-[clamp(1.75rem,5vw,2.5rem)] font-bold tracking-[-0.01em]";
const btn =
  "inline-flex min-h-11 items-center gap-2 rounded-md px-5 font-mono text-sm no-underline";
const btnPrimary = `${btn} bg-accent font-bold text-[#0A0C0B]`;
const btnGhost = `${btn} border border-border-strong text-fg`;
const ext = { target: "_blank", rel: "noreferrer" } as const;

const badge: Record<Status, string> = {
  live: "text-accent-ink border-accent-ink/40",
  source: "text-info border-info/40",
  private: "text-muted border-border-strong",
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className={wrap}>
        <Hero />
        <Highlights />
        <Services />
        <Pipeline />
        <Stack />
        <ActivityLog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function SectionHeading({ command, title, children }: { command: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="m-0 font-mono text-sm text-muted">
        <span className="text-accent-ink">$</span> {command}
      </p>
      <h2 className={h2}>{title}</h2>
      {children}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/90 backdrop-blur">
      <nav
        aria-label="Main"
        className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3.5 font-mono text-sm`}
      >
        <a href="#top" className="font-bold text-fg">
          sion@prod<span className="text-accent-ink">:~$</span>
        </a>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {["projects", "pipeline", "stack", "log", "contact"].map((s) => (
            <a key={s} href={`#${s === "projects" ? "services" : s}`} className="text-muted hover:underline">
              ./{s}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-[13px] text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            open to internships
          </span>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

const K = ({ children }: { children: string }) => <span className="text-[#7DD3FC]">&quot;{children}&quot;</span>;
const S = ({ children }: { children: string }) => <span className="text-[#A7F3D0]">&quot;{children}&quot;</span>;
const list = (xs: string[]) => xs.map((x, i) => [i > 0 && ", ", <S key={x}>{x}</S>]);

function Terminal() {
  // Always dark, in both themes.
  return (
    <figure
      aria-label="Terminal showing current_status.json"
      className="m-0 overflow-hidden rounded-xl border border-[#222A26] bg-[#0F1211] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-2 border-b border-[#1E2522] px-4 py-3">
        <span aria-hidden="true" className="size-3 rounded-full bg-[#FF5F57]" />
        <span aria-hidden="true" className="size-3 rounded-full bg-[#FEBC2E]" />
        <span aria-hidden="true" className="size-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-xs text-[#8A958F]">bash — dev_env</span>
      </div>
      <pre className="m-0 whitespace-pre-wrap px-6 pt-5 pb-7 font-mono text-sm leading-[1.75] text-[#E6EDE8]">
        <span className="text-accent">sion@system:~$</span> cat current_status.json{"\n"}
        <span className="text-[#8A958F]">{"{"}</span>{"\n"}
        {"  "}<K>status</K>: <S>Building scalable APIs</S>,{"\n"}
        {"  "}<K>focus</K>: [{list(["backend", "devsecops"])}],{"\n"}
        {"  "}<K>latest_tech</K>: [{list(["Go", "Bun", "Elysia", "Docker"])}],{"\n"}
        {"  "}<K>ci</K>: <span className="text-[#FCD34D]">&quot;gitleaks → trivy → deploy&quot;</span>,{"\n"}
        {"  "}<K>coffee_level</K>: <span className="text-[#F9A8D4]">95</span>{"\n"}
        <span className="text-[#8A958F]">{"}"}</span>{"\n"}
        <span className="text-accent">sion@system:~$</span>{" "}
        <span aria-hidden="true" className="cursor inline-block h-[17px] w-[9px] bg-accent align-[-3px]" />
      </pre>
    </figure>
  );
}

function Hero() {
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-14 pt-24 pb-20">
      <div className="flex flex-col gap-6">
        <p className="m-0 font-mono text-sm text-accent-ink">// backend · devsecops · KMUTT IT, year 2</p>
        <h1 className="m-0 font-display text-[clamp(2.75rem,11vw,4rem)] leading-[1.02] font-bold tracking-[-0.02em]">
          Siwakon
          <br />
          Hongwiangjan
        </h1>
        <p className="m-0 max-w-[520px] text-lg leading-relaxed text-fg-2">
          I build APIs and the infrastructure around them: hardened containers, CI pipelines that catch problems
          before they ship, and deployments that are boring in the best way.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#services" className={btnPrimary}>
            $ ls ./projects
          </a>
          <a href={contact.github} {...ext} className={btnGhost}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            github.com/Sionps
          </a>
          <a href="#contact" className={btnGhost}>
            ping me
          </a>
        </div>
      </div>
      <Terminal />
    </section>
  );
}

function Highlights() {
  // gap-px over a border-coloured background draws the cell dividers, so wrapping rows stay clean.
  return (
    <section
      aria-label="Highlights"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-px overflow-hidden rounded-[10px] border border-border bg-border"
    >
      {highlights.map((h) => (
        <div key={h.value} className="flex flex-col gap-1.5 bg-bg p-6">
          <span className="font-display text-[32px] font-bold">{h.value}</span>
          <span className="font-mono text-[13px] text-muted">{h.label}</span>
        </div>
      ))}
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="flex flex-col gap-8 pt-28">
      <SectionHeading command="docker compose ps" title="Running services" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,520px),1fr))] gap-5">
        {projects.map((p) => (
          <article key={p.name} className="flex flex-col gap-4 rounded-[10px] border border-border bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="m-0 font-mono text-lg font-bold">{p.name}</h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs ${badge[p.status]}`}
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                {p.status}
              </span>
            </div>
            <p className="m-0 font-mono text-[13px] text-muted">{p.role}</p>
            <p className="m-0 text-[15px] leading-relaxed text-fg-2">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded bg-chip px-2 py-0.5 font-mono text-xs text-fg-2">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-4 border-t border-dashed border-border pt-3 font-mono text-[13px]">
              {p.links.length ? (
                p.links.map((l) => (
                  <a key={l.href} href={l.href} {...ext} className="text-accent-ink hover:underline">
                    {l.label} ↗
                  </a>
                ))
              ) : (
                <span className="text-muted">private repo · details on request</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Pipeline() {
  return (
    <section id="pipeline" className="flex flex-col gap-8 pt-28">
      <SectionHeading command="cat .github/workflows/ci.yml" title="How I ship">
        <p className="m-0 max-w-[640px] leading-relaxed text-fg-2">
          The pipeline behind PocketLinks. Every push runs the same gates; a leaked secret or a fixable critical CVE
          stops the deploy.
        </p>
      </SectionHeading>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-3 p-0">
        {stages.map((s) => (
          <li key={s.n} className="flex flex-col gap-2 rounded-[10px] border border-border bg-surface p-[18px]">
            <span className="font-mono text-xs text-accent-ink">{s.n} ✓ passed</span>
            <span className="font-mono text-[15px] font-bold">{s.name}</span>
            <span className="text-[13px] leading-normal text-muted">{s.desc}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Stack() {
  const pad = Math.max(...stackYaml.map(([k]) => k.length)) + 3;
  return (
    <section
      id="stack"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-12 pt-28"
    >
      <SectionHeading command="cat stack.yaml" title="What I work with">
        <p className="m-0 leading-relaxed text-fg-2">
          TypeScript on Bun day to day, Go and Python when the service calls for it. Containers and CI are part of the
          job, not an afterthought.
        </p>
      </SectionHeading>
      {/* Always dark, in both themes. */}
      <pre className="m-0 overflow-x-auto rounded-[10px] border border-[#1E2522] bg-[#0F1211] p-6 font-mono text-sm leading-[1.8] whitespace-pre-wrap text-[#E6EDE8]">
        {stackYaml.map(([k, vs]) => (
          <span key={k}>
            <span className="text-[#7DD3FC]">{k}</span>
            {":".padEnd(pad - k.length)}[{vs.join(", ")}]{"\n"}
          </span>
        ))}
      </pre>
    </section>
  );
}

function ActivityLog() {
  return (
    <section id="log" className="flex flex-col gap-8 pt-28">
      <SectionHeading command="git log --oneline activities" title="Hackathons & activities" />
      <ul className="m-0 flex list-none flex-col gap-7 border-l-2 border-border py-0 pr-0 pl-5">
        {activities.map((e) => (
          <li key={e.title} className="relative flex flex-col gap-1">
            <span
              aria-hidden="true"
              className="absolute top-[5px] -left-[27px] size-3 rounded-full border-2 border-accent-ink bg-bg"
            />
            <span className="font-mono text-[13px] text-muted">
              {e.year && <span className="text-warn">{e.year} · </span>}
              {e.role}
            </span>
            <span className="font-mono font-bold">{e.title}</span>
            <span className="text-[15px] text-fg-2">{e.desc}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pt-28 pb-24">
      <div className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-10 max-sm:p-6">
        <SectionHeading command="ping siwakon" title="Looking for a backend / DevOps internship." />
        <p className="m-0 font-mono text-sm text-muted">64 bytes from bangkok.th: reply within 24h</p>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`} className={`${btnPrimary} break-all`}>
            {contact.email}
          </a>
          <a href={contact.github} {...ext} className={btnGhost}>
            github.com/Sionps
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className={`${wrap} flex flex-wrap justify-between gap-3 py-6 font-mono text-[13px] text-muted`}>
        <span>exit 0 · © 2026 Siwakon Hongwiangjan</span>
        <span>Next.js · deployed on Vercel</span>
      </div>
    </footer>
  );
}
