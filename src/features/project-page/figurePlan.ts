import type { Build } from "@/data/builds";
import { axioms, fontysSemesters, otherWork } from "@/data/profile";
import type { NumberedProject } from "@/data/projects";

/*
 * The logic behind a project page, kept apart from its markup so it can be
 * unit tested: where the project came from, its meta line, and which
 * figures go under which proof step, with their numbers.
 */

/** Where the project came from: "Fontys, semester 3 (Full-Stack)". */
function origin(p: NumberedProject) {
  const semester = fontysSemesters.find((s) => s.projects.includes(p.slug));
  if (semester) return `Fontys, semester ${semester.number} (${semester.name})`;
  const other = otherWork.find((o) => o.projects.includes(p.slug));
  if (other) return other.name;
  return axioms.find((a) => p.uses.includes(a.id))?.label ?? "";
}

/** The line under the title: category, origin (unless the category names it), period, stack. */
export function metaLine(p: NumberedProject) {
  const from = origin(p);
  return [
    p.category,
    from && !p.category.includes(from.split(",")[0]) ? from : "",
    p.period,
    p.stack,
  ].filter(Boolean);
}

type FigureKind =
  "lead" | "gallery" | "diagram" | "pipeline" | "chart" | "extra";

export type PlannedFigure = { kind: FigureKind; n: number };

/**
 * Each proof step's figures, in reading order: within a step the
 * screenshots (lead, then gallery), the diagram, the pipeline, the chart,
 * then any figure of its own. Figures are numbered in that order. Throws
 * if a figure points at a step the proof doesn't have.
 */
export function figurePlan(
  p: NumberedProject,
  build: Build,
): PlannedFigure[][] {
  const steps = p.proof.length;
  const at = (what: string, step: number | undefined) => {
    if (step === undefined || step < 1 || step > steps) {
      throw new Error(
        `${p.slug}: the ${what} needs a proof step from 1 to ${steps}`,
      );
    }
    return step;
  };

  const [lead, ...gallery] = build.shots ?? [];
  const wanted: [FigureKind, number][] = [];
  if (lead) {
    const s = at("screenshots", build.shotsStep);
    wanted.push(["lead", s]);
    if (gallery.length > 0) wanted.push(["gallery", s]);
  }
  if (build.diagram)
    wanted.push(["diagram", at("diagram", build.diagram.step)]);
  if (build.pipeline)
    wanted.push(["pipeline", at("pipeline", build.pipeline.step)]);
  if (p.chart) wanted.push(["chart", at("chart", p.chart.step)]);
  if (build.extra) wanted.push(["extra", at("extra figure", build.extra.step)]);

  let n = 0;
  return p.proof.map((_, i) =>
    wanted
      .filter(([, step]) => step === i + 1)
      .map(([kind]) => ({ kind, n: ++n })),
  );
}
