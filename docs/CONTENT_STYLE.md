# Content style

How text on the site is written. What may be said is in
[FACTS.md](FACTS.md); this document is about how to say it.

## Voice

- **First person, plain and direct**, like a confident student explaining his
  work to an engineer: "I measured the document search on real logs."
- **Short sentences, everyday words.** If a simpler word works, use it.
- **Honest.** No inflated claims, no buzzwords ("passionate", "leveraged",
  "cutting-edge"), no claims Dimitar couldn't explain in an interview.
- **Specific over general:** a real number or a concrete action beats an
  adjective.
- British or American spelling are both fine; be consistent within a page.

## The paper vocabulary

The site is a math paper, so its structure has fixed words. Use them only in
their role:

| Label | Means | Example |
|---|---|---|
| **Definition** | Who Dimitar is | "Definition 1.1." |
| **Remark** | A side note to a statement | "Remark 1.2." |
| **Axiom** | A starting point the work came from (schools) | "A.1 High school" |
| **Theorem** | A main project, stated as its lesson | "Theorem 2.1 (Runway AI Stylist). Real-world data beats a clean test score." |
| **Lemma** | A smaller, supporting project | "Lemma 2.6 (Nanko)." |
| **Proof** | What was done and measured, ending in ∎ | |
| **Problem / Conjecture** | What's next: certain (problem) or hoped-for (conjecture) | "Conjecture 3.2. A master's, possibly at TU Delft." |
| **Figure** | A captioned graph or chart | "Figure 2. What led to what." |

Numbering is automatic (`2.1`, `2.2`, …); never number by hand.

## Theorem lines

A project's theorem is its **lesson in one sentence**, not a description:

- Good: "Measure before you trust." / "Security belongs on the server."
- Not: "An AI-powered log analysis tool." (that's a summary, not a lesson)

Keep it under about ten words, true to what the proof shows, and in plain
language. Theorem lines are drafts until Dimitar approves them.

## Proofs

- Three or four short sentences: what it is, what he did, what he measured,
  what changed.
- Lead with the action and the result. Put the key number in a highlighter
  mark (`==75.0% to 88.75%==`).
- Every number needs its context (out of what, measured on what).

## Hand marks

The syntax is in [DESIGN_SYSTEM.md §5.3](DESIGN_SYSTEM.md#53-hand-marks-componentsmarkedtsx).
Use at most one or two per statement, only on the words that carry the point.

## Formatting rules

- **Write sentences, not lists of tags.** "Internship at Keenfinity, Sep 2026
  – Feb 2027." not "Keenfinity · Intern · 2026".
- No middle-dot meta strings, except the fixed role line on the link-preview image.
- No arrows on links; link text says where it goes ("View the code").
- Dates: "Sep 2025 – Feb 2026" (short month, en dash with spaces). A single
  year when that's all that's known.
- Numbers: "80%", "1 in 3", "6 to 1 out of 32". Spell out numbers under ten
  in prose unless they're measurements.
- Avoid stacked hyphenated phrases ("product-, document-type- and
  version-aware"); write it out ("ranking by product line, document type and
  software version").
- Sentence case for headings and buttons.
