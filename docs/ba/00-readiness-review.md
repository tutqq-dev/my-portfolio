# 00 Readiness Review

| Item           | Value                                                                           |
| -------------- | ------------------------------------------------------------------------------- |
| Date           | 2026-12-13                                                                      |
| Reviewed by    | Business Analyst role (AI-assisted)                                             |
| Overall status | **Documents complete as drafts. All 24 decisions are decided (2026-12-13). No blocking decision. Awaiting Owner approval and 3 supplied inputs.** |
| Next gate      | Owner approves the documents; then `design.md` and `tasks.md` are written. Inputs I1 to I3 do not block this. |

## 1. Document status

| Document                                              | Status                | Completeness check                                                                                          | Reviewer action                         |
| ----------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `.kiro/specs/portfolio-rebuild/requirements.md` (v2.1) | Draft, format-valid   | 24 requirements, 21 NFR rows, 11 risks, 24 decisions (all decided), traceability matrix, format validator passed | Review and approve                      |
| `docs/ba/01-business-requirements.md`                  | Draft, complete       | Summary of the requirements                                                                                  | Read first                              |
| `docs/ba/02-content-and-copy-deck.md`                  | Draft, complete       | Every visible string, link, label, alt text, metadata value, and asset purpose; verified against code        | Confirm text (D8, D24 applied; D9, D10 assumed) |
| `docs/ba/03-visual-and-ux-specification.md`            | Draft, complete       | All tokens and stylesheet values, breakpoints, interaction catalogue, 6 wireframes. Colors not visually checked against a rendered page. | Compare with the live site (UAT-13)     |
| `docs/ba/04-password-tool-specification.md`            | Draft, complete       | Algorithm, rules, 20 vectors verified by execution in Node.js v26.14.0, 6 invalid vectors, test plan        | None unless the Owner wants other vectors |
| `docs/ba/05-acceptance-test-checklist.md`              | Draft, complete       | UAT-1 to UAT-24 covering R1 to R24 and the NFRs                                                              | Review the scenarios                    |
| `docs/ba/06-migration-and-backup-checklist.md`         | Draft, complete       | 25 save items, delete and keep lists, migration steps                                                       | Run section 2 before any deletion       |
| `docs/ba/README.md`                                    | Complete              | Index and reading order                                                                                     | None                                    |
| `.kiro/specs/portfolio-rebuild/design.md`              | Not started (by request) | n/a                                                                                                       | Write after approval                    |
| `.kiro/specs/portfolio-rebuild/tasks.md`               | Not started (by request) | n/a                                                                                                       | Write after the design                  |

## 2. Fact coverage check

| Category                                                   | Where recorded                               | Covered |
| ---------------------------------------------------------- | -------------------------------------------- | ------- |
| Routes (4) and redirect rule                               | Requirements R1                              | Yes     |
| Exact copy of Home, About, Projects, Résumé, Footer, Nav   | Copy deck sections 2 to 7                    | Yes     |
| URLs (profiles, blog, repository, credentials, demo)       | Requirements R11; copy deck                  | Yes     |
| Alt texts and accessible names                             | Copy deck sections 2 to 9                    | Yes     |
| Icon identities                                            | Copy deck (description and source id)        | Yes     |
| Asset names and byte sizes (16 files)                      | Requirements Asset Inventory; R12            | Yes     |
| Binary asset content                                       | Not reproducible; saved by S3 to S15         | By backup |
| Résumé text inside the PDF                                 | Not reproducible; saved by S5, S16           | By backup |
| Theme tokens, literal colors, typography, spacing       | Visual specification sections 2 to 4         | Yes     |
| Breakpoints and responsive rules                           | Visual specification section 8; R14          | Yes     |
| Animation numbers (wave, preloader, hover, particles)      | Visual specification sections 3 to 6         | Yes     |
| Password algorithm and 20 verified vectors                 | Password specification                       | Yes     |
| SEO tags, manifest, robots                                 | Copy deck section 8; R16                     | Yes     |
| Dependencies, versions, scripts, lint, format, browsers    | Requirements, Legacy Technical Reference     | Yes     |
| Test setup and test doubles                                | Requirements R19; Legacy Technical Reference | Yes     |
| Vercel settings                                            | Legacy repo has none; dashboard only (S22)   | Gap: input I2 outstanding |
| Git state and remotes                                      | Migration checklist section 1                | Yes     |

## 3. Corrections made while reading the code

| Finding                                                                                                                                               | Action                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Version 1.0 said exactly one letter is upper-cased. When the chosen index holds a symbol or a digit, no letter changes (for example input `007`).     | R17.6 and rule PW-5 corrected; vectors 11 and 14 added       |
| Version 1.0 had 7 password vectors. All 7 were re-run and confirmed. 13 more were added, including negative and over-32-bit hashes and the wrap-around word pair. | Annex D has 20 vectors                                      |
| Preloader after 1200 ms is not removed; it becomes an empty element with opacity 0.                                                                    | Recorded in the visual specification section 3               |
| Menu toggle accessible name comes from the UI library default (`Toggle navigation`).                                                                    | Recorded in the copy deck section 2.1                        |
| The résumé threshold (786 px) differs from the site breakpoint (767 px).                                                                               | Called out in the visual specification section 8             |
| Home social icons use `rgba(255, 255, 255, 0.972)` circles in the home variant but plain white icons in the footer.                                    | Recorded in the visual specification                         |

## 4. Decisions

On 2026-12-13 the Owner accepted the recommended default for all 24 decisions (D1 to D24). Every decision has the status "Decided (recommended default accepted), 2026-12-13". **No decision blocks development.** The full table with options is in the requirements document, section Open Decisions.

### 4.1 Former blocking decisions

| ID  | Decision                       | Decided outcome                                                                                           | Status                                                                  |
| --- | ------------------------------ | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| D1  | Build toolchain                | Vite                                                                                                      | Decided (recommended default accepted), 2026-12-13                      |
| D3  | Language                       | TypeScript                                                                                                | Decided (recommended default accepted), 2026-12-13                      |
| D8  | Content corrections            | Apply: "Material-UI" becomes "React-Bootstrap", "build with" becomes "built with", `MarcusTruong` becomes `Marcus Truong`. Old and new strings are in the copy deck, section 11. | Decided (recommended default accepted), 2026-12-13 |
| D9  | Job title and employer text    | Keep the current text unchanged                                                                           | Decided (recommended default accepted), 2026-12-13. Assumption A7; the Owner can revise. |
| D10 | Repository owner               | `marcustrng/portfolio`, as in the site text                                                               | Decided (recommended default accepted), 2026-12-13. Assumption A8; the Owner can revise. |

### 4.2 Other decisions

| ID  | Decision                    | Decided outcome                                                                  | Status                                             |
| --- | --------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------- |
| D2  | React version               | React 18 or 19 (follows D1); `design.md` fixes the version                       | Decided (recommended default accepted), 2026-12-13 |
| D4  | UI library                  | React-Bootstrap 2 and Bootstrap 5                                                | Decided (recommended default accepted), 2026-12-13 |
| D5  | Particles library           | `@tsparticles/react` 3, same visual values                                       | Decided (recommended default accepted), 2026-12-13 |
| D6  | PDF preview                 | Current `react-pdf` with a bundled worker                                        | Decided (recommended default accepted), 2026-12-13 |
| D7  | Test runner                 | Vitest (follows D1)                                                              | Decided (recommended default accepted), 2026-12-13 |
| D11 | Production branch           | `main`                                                                           | Decided (recommended default accepted), 2026-12-13 |
| D12 | License                     | No `LICENSE` file until the Owner chooses one                                    | Decided (recommended default accepted), 2026-12-13 |
| D13 | Heading structure           | One top-level heading per page                                                   | Decided (recommended default accepted), 2026-12-13 |
| D14 | Focus styling               | Restore a visible focus ring                                                     | Decided (recommended default accepted), 2026-12-13 |
| D15 | Unknown addresses           | Redirect to `/`                                                                  | Decided (recommended default accepted), 2026-12-13 |
| D16 | Hooks and CI                | Husky with lint-staged and GitHub Actions                                        | Decided (recommended default accepted), 2026-12-13 |
| D17 | Unrouted password tool      | Keep unrouted                                                                    | Decided (recommended default accepted), 2026-12-13 |
| D18 | Favicon and manifest icons  | Add 192x192 and 512x512 icons (the Owner supplies the images)                    | Decided (recommended default accepted), 2026-12-13 |
| D19 | Contact channel             | Social links only                                                                | Decided (recommended default accepted), 2026-12-13 |
| D20 | Analytics                   | None                                                                             | Decided (recommended default accepted), 2026-12-13 |
| D21 | Performance and accessibility targets | Accept the proposed targets                                            | Decided (recommended default accepted), 2026-12-13 |
| D22 | Third-party dependencies    | Self-host the font and the PDF worker; keep the contribution widget              | Decided (recommended default accepted), 2026-12-13 |
| D23 | Image optimization          | Compress the certificate and project images after a visual check                 | Decided (recommended default accepted), 2026-12-13 |
| D24 | Alternative text quality    | Use the descriptive alternative texts of the copy deck, sections 9 and 11.2      | Decided (recommended default accepted), 2026-12-13 |

## 5. Outstanding inputs (not decisions, not blocking)

These are items only the Owner can supply. None of them stops `design.md` from being written. Each has a fallback that applies until the item arrives.

| ID  | Input                                                              | Needed for                  | Fallback until supplied                                              |
| --- | ------------------------------------------------------------------ | --------------------------- | -------------------------------------------------------------------- |
| I1  | Location of the editable résumé source                             | Backup S16 (R22.4)          | Keep only the PDF and flag that it cannot be edited                  |
| I2  | Vercel project settings and any environment variables              | Backup S22 (R21.6, R22.8)   | Use the settings in R21.2; record the dashboard values when available |
| I3  | Confirmation that the PDF is the final résumé (assumption A4)      | Résumé page                 | Publish the current PDF; replace it later under R12.4                |

Smaller follow-ups from decided items, each with an applied default: the 192x192 and 512x512 icon image files (D18); the Owner's check of the alternative texts for `home-main.svg` and `about.png` after viewing the files (D24); the license choice (D12).

## 6. Assumptions the Owner can revise

| ID | Assumption                                                                                          | Related decision | If it changes                                                         |
| -- | --------------------------------------------------------------------------------------------------- | ---------------- | --------------------------------------------------------------------- |
| A7 | Employer, role, and city text is current (not verified)                                              | D9               | Edit the typewriter titles and the biography; update copy deck sections 3.1 and 4.1 |
| A8 | `https://github.com/marcustrng/portfolio` is the correct public repository (the git remote says `zicall/portfolio`) | D10 | Edit Site_Config; update the repository link, project card 1, and the README |
## 7. Limits of this review

- The documents were derived by reading the code and assets' metadata. The binary images, SVG artwork, and PDF content were not opened, so the descriptions of what they show are not recorded (except through their names and roles).
- The alternative texts for `home-main.svg` and `about.png` (D24) were proposed without viewing the files.
- Colors and spacing were taken from the stylesheets, not from a rendered page. UAT-13 closes this gap.
- No source code, configuration, or dependency was changed. The only changes are the documents under `docs/ba` and `requirements.md`.
- `design.md` and `tasks.md` do not exist yet, by instruction.

## 8. Go / no-go

| Gate                                            | Status                      |
| ----------------------------------------------- | --------------------------- |
| Requirements format valid                       | Pass                        |
| Facts preserved in documents                    | Pass (binaries by backup)   |
| Blocking decisions answered                     | **Pass: D1 to D24 decided 2026-12-13** |
| Owner approval of documents                     | Pending                     |
| Backup checklist executed                       | Pending (Owner)             |
| Ready to write `design.md`                      | **Yes, after Owner approval of the documents** (inputs I1 to I3 do not block) |
| Ready to delete legacy code                     | **No** (never before UAT passes and backup is done) |
