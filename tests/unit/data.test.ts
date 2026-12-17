import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { builds } from "@/data/builds";
import { pathEvents } from "@/data/path";
import { axioms, fontysSemesters, otherWork } from "@/data/profile";
import { projects } from "@/data/projects";
import { dark, light } from "@/config/palette";
import { SITE_HOST } from "@/config/site";
import { figurePlan } from "@/features/project-page/figurePlan";
import { numberedProjects } from "@/data/projects";

/*
 * The content and settings must hold together: a typo in src/data/ or a
 * colour changed in one place only should fail here, not on the live page.
 */

const root = process.cwd();
const publicFile = (src: string) => path.join(root, "public", src);
const slugs = new Set(projects.map((p) => p.slug));

describe("the project data", () => {
  it("has unique slugs", () => {
    expect(slugs.size).toBe(projects.length);
  });

  it("only uses axioms that exist", () => {
    const ids = new Set(axioms.map((a) => a.id));
    for (const p of projects)
      for (const u of p.uses)
        expect(ids.has(u), `${p.slug} uses ${u}`).toBe(true);
  });

  it("only places existing projects in semesters and other work", () => {
    for (const group of [...fontysSemesters, ...otherWork])
      for (const s of group.projects) expect(slugs.has(s), s).toBe(true);
  });

  it("gives every build a project, and every figure a proof step", () => {
    for (const slug of Object.keys(builds))
      expect(slugs.has(slug), slug).toBe(true);
    for (const p of numberedProjects)
      expect(() => figurePlan(p, builds[p.slug] ?? {})).not.toThrow();
  });

  it("points at screenshots that exist", () => {
    const files = [
      ...projects.flatMap((p) => (p.shot ? [p.shot] : [])),
      ...Object.values(builds).flatMap((b) =>
        (b.shots ?? []).map((s) => s.src),
      ),
    ];
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(existsSync(publicFile(f)), f).toBe(true);
  });

  it("links only to project pages that exist", () => {
    const hrefs = [
      ...pathEvents.flatMap((e) => [
        e.href,
        ...(e.links ?? []).map((l) => l.href),
      ]),
    ].filter((h): h is string => !!h && h.startsWith("/proofs/"));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const h of hrefs)
      expect(slugs.has(h.split("/")[2].split("#")[0]), h).toBe(true);
  });
});

describe("one source for colours and the address", () => {
  const css = (f: string) =>
    readFileSync(path.join(root, "src/styles", f), "utf8");
  const value = (block: string, name: string) =>
    new RegExp(`--${name}:\\s*([^;]+);`).exec(block)?.[1].trim();

  it("palette.ts matches the tokens in base.css", () => {
    const base = css("base.css");
    const lightBlock = base.slice(base.indexOf(":root {"));
    const darkBlock = base.slice(base.indexOf(':root[data-theme="dark"]'));
    for (const [name, hex] of Object.entries(light))
      expect(value(lightBlock, name), name).toBe(hex);
    for (const [name, hex] of Object.entries(dark))
      expect(value(darkBlock, name), name).toBe(hex);
    expect(value(lightBlock, "paper-light")).toBe(light.paper);
    expect(value(lightBlock, "pen-light")).toBe(light.pen);
  });

  it("print.css uses the same ink colours and the same host", () => {
    const print = css("print.css");
    for (const name of ["ink", "graphite", "pen", "margin"] as const)
      expect(value(print, name), name).toBe(light[name]);
    expect(print).toContain(`(${SITE_HOST}"`);
  });

  it("no component spells out a colour or the address", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const f of readdirSync(dir)) {
        const full = path.join(dir, f);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.tsx?$/.test(f)) files.push(full);
      }
    };
    walk(path.join(root, "src"));
    const offenders = files.filter((f) => {
      if (f.includes(`${path.sep}config${path.sep}`)) return false;
      const text = readFileSync(f, "utf8");
      return /#[0-9a-fA-F]{6}\b/.test(text) || text.includes(SITE_HOST);
    });
    expect(offenders.map((f) => path.relative(root, f))).toEqual([]);
  });
});
