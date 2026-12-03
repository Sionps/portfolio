import { expect, test } from "bun:test";
import { activities, highlights, projects, stackYaml } from "./content";

test("live projects link to an https site", () => {
  for (const p of projects.filter((p) => p.status === "live"))
    expect(p.links.some((l) => l.href.startsWith("https://") && !l.href.includes("github.com"))).toBe(true);
});

test("private projects have no links", () => {
  for (const p of projects.filter((p) => p.status === "private")) expect(p.links).toEqual([]);
});

test("no placeholders or wrong stack claims", () => {
  const all = JSON.stringify({ projects, activities, highlights, stackYaml });
  expect(all).not.toMatch(/\[YEAR\]|lorem|TODO/i);
  const pl = projects.find((p) => p.name === "pocketlinks")!;
  expect(pl.tags).toContain("Elysia");
  expect(pl.tags).not.toContain("Go");
});

test("light accent ink is the dark green", async () => {
  const css = await Bun.file("app/globals.css").text();
  expect(css).toMatch(/--accent-ink:\s*#15803D/i);
});
