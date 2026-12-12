# 06 Migration and Backup Checklist (Annex F)

| Item        | Value                                                                                          |
| ----------- | ---------------------------------------------------------------------------------------------- |
| Version     | 2.0 (draft for Owner review)                                                                   |
| Date        | 2026-12-13                                                                                     |
| Requirement | R22, BR-10, risk K1                                                                            |
| Rule        | Do not delete anything in the legacy repository until every "Must save" item below is checked and the rebuilt site has passed `05-acceptance-test-checklist.md` (R22.11). |

## 1. State of the legacy repository at analysis time (2026-12-13)

| Fact                          | Value                                                                                                                                  |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Location                      | `d:\StudyPlace\Projects\portfolio`                                                                                                     |
| Current branch                | `refactor/portfolio-structure`                                                                                                         |
| Branch `HEAD`                 | `0a0cdec` "init PasswordGenerator.js", equal to `master` and `origin/master`                                                           |
| Local branches                | `master`, `refactor/portfolio-structure`                                                                                               |
| Remote branches               | `origin/master`, `origin/develop`, `origin/release` (and `origin/HEAD` pointing to `origin/master`)                                    |
| Remote `origin`               | `https://github.com/zicall/portfolio.git` (the site configuration names `https://github.com/marcustrng/portfolio`; D10 decided: `marcustrng/portfolio`, a revisable assumption)           |
| Uncommitted work              | 59 changed paths when the analysis started (renames, deletions, modifications, and untracked files); the new `docs/` folder adds one more. **None of it is committed.** |
| Stashes                       | None                                                                                                                                   |
| Missing config files          | No `vercel.json`, no `.nvmrc`, no `LICENSE`                                                                                            |
| Empty folder                  | `Images/` (empty; its former file `readme-img.png` was renamed to `public/og-image.png` in the uncommitted work)                       |
| Node.js used for analysis     | v26.14.0 (no version is pinned in the repository)                                                                                      |

Why the uncommitted work matters: `master` still has the pre-refactor layout (files such as `src/components/Home/Home.js`). The refactored files (`src/config`, `src/data`, `src/styles`, `src/utils`, `src/hooks`, new components and tests, `.gitignore`, `.prettierrc`) exist only on disk. The `.kiro` folder and `docs/` are also untracked.

## 2. Must save before deletion

Mark each line when done and write where the copy lives.

| #   | Item                                                                    | Why                                                                                              | Saved to (fill in) | Done |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------ | ---- |
| S1  | Whole directory including `.git`, as a `git bundle --all` file or a zip  | Full-fidelity safety copy (R22.2)                                                                |                    | [ ]  |
| S2  | The uncommitted refactor work: commit it on `refactor/portfolio-structure` and push, or keep the zip of S1 | The refactor is not in history (R22.1)                                  |                    | [ ]  |
| S3  | `src/Assets/about.png`                                                  | Binary asset, cannot be regenerated (R12.1)                                                      |                    | [ ]  |
| S4  | `src/Assets/avatar.svg`                                                 | Same                                                                                             |                    | [ ]  |
| S5  | `src/Assets/CV_TruongQuangQuocTu.pdf`                                   | Same; the published résumé                                                                       |                    | [ ]  |
| S6  | `src/Assets/home-bg.jpg`                                                | Same                                                                                             |                    | [ ]  |
| S7  | `src/Assets/home-main.svg`                                              | Same                                                                                             |                    | [ ]  |
| S8  | `src/Assets/pre.svg`                                                    | Same                                                                                             |                    | [ ]  |
| S9  | `src/Assets/Certificate/CloudApplicationDevelopmentFoundations.png`     | Same                                                                                             |                    | [ ]  |
| S10 | `src/Assets/Certificate/IBMDevOpsandSoftwareEngineering.png`            | Same                                                                                             |                    | [ ]  |
| S11 | `src/Assets/Certificate/IBMFullStackSoftwareDeveloper.png`              | Same                                                                                             |                    | [ ]  |
| S12 | `src/Assets/Projects/best-practice.png`                                 | Same                                                                                             |                    | [ ]  |
| S13 | `src/Assets/Projects/portfolio.png`                                     | Same                                                                                             |                    | [ ]  |
| S14 | `public/favicon.png`                                                    | Same (24x24 icon)                                                                                |                    | [ ]  |
| S15 | `public/og-image.png`                                                   | Same; link-preview image (in git only as `Images/readme-img.png` on `master`)                     |                    | [ ]  |
| S16 | The editable source of the résumé (Word, Google Docs, LaTeX, and so on), if it exists outside the repository | A PDF cannot be edited well (R22.4); ask the Owner to locate it |   | [ ]  |
| S17 | `.kiro/specs/portfolio-refactor/` and `.kiro/specs/portfolio-rebuild/`  | Earlier spec and this spec; untracked (R22.5)                                                    |                    | [ ]  |
| S18 | `docs/ba/` (all files of this documentation set)                        | Source of truth for the rebuild (R22.5)                                                          |                    | [ ]  |
| S19 | `src/utils/__fixtures__/baselinePasswordAlgorithm.js`                   | Frozen reference algorithm (R22.6, C4)                                                           |                    | [ ]  |
| S20 | `src/utils/passwordGenerator.test.js` and `src/utils/passwordGenerator.js` | Tests and current implementation of the password algorithm                                    |                    | [ ]  |
| S21 | `package.json` and `package-lock.json`                                  | Exact dependency versions (R22.7); the lock file is about 1 MB and is excluded from formatting   |                    | [ ]  |
| S22 | Vercel dashboard settings: project name, framework preset, install, build, and output settings, domain `tutqq.vercel.app`, environment variables (if any), Git connection, deployment protection | Not stored in code (R21.6, R22.8)  |  | [ ]  |
| S23 | GitHub repository settings: default branch, branch protection, secrets, webhooks, Pages or other integrations | Not stored in code (R22.8)                                              |                    | [ ]  |
| S24 | Remote branches `origin/develop` and `origin/release` (fetch them into the bundle: `git fetch --all` before S1) | History of earlier releases (R22.9)                               |                    | [ ]  |
| S25 | A list of the accounts and URLs the Owner needs: Coursera credential pages, Viblo profile, LinkedIn, Facebook, GitHub profile | Content depends on them (dependencies X2 to X7)                   |                    | [ ]  |

Suggested commands for S1, S2, and S24 (the Owner runs them; this documentation task did not run them):

```powershell
cd d:\StudyPlace\Projects\portfolio
git fetch --all
git bundle create ..\portfolio-all.bundle --all
robocopy . ..\portfolio-full-copy /E /XD node_modules build
```

The bundle holds committed history only. The folder copy keeps `.git` and the untracked files together, so run both.

## 3. Facts that exist only in code, and where the documents record them

| Fact                                                          | Recorded in                                             |
| ------------------------------------------------------------- | ------------------------------------------------------- |
| All visible text, links, alt texts, labels                    | `02-content-and-copy-deck.md`                           |
| Theme tokens, colors, spacing, breakpoints, animations        | `03-visual-and-ux-specification.md`                     |
| Password algorithm and test vectors                           | `04-password-tool-specification.md`                     |
| Routes, redirects, behaviors                                  | `requirements.md`, R1 to R10                            |
| Metadata, manifest, robots                                    | `02-content-and-copy-deck.md` section 8; R16            |
| Dependency names and versions                                 | `requirements.md`, Legacy Technical Reference           |
| Lint, format, browser-target, test configuration              | `requirements.md`, Legacy Technical Reference           |
| `.gitignore`, `.prettierrc`, `.prettierignore` content        | `requirements.md`, Legacy Technical Reference           |
| Particle settings                                             | `03-visual-and-ux-specification.md` section 5           |
| Earlier refactor decisions (defect list, dead code list)      | `.kiro/specs/portfolio-refactor/` (save under S17)       |
| Binary files                                                  | Not recorded; saved under S3 to S15                     |
| Résumé content (text inside the PDF)                          | Not recorded; saved under S5 and S16                    |
| Contents of the Vercel and GitHub dashboards                  | Not recorded; saved under S22 and S23                   |

## 4. Safe to delete (after section 2 is complete)

| Item                                           | Reason                                                                                                  |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `node_modules/`                                | Reinstalled from `package-lock.json`; large and regenerable                                             |
| `build/`                                       | Generated by the production build; ignored by git                                                       |
| `coverage/`, `npm-debug.log*`, `.DS_Store`     | Generated or system files (none expected)                                                               |
| `Images/` (empty folder)                       | Holds nothing; its former file is `public/og-image.png`                                                 |
| `.idea/` (IDE settings)                        | Editor settings, deleted from tracking in the uncommitted work; ignored by `.gitignore`                 |
| `src/**/*.test.js`, `src/setupTests.js`        | Safe only after S2 and S19 and S20 are done; the rebuilt tests are specified in R19 and `05-acceptance-test-checklist.md` |
| All source files under `src/` other than assets and the password files | Recreated from the documents (after S2 and the rebuild passes UAT)                      |
| `public/index.html`, `manifest.json`, `robots.txt` | Their full content is in `02-content-and-copy-deck.md`, sections 8.1 to 8.3                         |
| Config files (`.prettierrc`, `.prettierignore`, `.gitignore`) | Full content is in `requirements.md`, Legacy Technical Reference                          |
| `README.md`                                    | Rewritten for the rebuild (R20.12); the legacy text is in git history at `refactor/portfolio-structure` once committed (S2) |

## 5. Do not delete

| Item                                                          | Reason                                               |
| ------------------------------------------------------------- | ---------------------------------------------------- |
| `.git/` until S1, S2, S24 are done                            | Only copy of the uncommitted refactor (if not committed) and local history |
| `src/Assets/**`, `public/favicon.png`, `public/og-image.png`  | Irreplaceable binary files (S3 to S15)               |
| `.kiro/specs/`, `docs/ba/`                                    | The specification of the rebuild (S17, S18)          |
| Anything listed in section 2 until its "Done" box is checked  | BR-10                                                |

## 6. Migration steps (order)

1. Complete section 2 (S1 to S25) and check every box.
2. Verify S1 by restoring the bundle or the zip into a temporary folder and listing the files (UAT-22.2).
3. Create the rebuild in a new folder or a new repository (choice belongs to the Owner; the recommended default is a new repository named `marcustrng/portfolio`, as decided in D10). Copy the assets from S3 to S15 into the new project, using the same file names (R12.1).
4. Build the rebuilt site from the requirements, design, and tasks documents.
5. Run `05-acceptance-test-checklist.md` in full. Side-by-side comparison with the live legacy site (UAT-13) must happen before the production deployment replaces it.
6. Switch the Vercel project (or create a new one and move the domain `tutqq.vercel.app`; see R21.5 and assumption A2).
7. Keep the backup from S1 for at least 30 days after the switch (suggested; the Owner confirms).
8. Delete the items in section 4 only after step 7.

## 7. Open points for the Owner

| #  | Question                                                                                              | Related decision |
| -- | ----------------------------------------------------------------------------------------------------- | ---------------- |
| 1  | Is the new site built in the same repository (delete and rebuild) or in a new repository?              | D10, D11 (both decided) |
| 2  | Confirm that `marcustrng/portfolio` (site text) is the real repository and not `https://github.com/zicall/portfolio.git` (the git remote). Decided as an assumption; the Owner can revise. | D10 (decided) |
| 3  | Where is the editable résumé source? (Outstanding input I1)                                             | S16, K8          |
| 4  | Are there Vercel environment variables or a custom domain beyond `tutqq.vercel.app`? (Outstanding input I2) | S22         |
| 5  | How long do you keep the backup?                                                                        | Step 7           |
