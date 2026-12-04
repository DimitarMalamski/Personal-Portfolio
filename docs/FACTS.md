# Facts

The only source for content on the site. **If it is not here, it does not go
on the site.** New facts are added only after Dimitar confirms them, with the
date and the source.

Status labels: **confirmed** (Dimitar confirmed it), **sourced** (from a
document or public profile, not yet discussed), **draft** (wording written
for Dimitar to approve).

## Person

| Fact | Status |
|---|---|
| Name: Dimitar Malamski | confirmed |
| Based in Eindhoven, the Netherlands; originally from Bulgaria | confirmed |
| Tagline: "I build software where art meets math." | confirmed |
| As a kid he wanted to be an artist and took drawing lessons for a few years; he also loved math and wanted to combine the two, which led him to computers | confirmed |
| Personal side: gym (mornings), fashion, mathematics, music | confirmed |
| Languages: Bulgarian (native), English (fluent, IELTS), Dutch (A1 done, starting A2 in December 2026), Russian (A2) | confirmed |

## Education

| Fact | Status |
|---|---|
| Mathematics high school "Academic Sergey Pavlovich Korolyov", Blagoevgrad, 2019–2024 | confirmed |
| High school diploma grade: 5.96 / 6.00 (confirmed by Dimitar, December 2026) | confirmed |
| SoftUni (Software University, private programming academy in Sofia): started 2021, alongside high school | confirmed |
| SoftUni diploma "Software Engineer with C#", April 2024, Excellent (6.00/6.00). His first diploma. | confirmed |
| SoftUni diploma "C# Full-Stack Developer", October 2026, Excellent (6.00/6.00) | confirmed |
| SoftUni is finished. After the first diploma (April 2024) he took about a two-year break; an extra course in summer 2026, after his second year at Fontys, completed the second diploma (October 2026). On the site: "2021 – 2024, then 2026". | confirmed |
| Fontys University of Applied Sciences, Bachelor of ICT, Eindhoven, since September 2024; graduation expected June 2028 | confirmed |
| Plans a master's, possibly at TU Delft (embedded systems or computer science). Not certain, so present it as a plan, not a fact. | confirmed |
| Self-studies calculus to prepare for the TU Delft bridging programme | confirmed |

### Fontys semesters (confirmed by Dimitar, December 2026)

| Semester | Dates | Projects on the site |
|---|---|---|
| 1 | Sep 2024 – Feb 2025 | none |
| 2, Software | Feb – Jun 2025 | Eventflow |
| 3, Full-Stack | Sep 2025 – Feb 2026 | CareerPath, SOFFT Dashboard |
| 4, Machine Learning | Feb – Jun 2026 | Student Dropout Predictor, Runway AI Stylist |
| 5, Internship | Sep 2026 – Feb 2027 | Keenfinity |

### Where each project came from (confirmed by Dimitar, December 2026)

- No project came from high school.
- SoftUni ran alongside high school; Blooms & Bakes Boutique is its one
  project on the site.
- Every other project is from Fontys, except Nanko, which was volunteer
  work on its own.
- The graph's arrows show only this: where each project came from. No
  project builds on another project. High school leads to Fontys.

## Now

| Fact | Status |
|---|---|
| Software Engineering Intern at Keenfinity Group (Inspiring Audio), Eindhoven, September 2026 – February 2027 | confirmed |
| The Keenfinity internship counts toward the Fontys Bachelor of ICT (confirmed by Dimitar, December 2026) | confirmed |
| Learning Dutch: A1 done, starting A2 in December 2026 | confirmed |
| Member of the IT committee of PROXY (Fontys ICT international student association) since July 2026 | confirmed |

## Work and projects

### Keenfinity: AI log diagnostics (internship, Sep 2026 – Feb 2027)

- An internal LLM-based tool that turns large conference-system log files
  into plain-English root-cause reports for support engineers; every claim is
  checked in code against a cited log line. *(confirmed)*
- He measured the document search on real historical logs: right about 1 in
  3 times. He added ranking by product line, document type and software
  version. *(confirmed)*
- He found and fixed a silent bug that switched off 2 features on every
  multi-file upload. *(confirmed)*
- Privacy by design: identifiers are masked before any call to an external
  LLM. *(confirmed)*
- **No** confidential details, internal names or repository links.

### Nanko (volunteer, Jun – Aug 2026)

- **Volunteer** work for an early-stage Bulgarian babysitting startup
  (confirmed 3 Dec 2026). Not freelance.
- Sole developer of a React Native / Expo app in TypeScript. *(confirmed)*
- Found that paid chat was only locked inside the app, not on the server,
  and reported it. *(confirmed)*
- 165 tests and CI. *(confirmed)*
- Private client repository: no link.

### Runway AI Stylist (Fontys, Apr – Jun 2026)

- Upload a garment, get outfit suggestions. 19 documented experiments.
  *(confirmed)*
- 90 targeted training images raised real-world garment-type accuracy from
  75.0% to 88.75% (80-image test set). *(confirmed)*
- MobileNetV3 replaced ResNet34 as the style model: best real-world style
  accuracy at about a fifth of the size. *(confirmed)*
- CLIP ranking cut bad recommendations from 6 to 1 out of 32. *(confirmed)*
- Style accuracy per step (clean test set / real photos): baseline
  0.8417 / 0.475; fine-tuning 0.9417 / 0.425; more targeted data
  0.8667 / 0.600; MobileNetV3 0.8167 / 0.625. *(sourced: the project's
  `development_summary.md`)*
- Live: https://outfit-recommendation-project.vercel.app (the backend on
  Hugging Face may need to wake up). Code:
  https://github.com/DimitarMalamski/outfit-recommendation-project

### Student Dropout Predictor (Fontys, Feb – Apr 2026)

- Predicts students at risk of dropping out. Without sensitive features it
  still reached 89.7% accuracy (F1 0.86); a 0.3 decision threshold caught
  91% of at-risk students. *(confirmed)*

### CareerPath (solo, Sep 2025 – Feb 2026)

- End date **February 2026** (confirmed 3 Dec 2026).
- Solo full-stack job platform: Java/Spring Boot, Angular, PostgreSQL;
  hexagonal architecture; AI job matching through OpenAI. *(confirmed)*
- 80%+ test coverage: unit, integration (Testcontainers), end-to-end
  (Playwright). GitLab CI with SonarQube and Trivy; Docker. *(confirmed)*
- Hardcoded secrets were cleaned from the repository in October 2026.
  *(confirmed)*
- Code: https://github.com/DimitarMalamski/CareerPath
- The screenshots in the repo's `docs/design/` folder are of the real,
  working app, not mockups (confirmed by Dimitar, 4 Dec 2026). The site's
  plate uses the jobs page.

### SOFFT Dashboard (team, Sep 2025 – Feb 2026)

- End date **February 2026** (confirmed 3 Dec 2026).
- Sales analytics dashboard for the client BAS World; React, Spring Boot,
  MySQL. *(confirmed)*
- Scrum Master in a team of six; built the Sales and Offers pages, the
  Overview filters and the GEO heatmap. *(confirmed)*
- Code: https://github.com/DimitarMalamski/SOFFT-Dashboard

### Eventflow (Fontys, Feb – Jun 2025)

- Calendar web app for national holidays, personal and shared events,
  reminders and invitations; C#, ASP.NET, SQL Server; clean architecture.
  *(sourced: text carried over from the previous site; confirm before
  adding new claims)*
- Code: https://github.com/DimitarMalamski/Eventflow

### Blooms & Bakes Boutique (SoftUni, Sep 2023 – Feb 2024)

- His **SoftUni graduation project**, for the ASP.NET Advanced course; it
  completed his first diploma (confirmed 3 Dec 2026).
- C# / ASP.NET web application. *(sourced: GitHub repository description)*
- Dates Sep 2023 – Feb 2024. *(sourced: LinkedIn)*
- Code: https://github.com/DimitarMalamski/Blooms-Bakes-Boutique

## Skills

Python, Java, C#, TypeScript, JavaScript, SQL; React, Angular, React Native,
Spring Boot, FastAPI, .NET; PyTorch, scikit-learn, pandas; Azure, Docker,
CI/CD. *(confirmed)*

## Contact

- GitHub: https://github.com/DimitarMalamski
- LinkedIn: https://www.linkedin.com/in/dimitar-malamski-a00253238/
- Email: as listed in `src/data/profile.ts`
- CV: `public/Dimitar_Malamski_CV.pdf` (must be the current version before
  going live)

## Never on the site

- Confidential details from Keenfinity (internal names, data, code).
- Claims Dimitar can't explain in an interview (for example, the wasmbox
  side project).
- Counts presented as achievements without context (for example, LeetCode
  totals).
- Titles that overstate (for example, "working directly with the CEO").

## Drafts awaiting approval

None. The one-line theorem for each project (`theorem` in `projects.ts`)
was approved by Dimitar as written, December 2026; a new or changed one
is a draft again until he approves it.

## Known differences between the code and these facts

To fix in a `content` branch:

1. CareerPath and SOFFT show "Sep 2025 – Jan 2026"; should be **Feb 2026**.
2. Nanko's category says "Freelance work"; should say **volunteer**.
3. Blooms & Bakes Boutique is missing; add it as a lemma (low-key).
4. §3 presents TU Delft as the next step; agreed to turn it into "Open
   problems" (graduation as Problem 3.1, the master's as Conjecture 3.2).
5. The lemma graph's columns follow dependency depth; agreed to order them
   by time.
