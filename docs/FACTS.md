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
| Tagline: "Software that works, with a bit of style." (chosen by Dimitar, December 16, 2026; replaces "I build software where art meets math.") | confirmed |
| As a kid he wanted to be an artist and took drawing lessons for a few years; he also loved math and wanted to combine the two, which led him to computers | confirmed |
| Personal side: gym (mornings), fashion, mathematics, music | confirmed |
| Languages: Bulgarian (native), English (fluent, IELTS), Dutch (A1 done, starting A2 in December 2026), Russian (A2) | confirmed |

## Education

| Fact | Status |
|---|---|
| Mathematics high school "Academic Sergey Pavlovich Korolyov", Blagoevgrad, 2019–2024 | confirmed |
| High school diploma grade: 5.96 / 6.00 (confirmed by Dimitar, December 2026) | confirmed |
| SoftUni (Software University, private programming academy in Sofia): started 2021, alongside high school | confirmed |
| He first learned to code in high school; SoftUni (from 2021) was programming at a more advanced level. So SoftUni is not "his first line of code". (Confirmed by Dimitar, December 2026.) | confirmed |
| SoftUni diploma "Software Engineer with C#", April 2024, Excellent (6.00/6.00). His first diploma. | confirmed |
| SoftUni diploma "C# Full-Stack Developer", October 2026, Excellent (6.00/6.00) | confirmed |
| SoftUni is finished. After the first diploma (April 2024) he took about a two-year break; an extra course in summer 2026, after his second year at Fontys, completed the second diploma (October 2026). On the site: "2021 – 2024, then 2026". | confirmed |
| Fontys University of Applied Sciences, Bachelor of ICT, Eindhoven, since September 2024; graduation expected June 2028 | confirmed |
| Plans a master's, possibly at TU Delft (embedded systems or computer science). Not certain, so present it as a plan, not a fact. | confirmed |
| Self-studies calculus to prepare for the TU Delft bridging programme. On the site, TU Delft is named only in §3; elsewhere it says "to prepare for a master's" (Dimitar, December 16, 2026). | confirmed |

### Fontys semesters (confirmed by Dimitar, December 2026)

| Semester | Dates | Projects on the site |
|---|---|---|
| 1 | Sep 2024 – Feb 2025 | none |
| 2, Software | Feb – Jun 2025 | Eventflow |
| 3, Full-Stack | Sep 2025 – Feb 2026 | CareerPath, SOFFT Dashboard |
| 4, Machine Learning | Feb – Jun 2026 | Student Dropout Predictor, Runway AI Stylist |
| 5, Internship | Sep 2026 – Feb 2027 | Keenfinity |

The bachelor has eight semesters, two a year from September 2024 to June
2028 *(confirmed by Dimitar, December 8, 2026; used by §3's figure, spec
0006)*. Semesters 6, 7 and 8 have no names or dates here yet, so the site
gives them none.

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

The "Build" entries marked *sourced* (CareerPath, Eventflow, Runway,
Blooms & Bakes) were checked again against the code on 8 Dec 2026, at
Dimitar's request, and all match: CareerPath's ports, services,
controllers, JWT filter, JPA adapters, PostgreSQL, OpenAI and
`/topic/jobs`; Eventflow's seven projects, references, MSTest and Moq,
SqlClient and no Entity Framework; Runway's FastAPI `/recommend`, CLIP
check, ResNet34 type model, MobileNetV3 style model, CLIP ranking and
Next.js frontend; Blooms & Bakes' Web → Core → Infrastructure, EF Core
with SQL Server, Identity, the Admin and Identity areas and NUnit tests.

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
- The build diagram on its page may show the flow Log files → Masking →
  Document search → External LLM → Claim check → Report (approved by
  Dimitar, December 2026). *(confirmed)*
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
- The idea came from his interest in fashion. *(confirmed by Dimitar,
  December 2026)*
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
- Build, *(sourced: the GitHub repo)*: a Next.js frontend
  (`app/frontend/runway-ai-stylist/`) calls a FastAPI backend
  (`app/backend/main.py`, `POST /recommend`). The backend first checks with
  CLIP that the photo shows a supported garment
  (`validate_clip_supported_garment`), then predicts the garment type
  (ResNet34, `type_resnet34_extra_data.pth`) and style (MobileNetV3,
  `style_mobilenet_v3_large_*.pth`; both in `app/backend/src/config.py`),
  then recommends with a style filter and CLIP ranking
  (`"multi_label_style_filter_with_clip_ranking"`) over catalogue CLIP
  embeddings (`app/backend/data/catalogue_embeddings.pt`).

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
- The screenshots in the repo's `docs/design/` folder show the early
  design (October 2025); the finished app is orange (Dimitar, 8 Dec 2026).
  The site's screenshots were taken on 8 Dec 2026 from the real frontend,
  run locally in its built-in e2e mode with sample jobs and a sample
  profile (no backend), so their data is sample data.
- Build (for the project page's diagram), *(sourced: the project's code,
  `backend/src/main/java/com/careerpath/`)*:
  - The domain holds the model and 5 ports (`domain/port/`: AiJobMatcherPort,
    JobListingRepositoryPort, JobSkillRepositoryPort, ProfilePersistencePort,
    UserOnboardingPort).
  - 6 application services (`application/service/`).
  - REST API: JobController (`/api/jobs`) and ProfileController
    (`/api/profile`) (`interfaces/api/`).
  - JWT security: a filter on each request (`security/jwt/JwtAuthFilter.java`,
    a OncePerRequestFilter) that uses the onboarding port.
  - 3 JPA repository adapters implement the persistence ports
    (`infrastructure/persistence/jpa/adapter/`); the database is PostgreSQL
    (`backend/src/main/resources/application-*.properties`).
  - The AI adapter implements the AI matcher port and calls the OpenAI API
    (`infrastructure/ai/AiJobMatcherAdapter.java`, `OpenAiHttpClientConfig.java`).
  - WebSocket: new job listings are sent live on `/topic/jobs`
    (`application/event/JobListingEventListener.java`,
    `infrastructure/websocket/WebSocketConfig.java`).
- Build: the CI pipeline (for the project page's pipeline figure),
  *(sourced: the project's `.gitlab-ci.yml` and the files it includes,
  `.gitlab/ci/feature.yml`, `.gitlab/ci/dev.yml` and `.gitlab/ci/main.yml`,
  read 8 Dec 2026)*. GitLab CI runs only on `feature/*` branches, `dev`
  and `main`, and each runs its own part:
  - Feature branches (`feature.yml`), in this order: lint (ESLint for the
    frontend, Checkstyle for the backend); build (the Angular production
    build, the Gradle build); unit tests (Vitest with coverage for the
    frontend, the backend tests with a JaCoCo coverage report, integration
    tests left out); then SonarQube analysis of the backend and the
    frontend, with the test and coverage reports.
  - `dev` (`dev.yml`): build, then the integration tests on Testcontainers
    Cloud, then a Trivy scan of the build images (`node:20`,
    `gradle:8.5-jdk17`; allowed to fail).
  - `main` (`main.yml`): Docker images of the backend and the frontend
    (for amd64 and arm64), pushed to Docker Hub, then deployed to a
    Raspberry Pi over SSH with `docker compose`.
  - The Playwright end-to-end tests (`npm run e2e` in `frontend/`) are not
    part of the pipeline.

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
- Build, *(sourced: the `.csproj` files of the solution in
  `D:\Fontys\Year 1\Semester 2\Individual project\Individual project - Codebase`)*:
  seven projects: Eventflow (ASP.NET MVC web app, .NET 8), ViewModels,
  DTOs, Application, Domain, Infrastructure, Tests. References: Eventflow →
  Application, Domain, DTOs, Infrastructure, ViewModels; Application →
  Domain, DTOs; Infrastructure → Domain, DTOs; Tests → Application,
  Domain, DTOs, ViewModels. Domain, DTOs and ViewModels reference nothing.
  Tests use MSTest and Moq.
- Data access uses SQL Server through Microsoft.Data.SqlClient, **not**
  Entity Framework (no EF package or DbContext in the code;
  `Eventflow.Infrastructure/Data/DbHelper.cs`). *(sourced)* The site no
  longer lists Entity Framework.

### Blooms & Bakes Boutique (SoftUni, Sep 2023 – Feb 2024)

- His **SoftUni graduation project**, for the ASP.NET Advanced course; it
  completed his first diploma (confirmed 3 Dec 2026).
- C# / ASP.NET web application. *(sourced: GitHub repository description)*
- Dates Sep 2023 – Feb 2024. *(sourced: LinkedIn)*
- Code: https://github.com/DimitarMalamski/Blooms-Bakes-Boutique
- Build, *(sourced: the `.csproj` files and `Program.cs` in the GitHub
  repo)*: four projects: the web app (ASP.NET MVC with areas and ASP.NET
  Core Identity) → Core → Infrastructure (Entity Framework Core,
  SQL Server); Tests (NUnit) reference all three.

## How the site is made

- The site's design is changed with five Claude Code agents (inspiration
  scout, design director, builder, visual critic, fact checker) and two
  approvals by Dimitar; see docs/AGENTS.md. *(confirmed)*
- This setup is **stage 1**. He plans to grow it, stage by stage, into a
  multi-agent architecture that is good at making websites, and to use the
  portfolio to show his knowledge of AI and agent architectures. *(confirmed
  by Dimitar, December 2026)*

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
