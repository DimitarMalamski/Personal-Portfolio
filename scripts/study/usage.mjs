/*
 * Tokens, API-price cost and time for one study trial, per agent
 * (docs/study/01-measuring/plan.md, step 2).
 *
 * A trial is one Claude Code session. Give its id (or the path to its
 * .jsonl file); the sub-agents it started are found next to it.
 *
 *   npm run study:usage -- <session-id> --trial T01-1
 *   npm run study:usage -- <session-id> --trial T01-1 --out docs/study/01-measuring/data/T01-1.json
 *
 * Reads only token counts, model names and timestamps, never what was said,
 * so the output is safe to commit. Prices come from docs/study/prices.json.
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join } from "node:path";
import { summarize } from "./usage-lib.mjs";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const target = args.find(
  (arg, i) => !arg.startsWith("--") && !args[i - 1]?.startsWith("--"),
);

if (!target) {
  console.error(
    "Usage: npm run study:usage -- <session-id or .jsonl path> [--trial T01-1] [--out file.json]",
  );
  process.exit(1);
}

/** Finds a session file by id in every Claude Code project folder. */
function findSession(idOrPath) {
  if (idOrPath.endsWith(".jsonl")) return idOrPath;
  const root = join(homedir(), ".claude", "projects");
  for (const project of readdirSync(root)) {
    const file = join(root, project, `${idOrPath}.jsonl`);
    if (existsSync(file)) return file;
  }
  throw new Error(`No session "${idOrPath}" under ${root}`);
}

const readRows = (file) =>
  readFileSync(file, "utf8")
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));

const sessionFile = findSession(target);
const subagentDir = join(
  dirname(sessionFile),
  basename(sessionFile, ".jsonl"),
  "subagents",
);
const subagents = existsSync(subagentDir)
  ? readdirSync(subagentDir)
      .filter((name) => name.endsWith(".jsonl"))
      .map((name) => {
        const metaFile = join(
          subagentDir,
          name.replace(/\.jsonl$/, ".meta.json"),
        );
        return {
          meta: existsSync(metaFile)
            ? JSON.parse(readFileSync(metaFile, "utf8"))
            : {},
          rows: readRows(join(subagentDir, name)),
        };
      })
  : [];

const prices = JSON.parse(
  readFileSync(
    new URL("../../docs/study/prices.json", import.meta.url),
    "utf8",
  ),
);

const result = {
  trial: flag("trial") ?? null,
  session: basename(sessionFile, ".jsonl"),
  ...summarize({ main: readRows(sessionFile), subagents, prices }),
};

const out = flag("out");
if (out) {
  await mkdir(dirname(out), { recursive: true });
  writeFileSync(out, `${JSON.stringify(result, null, 2)}\n`);
  console.log(`Saved ${out}`);
}

const usd = (n) => `$${n.toFixed(2)}`;
console.log(
  `\n${result.trial ?? result.session}: ${usd(result.total.cost)}, ` +
    `${result.total.calls} replies, ` +
    `${Math.round(result.seconds.working / 60)} min working, ` +
    `${Math.round(result.seconds.waitingForDimitar / 60)} min waiting for Dimitar` +
    (result.seconds.pausedByUsageLimit > 0
      ? `, ${Math.round(result.seconds.pausedByUsageLimit / 60)} min paused by the usage limit`
      : "") +
    "\n",
);
for (const [name, a] of Object.entries(result.agents)) {
  console.log(
    `  ${name.padEnd(18)} ${String(a.runs).padStart(2)} run(s)  ` +
      `${String(a.calls).padStart(4)} replies  ` +
      `${String(a.tokens.output).padStart(8)} out  ${usd(a.cost).padStart(8)}  ` +
      a.models.join(", "),
  );
}
