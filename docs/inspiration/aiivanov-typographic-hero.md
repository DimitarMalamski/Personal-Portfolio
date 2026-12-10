# Aleksandar Ivanov: huge type, one big visual

- **Link:** https://aiivanov.dev/
- **Seen:** December 2026. Opened in a browser pane that ran in the
  background (about 2 animation frames a second), so timings below are
  slower than real. The order of events and the mechanisms were read from
  the page's own markup and styles; the coordinator saw it at normal speed.
- **Technique:**
  1. **Intro screen.** A full-screen black layer (scrolling locked with a
     `scroll-disabled` class) shows the name in bold uppercase sans. The
     letters arrive one by one, left to right, each fading from grey to
     white and settling from a small offset. When the name is complete,
     two stacked full-screen layers (one dark, one light) are wiped away
     with animated `clip-path` polygons, a two-colour curtain.
  2. **Edge-to-edge type.** Two words fill the full width as giant black
     uppercase. Each letter is its own element in a flex row with
     `justify-content: space-between`, and the size is set in container
     units (`16.8cqw`, `18.3cqw`, the hero is a size container), so each
     word spans the width exactly at every screen size. Three tiny
     uppercase labels above it act like a kicker.
  3. **Letters rise from a slot.** Every letter sits in a mask with
     `overflow: clip` and starts at `translateY(100%)`; the timeline
     moves them up in a stagger, so the words appear to rise out of a
     line. This is GSAP's SplitText pattern.
  4. **One big visual.** Under the words, a rounded, full-width video
     (a Mux player, muted, with a mute toggle). On wide screens it is a
     separate full-height section whose wrapper starts with a `clip-path`
     collapsed to its bottom edge and opens upward; the coordinator saw it
     open in horizontal strips like blinds.
  5. **Statement, then work.** A large statement heading, a small
     "(ABOUT ME)" label in brackets and two short paragraphs; further down,
     large project imagery driven by scroll.
- **Stack, visible in the page's scripts:** Next.js (Turbopack build),
  GSAP with ScrollTrigger and SplitText, Lenis smooth scrolling, Motion,
  Tailwind, a licensed grotesque (Suisse Intl), Mux for video. An
  `sr-only` header holds the real h1 and a description for screen readers
  and search engines, while the visible words are split into letters.

## Why it works

- **Confidence through scale.** Two words at full width say "this is
  who I am" before anything is read. It feels like Apple because there is
  one message per screen, set very large, with lots of black around it.
- **One visual, not many.** The video is the only picture in the first
  screen; everything else is type.
- **Motion has a direction.** Letters rise, curtains wipe, the video opens
  upward. Every move says "the page is opening", not "look at me".
- **Exact fit.** Container units plus space-between make the words look
  set by hand for each screen; nothing wraps or leaves a ragged edge.

## How it would translate to the notebook

Borrow the *confidence*, not the look:

- **The name, set as a title page, but large.** "Dimitar Malamski" in
  STIX Two Text, sized with `cqw` so it fills the content column from the
  red margin line to the right gutter (as `.bleed` figures already do).
  A serif at this size reads like the title of a book, not a tech brand.
  It must stay on the type scale's spirit: one deliberate exception for
  the hero, documented in DESIGN_SYSTEM §5.6.
- **Letters rise from the ruled line.** Each letter in a mask on a
  `--rule` baseline, rising 100% in a 40ms stagger, about 600ms in total,
  CSS only, gated by `html[data-motion]` like the project cover. No
  intro screen: the h1 is in the HTML and visible without JavaScript.
- **One big visual = the drawing.** The Fourier drawing becomes the one
  large figure under (or behind) the name, at near full width, with
  "Figure 0." as a caption. It replaces the video's role.
- **A reveal in strips becomes ruled lines.** Instead of blinds, the
  graph paper fades in line by line, top to bottom (a `clip-path` or
  mask stepping in 20px rows, the grid size), once, in under a second.
- **The statement heading** maps to Definition 1.1 in §1, which already
  plays the "about me" role; no new section needed.

## What not to copy

The black screen, the uppercase grotesque, the hot-pink accent, the
words and statement text, the video, the marquee, the hamburger menu,
the curtain colours. Not SplitText's markup either: our letters can be
spans written by the server.

## Risks

- **The intro makes recruiters wait.** The page locks scrolling until the
  name finishes. Our rule (§6) is that content never waits for motion:
  no loader, no scroll lock, everything readable at first paint.
- **Split letters and screen readers.** Splitting a word into letters
  makes it read letter by letter; they solve this with a hidden h1. We
  would keep one real h1 with the full name and hide only the visual
  letters (`aria-hidden`), or animate whole lines instead.
- **Speed.** GSAP, SplitText, Lenis, Motion and a video player are heavy
  for a first screen; a Mux video is the LCP risk. We can do the same
  moves with CSS (masks, `clip-path`, scroll-driven animations).
- **Smooth scrolling (Lenis)** changes how the wheel feels; our system
  says no scroll-jacking. Skip it.
- **Giant type on phones.** Two words at 17–18cqw work in English
  uppercase; a long serif name at full width may become small on a
  phone. Test 360px: the name may need two lines (given name / family
  name), each fitted separately.
