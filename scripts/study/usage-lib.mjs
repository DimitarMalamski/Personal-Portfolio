/*
 * The sums behind `npm run study:usage` (docs/study/01-measuring/plan.md,
 * step 2): tokens, API-price cost and time for one trial, per agent.
 *
 * Pure functions over the rows of Claude Code's session files (.jsonl), so
 * they can be unit tested. They read only token counts, model names, row
 * types and timestamps, never what was said.
 */

const PER_MILLION = 1_000_000;

/** The main session is the orchestrator; sub-agents are named by type. */
const ORCHESTRATOR = "orchestrator";

/**
 * One entry per model reply. Claude Code writes a reply that has several
 * parts (text, tool calls) as several rows that repeat the same usage, so
 * rows are merged by message id.
 * @param {any[]} rows
 */
export function callsFrom(rows) {
  const byId = new Map();
  for (const row of rows) {
    const message = row?.message;
    if (row?.type !== "assistant" || !message?.usage) continue;
    if (message.model === "<synthetic>") continue; // made locally, not billed
    const id = message.id ?? row.uuid;
    if (!byId.has(id)) {
      byId.set(id, {
        model: message.model,
        usage: message.usage,
        time: row.timestamp,
      });
    }
  }
  return [...byId.values()];
}

/**
 * The token counts of one reply, in the names the study uses.
 * @param {any} usage
 */
export function tokensOf(usage) {
  const writes = usage.cache_creation ?? {};
  const write1h = writes.ephemeral_1h_input_tokens ?? 0;
  const write5m =
    writes.ephemeral_5m_input_tokens ??
    (usage.cache_creation_input_tokens ?? 0) - write1h;
  return {
    input: usage.input_tokens ?? 0,
    output: usage.output_tokens ?? 0,
    thinking: usage.output_tokens_details?.thinking_tokens ?? 0,
    cacheWrite5m: write5m,
    cacheWrite1h: write1h,
    cacheRead: usage.cache_read_input_tokens ?? 0,
  };
}

/**
 * The price list for one reply. A model can have tiers by prompt length
 * (all input, cache reads and writes included), as Haiku 5.5 does.
 * Throws for a model that isn't in the list: a cost of 0 would look real.
 * @param {string} model
 * @param {ReturnType<typeof tokensOf>} t
 * @param {any} prices
 */
function priceFor(model, t, prices) {
  const entry = prices.models[model];
  if (!entry) {
    throw new Error(
      `No price for model "${model}". Add it to docs/study/prices.json.`,
    );
  }
  if (!entry.tiers) return entry;
  const prompt = t.input + t.cacheRead + t.cacheWrite5m + t.cacheWrite1h;
  return (
    entry.tiers.find(
      (/** @type {any} */ tier) =>
        tier.maxPrompt === undefined || prompt <= tier.maxPrompt,
    ) ?? entry.tiers[entry.tiers.length - 1]
  );
}

/**
 * Cost of one reply in dollars, at API prices (per million tokens).
 * @param {string} model
 * @param {ReturnType<typeof tokensOf>} t
 * @param {any} prices
 */
export function costOf(model, t, prices) {
  const p = priceFor(model, t, prices);
  return (
    (t.input * p.input +
      t.output * p.output +
      t.cacheWrite5m * p.cacheWrite5m +
      t.cacheWrite1h * p.cacheWrite1h +
      t.cacheRead * p.cacheRead) /
    PER_MILLION
  );
}

const ZERO = () => ({
  input: 0,
  output: 0,
  thinking: 0,
  cacheWrite5m: 0,
  cacheWrite1h: 0,
  cacheRead: 0,
});

/**
 * Adds up a list of replies.
 * @param {ReturnType<typeof callsFrom>} calls
 * @param {any} prices
 */
function totalsOf(calls, prices) {
  const tokens = ZERO();
  let cost = 0;
  const models = new Set();
  for (const call of calls) {
    const t = tokensOf(call.usage);
    for (const key of Object.keys(tokens)) {
      tokens[/** @type {keyof typeof tokens} */ (key)] +=
        t[/** @type {keyof typeof tokens} */ (key)];
    }
    cost += costOf(call.model, t, prices);
    models.add(call.model);
  }
  return {
    calls: calls.length,
    tokens,
    cost: round(cost),
    models: [...models].sort(),
  };
}

/**
 * Messages the app sends in the user's place: a helper finishing in the
 * background, and the note that resumes work after a usage limit.
 */
const APP_MESSAGES = [/^\s*<task-notification>/, /^I hit my usage limit/];

/**
 * Is this row something Dimitar typed (not a tool result, not text the
 * app added, such as a skill's instructions or a background helper's
 * notice)?
 * @param {any} row
 */
export function isHumanTurn(row) {
  if (row?.type !== "user" || row.isMeta || row.isCompactSummary) return false;
  const content = row.message?.content;
  /** @type {string} */
  let text;
  if (typeof content === "string") {
    text = content;
  } else if (Array.isArray(content)) {
    if (content.some((part) => part?.type === "tool_result")) return false;
    const parts = content.filter((part) => part?.type === "text");
    if (parts.length === 0) return false;
    text = parts.map((part) => part.text ?? "").join(" ");
  } else {
    return false;
  }
  return !APP_MESSAGES.some((pattern) => pattern.test(text));
}

/**
 * Time the work stood still because the plan's usage limit was reached, in
 * seconds: from the app's "limit" notice to the model's next real reply.
 * @param {any[]} rows the main session's rows, in order
 */
export function limitPauseSeconds(rows) {
  let since = null;
  let pause = 0;
  for (const row of rows) {
    if (row?.type !== "assistant" || !row.timestamp) continue;
    const time = Date.parse(row.timestamp);
    if (row.message?.model === "<synthetic>") {
      const content = row.message?.content;
      const text = Array.isArray(content)
        ? content.map((part) => part?.text ?? "").join(" ")
        : String(content ?? "");
      if (since === null && /hit your .*limit/i.test(text)) since = time;
    } else if (since !== null) {
      pause += Math.max(0, time - since) / 1000;
      since = null;
    }
  }
  return round(pause, 1);
}

/**
 * Time spent waiting for Dimitar, in seconds: for each of his messages
 * after the first, the gap since the model's last reply before it.
 * @param {any[]} rows the main session's rows, in order
 */
export function humanWaitSeconds(rows) {
  let lastReply = null;
  let seenFirst = false;
  let wait = 0;
  for (const row of rows) {
    if (row?.type === "assistant" && row.timestamp) {
      lastReply = Date.parse(row.timestamp);
    } else if (isHumanTurn(row) && row.timestamp) {
      if (seenFirst && lastReply !== null) {
        wait += Math.max(0, Date.parse(row.timestamp) - lastReply) / 1000;
      }
      seenFirst = true;
      lastReply = null;
    }
  }
  return round(wait, 1);
}

/** @param {any[]} rows */
function timeSpan(rows) {
  const times = rows
    .map((row) => row?.timestamp && Date.parse(row.timestamp))
    .filter((t) => Number.isFinite(t));
  if (times.length === 0) return null;
  return { start: Math.min(...times), end: Math.max(...times) };
}

/**
 * The whole trial: per agent and in total.
 * @param {{ main: any[], subagents: { meta: any, rows: any[] }[], prices: any }} trial
 */
export function summarize({ main, subagents, prices }) {
  /** @type {Record<string, { runs: number, calls: any[] }>} */
  const groups = { [ORCHESTRATOR]: { runs: 1, calls: callsFrom(main) } };
  for (const { meta, rows } of subagents) {
    const name = meta?.agentType ?? "unknown";
    groups[name] ??= { runs: 0, calls: [] };
    groups[name].runs += 1;
    groups[name].calls.push(...callsFrom(rows));
  }

  /** @type {Record<string, any>} */
  const agents = {};
  for (const [name, group] of Object.entries(groups)) {
    agents[name] = { runs: group.runs, ...totalsOf(group.calls, prices) };
  }
  const all = Object.values(groups).flatMap((group) => group.calls);

  const span = timeSpan([main, ...subagents.map((s) => s.rows)].flat());
  const wallSeconds = span ? round((span.end - span.start) / 1000, 1) : 0;
  const waitSeconds = humanWaitSeconds(main);
  const pauseSeconds = limitPauseSeconds(main);

  return {
    started: span ? new Date(span.start).toISOString() : null,
    ended: span ? new Date(span.end).toISOString() : null,
    seconds: {
      wall: wallSeconds,
      waitingForDimitar: waitSeconds,
      pausedByUsageLimit: pauseSeconds,
      working: round(wallSeconds - waitSeconds - pauseSeconds, 1),
    },
    pricesFrom: prices.date,
    total: totalsOf(all, prices),
    agents,
  };
}

/** @param {number} n */
function round(n, digits = 4) {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}
