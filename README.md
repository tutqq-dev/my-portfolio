# Portfolio

Personal portfolio of Marcus Trương, live at <https://tutqq.vercel.app>.
Source: <https://github.com/zicall/portfolio>.

## Technologies

- TypeScript, React 19, React Router
- Vite (build and dev server)
- React-Bootstrap and Bootstrap, React Icons, Raleway and Roboto fonts
- tsParticles (background), React Parallax Tilt, Typewriter Effect
- marked and pdfmake (résumé page and PDF download), React GitHub Calendar
- Vitest, Testing Library, fast-check, axe-core (tests)
- ESLint, Prettier, Knip, Husky, lint-staged (quality gates)
- Node.js 26 (see `.nvmrc`), deployed on Vercel

## Commands

| Command                 | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| `npm install`           | Install dependencies                        |
| `npm start`             | Start the dev server                        |
| `npm run build`         | Type-check and build to `dist/`             |
| `npm test`              | Run the tests once                          |
| `npm run test:coverage` | Run the tests with coverage                 |
| `npm run lint`          | Lint with zero warnings allowed             |
| `npm run typecheck`     | Type-check with `tsc --noEmit`              |
| `npm run format`        | Format all files with Prettier              |
| `npm run format:check`  | Check formatting                            |
| `npm run check:source`  | Check for unused files, exports and classes |
| `npm run check:assets`  | Check the binary assets in `src/assets`     |

## Directory structure

```
.github/workflows/  CI workflow that runs the quality gates on pull requests
.husky/             Git hooks (pre-commit runs lint-staged)
public/             Files served under their original names (favicon, manifest, robots.txt, og-image)
scripts/            Check scripts for assets and source
src/assets/         Images and the résumé text (resume.md)
src/components/     Shared components (navigation bar, cards, icon grid, ...)
src/config/         Site configuration and constants
src/data/           Content lists and their validation
src/hooks/          Custom React hooks
src/pages/          One folder per page: home, about, projects, resume
src/styles/         One stylesheet per area, plus design tokens
src/routes.ts       The four page addresses
tests/              Tests (mirrors src/) and shared helpers in tests/support/
```

## Where to edit content

| Content                                                     | File                                   |
| ----------------------------------------------------------- | -------------------------------------- |
| Site URL, owner name, GitHub username, repository, blog URL | `src/config/site.ts`                   |
| Navigation entries                                          | `src/data/navigation.ts`               |
| Typewriter titles on the home page                          | `src/data/titles.ts`                   |
| Projects                                                    | `src/data/projects.ts`                 |
| Certifications                                              | `src/data/certifications.ts`           |
| Skills                                                      | `src/data/skills.ts`                   |
| Tools                                                       | `src/data/tools.ts`                    |
| Social links                                                | `src/data/socialLinks.ts`              |
| Images used by the content lists                            | `src/data/images.ts` and `src/assets/` |
| Résumé (page and downloaded PDF)                            | `src/assets/resume.md`                 |
| PDF layout of the résumé                                    | `src/pages/resume/resumePdf.ts`        |
| Colors and spacing                                          | `src/styles/tokens.css`                |
| Preloader duration, navbar sticky offset                    | `src/config/constants.ts`              |
| Page address definitions                                    | `src/routes.ts`                        |

If the Vercel project is renamed or recreated and the domain `tutqq.vercel.app` changes, update every absolute URL in `src/config/site.ts`, the page metadata in `index.html`, and this README.

## Branches and commits

- `main` is the production branch. A change that reaches `main` deploys to production, and a pull request deploys to a preview address.
- Work on a short-lived branch named `feature/<name>`, `fix/<name>`, or `refactor/<name>`, and merge it through a pull request.
- Write commit messages in the imperative mood, for example `Add resume page` or `Fix navbar offset`.
- The pre-commit hook runs the quality gates on the changed files, and CI runs all of them on every pull request.
