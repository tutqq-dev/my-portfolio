# 01 Business Requirements Document, Summary (Annex A)

| Item          | Value                                                                                  |
| ------------- | -------------------------------------------------------------------------------------- |
| Version       | 2.1 (draft for Owner approval)                                                         |
| Date          | 2026-12-13                                                                             |
| Business owner | Marcus Tự Trương                                                                      |
| Full detail   | `.kiro/specs/portfolio-rebuild/requirements.md` (the controlling document)             |
| Audience      | Sponsor and approver. Read this file first; use the requirements for detail.           |

## 1. Executive summary

The Owner has a public portfolio site at `https://tutqq.vercel.app`. The code behind it is old (a deprecated toolchain, duplicated and unfinished refactoring). The Owner will delete the code and rebuild the site from documents. The site must look and behave the same, keep its address, and become easier to maintain. A documentation set (this folder plus the spec) replaces the code as the source of truth.

## 2. Problem statement

| Problem                                                                   | Consequence                                                          |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| The build tool (Create React App) is deprecated.                          | No security or compatibility updates.                                |
| Refactoring work is uncommitted (59 paths).                               | A deletion would lose it.                                            |
| Facts live only in code (text, colors, algorithm, metadata).              | Cannot rebuild after deletion.                                       |
| Text and configuration contain inconsistencies ("Material-UI", two repository owners, two title spellings). | Unprofessional impression; broken link risk. |
| No analytics, no performance or accessibility targets.                    | The Owner cannot tell whether the site works well.                   |

## 3. Business objectives

| ID   | Objective                                                      |
| ---- | -------------------------------------------------------------- |
| BO-1 | Present the Owner's professional identity clearly              |
| BO-2 | Show evidence of ability (projects, certifications, activity)  |
| BO-3 | Provide the résumé in the browser and as a download            |
| BO-4 | Offer ways to follow or contact the Owner                      |
| BO-5 | Be found and shared well at a stable address                   |
| BO-6 | Keep the site cheap to maintain and rebuildable from documents |
| BO-7 | Serve every Visitor on any device, including assistive tools   |
| BO-8 | Keep the hidden password generator working                     |

Success measures are in the requirements document (section Business Objectives and Success Measures).

## 4. Scope in one page

| In scope                                                                                      | Out of scope                                           |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Four pages: Home `/`, About `/about`, Projects `/project`, Résumé `/resume`                    | Visual redesign                                        |
| Navigation bar, footer, preloader, particle background                                         | New pages, blog engine, contact form (see D19)         |
| Content: 2 projects, 3 certifications, 10 skills, 5 tools, 3 social links                      | A back end, accounts, databases                        |
| SEO metadata, manifest, robots file                                                            | Translation to other languages                         |
| Hidden password generator (algorithm and interface)                                            | Changes to the Owner's text, except the D8 corrections |
| Tests, quality checks, deployment on Vercel, backup checklist                                  | Operating the Vercel account                           |

## 5. Stakeholders

| Stakeholder  | Interest                                    | Role in this project |
| ------------ | ------------------------------------------- | -------------------- |
| Owner        | Image, low effort, no loss of content       | Sponsor and approver |
| Maintainer   | Clear documents, repeatable build           | Builder              |
| Visitors     | Fast, readable, trustworthy site            | Audience             |

## 6. Main requirements by epic

| Epic                                 | Requirements | Headline                                                                                              |
| ------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------- |
| A Site structure and navigation      | R1 to R4     | Four stable addresses, preloader of 1.2 s, fixed navigation bar, footer with credit and social links |
| B Public pages                       | R5 to R8     | Home, About, Projects, Résumé with exact content                                                      |
| C Shared presentation                | R9, R10      | One card, one icon grid, one social list; animated particles                                          |
| D Content and assets                 | R11, R12     | Content as data; 16 binary files named and saved                                                      |
| E Design, responsive, accessibility  | R13 to R15   | Documented theme; one breakpoint (767 px); accessible by keyboard and screen reader                    |
| F Discoverability                    | R16          | Title, description, social previews, manifest, robots                                                 |
| G Hidden utilities                   | R17, R18     | Password algorithm reproduced exactly with 20 verified examples                                       |
| H Delivery and operations            | R19 to R24   | Tests, quality gates, Vercel deployment, backup, documentation, improvements                          |

## 7. Business rules (summary)

1. Every outbound link opens in a new tab with `rel="noopener noreferrer"`.
2. Owner identity values are defined once.
3. Content changes are data edits.
4. The password tool is never reachable.
5. One résumé file serves both preview and download.
6. Unknown addresses go to Home (unless D15 changes this).
7. Nothing is deleted until it is documented or saved.

The full list (BR-1 to BR-10) is in the requirements document.

## 8. Constraints, assumptions, dependencies

- Constraints: keep `https://tutqq.vercel.app`; binary assets cannot be regenerated; password output must match the legacy output for every digit string; one-person team; documents approved before development.
- Assumptions: static site; current visual design stays; the PDF is final; GitHub contribution widget is acceptable.
- Dependencies: Vercel, GitHub, Coursera, Viblo, Facebook, LinkedIn, Google Fonts, cdnjs.

## 9. Key risks

| Risk                                                   | Mitigation                                                       |
| ------------------------------------------------------ | ---------------------------------------------------------------- |
| Deleting before saving uncommitted work and assets     | `06-migration-and-backup-checklist.md`; deletion gate R22.11     |
| Rebuilt site looks different                           | Visual specification; side-by-side check (UAT-13)                |
| Password output changes                                | 20 verified vectors; frozen baseline; property tests             |
| Deprecated toolchain                                   | Decided (D1): Vite                                               |
| Text errors and repository-owner confusion             | Decided (D8, D10); D10 is a revisable assumption                 |

## 10. Decisions the Owner must make

All 24 decisions (D1 to D24) are decided: on 2026-12-13 the Owner accepted the recommended default for each. Examples: D1 Vite, D3 TypeScript, D8 apply the content corrections, D9 keep the job title and employer text, D10 repository owner `marcustrng/portfolio`. D9 and D10 are assumptions the Owner can revise. No decision is blocking. Three inputs remain outstanding (editable résumé source, Vercel settings, confirmation that the PDF is final). The complete table is in the requirements document and in `00-readiness-review.md`.

## 11. Approval path

1. The Owner reads this summary and `00-readiness-review.md`.
2. The Owner supplies the outstanding inputs when available (they do not block the approval).
3. The Owner approves the requirements (version 2.x) and the documents in this folder.
4. The Maintainer writes `design.md` and `tasks.md`, then builds.
5. The Owner runs `05-acceptance-test-checklist.md`, then follows `06-migration-and-backup-checklist.md` to delete the legacy code.
