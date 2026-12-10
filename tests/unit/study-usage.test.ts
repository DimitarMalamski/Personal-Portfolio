import { describe, expect, it } from "vitest";
import prices from "../../docs/study/prices.json";
import {
  callsFrom,
  costOf,
  humanWaitSeconds,
  isHumanTurn,
  limitPauseSeconds,
  summarize,
  tokensOf,
} from "../../scripts/study/usage-lib.mjs";

// The study's cost and time numbers (docs/study/01-measuring/plan.md).

const reply = (
  id: string,
  time: string,
  model = "claude-opus-5-5",
  usage: Record<string, unknown> = { input_tokens: 10, output_tokens: 100 },
) => ({
  type: "assistant",
  timestamp: time,
  message: { id, model, usage },
});
const said = (time: string, text = "go on") => ({
  type: "user",
  timestamp: time,
  message: { role: "user", content: text },
});
const toolResult = (time: string) => ({
  type: "user",
  timestamp: time,
  message: { content: [{ type: "tool_result", content: "ok" }] },
});

describe("callsFrom", () => {
  it("counts a reply split over several rows once", () => {
    const rows = [
      reply("a", "2026-12-10T10:00:00Z"),
      reply("a", "2026-12-10T10:00:01Z"),
      reply("b", "2026-12-10T10:00:02Z"),
    ];
    expect(callsFrom(rows)).toHaveLength(2);
  });

  it("skips replies the app made itself", () => {
    expect(
      callsFrom([reply("a", "2026-12-10T10:00:00Z", "<synthetic>")]),
    ).toHaveLength(0);
  });
});

describe("costOf", () => {
  it("prices every kind of token", () => {
    const t = tokensOf({
      input_tokens: 1_000_000,
      output_tokens: 1_000_000,
      cache_read_input_tokens: 1_000_000,
      cache_creation_input_tokens: 2_000_000,
      cache_creation: {
        ephemeral_5m_input_tokens: 1_000_000,
        ephemeral_1h_input_tokens: 1_000_000,
      },
    });
    // Opus 5.5: 4 + 20 + 0.2 (read) + 5 (5m write) + 8 (1h write)
    expect(costOf("claude-opus-5-5", t, prices)).toBeCloseTo(37.2);
  });

  it("uses the long-prompt tier above 100,000 tokens", () => {
    const short = tokensOf({ input_tokens: 100_000, output_tokens: 0 });
    const long = tokensOf({ input_tokens: 100_001, output_tokens: 0 });
    expect(costOf("claude-haiku-5-5", short, prices)).toBeCloseTo(0.01);
    expect(costOf("claude-haiku-5-5", long, prices)).toBeCloseTo(0.05);
  });

  it("fails loudly for a model without a price", () => {
    const t = tokensOf({ input_tokens: 1, output_tokens: 1 });
    expect(() => costOf("claude-unknown", t, prices)).toThrow(/No price/);
  });
});

describe("waiting for Dimitar", () => {
  it("does not count tool results or app-added text as his turns", () => {
    expect(isHumanTurn(toolResult("2026-12-10T10:00:00Z"))).toBe(false);
    expect(isHumanTurn({ ...said("2026-12-10T10:00:00Z"), isMeta: true })).toBe(
      false,
    );
    expect(isHumanTurn(said("2026-12-10T10:00:00Z"))).toBe(true);
  });

  it("counts the gap before each answer, not the first request", () => {
    const rows = [
      said("2026-12-10T10:00:00Z", "/design-change ..."),
      reply("a", "2026-12-10T10:05:00Z"),
      said("2026-12-10T10:15:00Z", "approved"), // 10 minutes
      reply("b", "2026-12-10T10:20:00Z"),
      toolResult("2026-12-10T10:21:00Z"),
      reply("c", "2026-12-10T10:22:00Z"),
      said("2026-12-10T10:24:00Z", "accept"), // 2 minutes
    ];
    expect(humanWaitSeconds(rows)).toBe(720);
  });

  it("does not count messages the app sends in his place", () => {
    const at = "2026-12-10T10:00:00Z";
    expect(
      isHumanTurn(said(at, "<task-notification> <task-id>a1</task-id>")),
    ).toBe(false);
    expect(
      isHumanTurn(said(at, "I hit my usage limit while you were working")),
    ).toBe(false);
    expect(
      isHumanTurn({
        type: "user",
        timestamp: at,
        message: { content: [{ type: "text", text: "Approved." }] },
      }),
    ).toBe(true);
  });
});

describe("usage-limit pauses", () => {
  const limitNotice = (time: string) => ({
    type: "assistant",
    timestamp: time,
    message: {
      model: "<synthetic>",
      content: [{ type: "text", text: "You've hit your 5-hour limit" }],
    },
  });

  it("counts from the notice to the next real reply", () => {
    const rows = [
      said("2026-12-10T13:00:00Z", "/design-change ..."),
      reply("a", "2026-12-10T13:14:00Z"),
      limitNotice("2026-12-10T13:15:00Z"),
      said("2026-12-10T14:00:00Z", "I hit my usage limit while you were"),
      reply("b", "2026-12-10T14:00:05Z"),
    ];
    expect(limitPauseSeconds(rows)).toBe(2705);
    expect(humanWaitSeconds(rows)).toBe(0);
  });

  it("keeps the pause out of working time", () => {
    const main = [
      said("2026-12-10T13:00:00Z", "/design-change ..."),
      limitNotice("2026-12-10T13:10:00Z"),
      reply("a", "2026-12-10T13:40:00Z"),
      reply("b", "2026-12-10T13:50:00Z"),
    ];
    const { seconds } = summarize({ main, subagents: [], prices });
    expect(seconds).toEqual({
      wall: 3000,
      waitingForDimitar: 0,
      pausedByUsageLimit: 1800,
      working: 1200,
    });
  });
});

describe("summarize", () => {
  it("splits cost and runs by agent and adds them up", () => {
    const main = [
      said("2026-12-10T10:00:00Z"),
      reply("m1", "2026-12-10T10:01:00Z"),
      said("2026-12-10T10:11:00Z"),
      reply("m2", "2026-12-10T10:12:00Z"),
    ];
    const builderRun = (id: string, time: string) => ({
      meta: { agentType: "builder" },
      rows: [reply(id, time, "claude-opus-5-5")],
    });
    const result = summarize({
      main,
      subagents: [
        builderRun("b1", "2026-12-10T10:05:00Z"),
        builderRun("b2", "2026-12-10T10:20:00Z"),
        {
          meta: { agentType: "fact-checker" },
          rows: [reply("f1", "2026-12-10T10:21:00Z", "claude-sonnet-5-5")],
        },
      ],
      prices,
    });

    expect(result.agents.builder.runs).toBe(2);
    expect(result.agents.builder.calls).toBe(2);
    expect(result.agents["fact-checker"].models).toEqual(["claude-sonnet-5-5"]);
    expect(result.total.calls).toBe(5);
    expect(result.seconds.wall).toBe(21 * 60);
    expect(result.seconds.waitingForDimitar).toBe(10 * 60);
    expect(result.seconds.working).toBe(11 * 60);
    expect(result.pricesFrom).toBe(prices.date);
  });
});
