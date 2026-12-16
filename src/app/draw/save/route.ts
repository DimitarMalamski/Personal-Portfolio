import { writeFile } from "node:fs/promises";
import path from "node:path";

type Point = [number, number];

function isPoints(value: unknown): value is Point[] {
  return (
    Array.isArray(value) &&
    value.length >= 16 &&
    value.length <= 2000 &&
    value.every(
      (p) =>
        Array.isArray(p) &&
        p.length === 2 &&
        p.every((n) => typeof n === "number" && Number.isFinite(n)),
    )
  );
}

function toSource(points: Point[]) {
  const rows: string[] = [];
  for (let i = 0; i < points.length; i += 6) {
    rows.push(
      "    " +
        points
          .slice(i, i + 6)
          .map(([x, y]) => `[${x}, ${y}]`)
          .join(", ") +
        ",",
    );
  }
  const date = new Date().toISOString().slice(0, 10);
  return `import type { Point } from "@/lib/fourier";

/*
 * The path the hero draws, recorded on /draw on ${date}.
 *
 * \`smooth: true\` means the points are control points to be smoothed
 * (good for a few hand-picked points). Points recorded on /draw are already
 * dense, so they use \`smooth: false\`.
 */
export const heroDrawing: { points: Point[]; smooth: boolean } = {
  smooth: false,
  points: [
${rows.join("\n")}
  ],
};
`;
}

/** Dev-only: writes the drawing from /draw into src/data/drawing.ts. */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return new Response("Not found", { status: 404 });
  }

  const body: unknown = await request.json().catch(() => null);
  const points = (body as { points?: unknown } | null)?.points;
  if (!isPoints(points)) {
    return Response.json({ error: "Invalid drawing" }, { status: 400 });
  }

  const file = path.join(process.cwd(), "src", "data", "drawing.ts");
  await writeFile(file, toSource(points), "utf8");
  return Response.json({ ok: true, count: points.length });
}
