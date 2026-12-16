# 0005. One folder per part of the site

- **Status:** accepted
- **Date:** December 2026
- **Context:** the site grew from one page into a hero, four sections,
  project pages and a design-system appendix. All 33 components sat in one
  flat `src/components/` folder, all styles in one 2,400-line
  `globals.css`, and `/system` in one 700-line file. Finding the code for
  one part meant searching the whole repo, and every change touched the
  same big files.
- **Decision:** `src/features/<part>/` holds each part's components, logic
  and CSS (hero, definition, theorems, open-problems, references,
  project-page, system). `src/components/` and `src/styles/` keep only what
  two or more parts share. `globals.css` imports every CSS file in the old
  cascade order (the compiled CSS stayed byte-for-byte the same).
- **Alternatives:**
  - Keep the flat folders: fine at ten files, slow at forty.
  - CSS Modules per component: stronger isolation, but the styles share
    tokens, print rules and cross-part selectors (hand marks inside
    statements), and the move would have changed the compiled CSS.
  - Split by type (`components/hero/…`, `styles/hero.css`): two places to
    look for one part.
- **Consequences:** a new part of the site is a new folder plus one
  `@import` line in `globals.css`. When a component starts being used by a
  second part, it moves to `src/components/`. Cascade order still matters:
  a new CSS file goes where its rules should win.
