# 05 Acceptance Test Checklist (Annex E)

| Item     | Value                                                                               |
| -------- | ----------------------------------------------------------------------------------- |
| Version  | 2.0 (draft for Owner review)                                                        |
| Date     | 2026-12-13                                                                          |
| Purpose  | The Owner (or a delegate) runs these user acceptance tests (UAT) on the rebuilt site before deleting the legacy repository (R22.11). |
| Result codes | P = pass, F = fail, N/A = not applicable (with reason). Record the date, browser, and tester in the sign-off block. |

## How to use

1. Run the rebuilt site in a production build (not the development server), at three window widths: 375 px, 768 px, and 1440 px.
2. Use a current desktop browser first. Repeat UAT-14 on the browsers listed there.
3. Copy text for each check comes from `02-content-and-copy-deck.md`. Visual values come from `03-visual-and-ux-specification.md`.
4. A requirement passes only when every listed scenario passes.

## UAT scenarios

### UAT-1 Application shell and preloader (R2)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 1.1    | Open `/` with a cleared cache.                                | A dark overlay (`#0c0513`) with the loader graphic covers the whole window for about 1.2 s, then disappears. | |
| 1.2    | While the overlay shows, try to scroll.                       | The page does not scroll. After the overlay ends, scrolling works.                                    | |
| 1.3    | Inspect the page order.                                       | Navigation bar, page content, footer, in this order.                                                  | |
| 1.4    | Reload on `/about`, `/project`, `/resume`.                    | The overlay shows each time for the same duration.                                                    | |

### UAT-2 Addresses and routing (R1)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 2.1    | Type `/`, `/about`, `/project`, `/resume` directly in the address bar. | Home, About, Projects, Résumé show. No error page from the host.                              | |
| 2.2    | Type `/resume/` and `/unknown`, `/password`, `/tools/password`. | Each redirects to `/` and shows Home (D15 decided: redirect to `/`).                           | |
| 2.3    | Select each navigation link.                                  | The page changes without a full reload (the preloader does not appear again), and the window scrolls to the top. | |
| 2.4    | Scroll down on Home, select About.                            | About opens at the top.                                                                               | |
| 2.5    | Search the navigation and all pages for a password tool link. | None exists.                                                                                          | |

### UAT-3 Navigation bar (R3)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 3.1    | View the bar at 1440 px at the top of Home.                   | Brand `Marcus` at left; entries Home, About, Projects, Resume, Blogs and the fork-and-star button at right, each entry with its icon. | |
| 3.2    | Scroll down 25 px or more.                                    | The bar gets a translucent dark background, blur, and shadow with a smooth change. Scroll back to the top: the bar becomes transparent again. | |
| 3.3    | Hover over each link.                                         | A purple underline grows from left to right in about 0.3 s.                                           | |
| 3.4    | Select `Blogs`.                                               | `https://viblo.asia/u/tutqq` opens in a new tab.                                                      | |
| 3.5    | Select the fork-and-star button.                              | The repository URL opens in a new tab. A screen reader announces `GitHub repository`.                 | |
| 3.6    | Hover over the repository button.                             | It moves up 2 px and changes color.                                                                   | |
| 3.7    | At 375 px: view the bar.                                      | Brand and a three-bar menu toggle only; background `#181a27`.                                         | |
| 3.8    | Select the toggle.                                            | The menu expands, the bars become a cross. Select it again: the menu collapses.                       | |
| 3.9    | With the menu open, select `About`.                           | The About page opens and the menu collapses.                                                          | |
| 3.10   | With the menu open, select the brand.                         | Home opens and the menu collapses.                                                                    | |

### UAT-4 Footer and outbound links (R4, BR-1)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 4.1    | Scroll to the footer on every page.                           | Texts `Designed and Developed by marcustrng` and `Copyright © <current year> marcustrng` and three white social icons are centered on `rgb(10, 4, 22)`. | |
| 4.2    | Select GitHub, Facebook, LinkedIn icons in the footer.        | Each opens its profile in a new tab (URLs in the copy deck, section 2.3).                             | |
| 4.3    | Check the repository link target.                             | It opens `https://github.com/marcustrng/portfolio` (decision D10, assumption A8).                                                       | |
| 4.4    | For every link that opens a new tab, inspect the markup.      | `rel` contains `noopener noreferrer` (all pages).                                                     | |

### UAT-5 Home page (R5)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 5.1    | Open `/`.                                                     | Headings in the copy deck, section 3.1, show in order. The hand emoji waves and repeats.              | |
| 5.2    | Watch the typewriter for 30 s.                                | `Java Developer`, `Cloud Developer`, `Senior Software Engineer` type and delete in turn, forever.     | |
| 5.3    | View the hero.                                                | Illustration at right with maximum height 450 px; background image under a dark gradient.             | |
| 5.4    | Read the introduction.                                        | Heading `LET ME INTRODUCE MYSELF` with `INTRODUCE` purple; five statements with the highlights in the copy deck, section 3.2. | |
| 5.5    | Move the pointer over the avatar.                             | The image tilts.                                                                                      | |
| 5.6    | View `FIND ME ON`.                                            | Three round white icons; hover shows a glow and a color change.                                       | |
| 5.7    | At 375 px.                                                    | Typewriter at smaller size, no cursor; avatar spacing reduced; no horizontal scroll.                  | |
| 5.8    | Click on the background.                                      | One extra particle appears.                                                                           | |

### UAT-6 About page (R6)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 6.1    | Open `/about`.                                                | Heading `Know Who I'M`; biography text with purple name, city, role, employer; three activities with pointing icons; quote with `Leonardo da Vinci`. | |
| 6.2    | View the image.                                               | `about.png` shows beside the biography at 1440 px, below it at 375 px.                                | |
| 6.3    | View skills.                                                  | Ten icons in the order of the copy deck, 6 per row at 1440 px and 768 px, 3 per row at 375 px.        | |
| 6.4    | View tools.                                                   | Five icons in order.                                                                                  | |
| 6.5    | Hover over an icon.                                           | It grows slightly and its border brightens.                                                           | |
| 6.6    | View certifications.                                          | Three cards with image, title, and a `Coursera` button; each button opens its own credential page in a new tab. | |
| 6.7    | View `Days I Code`.                                           | The GitHub contribution calendar for `marcustrng` shows in purple.                                    | |
| 6.8    | Block the network for `github` and reload.                    | The rest of the page still shows; no error screen.                                                    | |

### UAT-7 Projects page (R7)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 7.1    | Open `/project`.                                              | Heading `My Recent Works`, intro line, two cards in order: Portfolio, Best Practices.                 | |
| 7.2    | Check card 1.                                                 | `GitHub` and `Demo` buttons; they open the repository and `https://tutqq.vercel.app` in new tabs.     | |
| 7.3    | Check card 2.                                                 | Only a `GitHub` button; it opens `https://github.com/marcustrng/best-practice`.                       | |
| 7.4    | Hover over a card.                                            | The card grows to 1.02 and its shadow strengthens in about 0.5 s.                                     | |
| 7.5    | Resize.                                                       | 3 columns at 768 px and wider, 1 column below.                                                        | |

### UAT-8 Résumé page (R8, BO-3)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 8.1    | Open `/resume` at 1440 px.                                    | A `Download CV` button at the top and one at the bottom; all PDF pages show in order, large (scale 1.7). | |
| 8.2    | Select a `Download CV` button.                                | The PDF opens in a new tab and is the same file as the preview.                                       | |
| 8.3    | Open at 375 px.                                               | Pages show small (scale 0.6) and fit the width without horizontal scroll.                             | |
| 8.4    | Select a link inside the PDF preview (if the PDF has one).    | The link works.                                                                                       | |
| 8.5    | Block the PDF worker or the PDF file and reload.              | The message `The résumé preview is unavailable. Use the download button to open the PDF.` shows; both buttons remain. | |
| 8.6    | Replace the PDF with another file and rebuild.                | Preview and download both show the new file.                                                          | |

### UAT-9 Shared components (R9)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 9.1    | Compare cards on Projects and About.                          | Same look: image 16 rem high, description 8 rem high when present, primary buttons 14 px apart.       | |
| 9.2    | Inspect each icon cell on About with a screen reader.         | It announces the name (for example `Spring Boot`) as an image.                                        | |
| 9.3    | Compare the social lists on Home and in the footer.           | Same three links in the same order, different styles.                                                 | |

### UAT-10 Particle background (R10)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 10.1   | Open any page.                                                | Small dots drift slowly to the right and fade in and out behind the content. No lines between dots.   | |
| 10.2   | Turn on the system setting "reduce motion".                   | Particle movement stops (R10.7).                                                                      | |

### UAT-11 Content as data (R11, BO-6)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 11.1   | Add a third project in the projects data only.                | A third card shows on Projects with no other file changed.                                            | |
| 11.2   | Add a skill in the skills data only.                          | The new icon shows in the grid.                                                                       | |
| 11.3   | Change the nickname in the site configuration only.           | The brand, Home heading, and any other use update; no other file changed.                             | |
| 11.4   | Remove a required field from one entry and run the tests.     | The tests fail.                                                                                       | |
| 11.5   | Search the code for each identity value (for example `marcustrng`). | It is defined in one place; other files read it from there.                                     | |

### UAT-12 Assets (R12)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 12.1   | Compare file names and byte sizes with the Asset Inventory.   | All 16 files exist; application assets have the listed byte sizes (D23 decided: images are compressed, so record the new sizes for the compressed files). | |
| 12.2   | Open every page.                                              | No broken image and no missing file in the browser console.                                           | |

### UAT-13 Theme and visual parity (R13)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 13.1   | Open the legacy site (still live at the same address) and the rebuilt site side by side, at 1440 px, for each page. | Colors, spacing, fonts, and sizes look the same. List each difference. | |
| 13.2   | Check the scrollbar (Chromium or Edge).                       | Narrow (7 px), purple, rounded thumb.                                                                 | |
| 13.3   | Check the body font.                                          | Raleway, weight 500.                                                                                  | |
| 13.4   | Check a primary button hover.                                 | Background changes from `#623686` to `#6d20c5d7`.                                                     | |

### UAT-14 Responsive behavior and browsers (R14, NFR-BRW)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 14.1   | For each page, set widths 375, 768, 1440 px.                  | No horizontal scrollbar. Layout follows section 8 of the visual specification.                        | |
| 14.2   | At 767 px and at 768 px, compare the navigation.              | 767 px shows the toggle; 768 px shows the full row.                                                   | |
| 14.3   | At 786 px and 787 px on the Résumé page.                      | 786 px uses the small scale; 787 px uses the large scale (after reopening the page, since width is read once). | |
| 14.4   | Repeat the quick tour (Home, About, Projects, Résumé) on latest Chrome, Firefox, Safari, Edge, Android Chrome, and iOS Safari. | No layout break, no console error.                       | |

### UAT-15 Accessibility (R15, NFR-A11Y)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 15.1   | Use only the keyboard (Tab, Shift+Tab, Enter) on every page.  | Every link and button is reachable and shows a visible focus indicator (D14 decided: visible focus ring). | |
| 15.2   | Use a screen reader on Home.                                  | The wave emoji is announced as `waving hand`; images have alt text; social links announce their network names. | |
| 15.3   | Run an automated accessibility tool on each page.             | 0 violations.                                                                                         | |
| 15.4   | Count top-level headings on each page.                        | Exactly one (D13 decided).                                                       | |
| 15.5   | Measure contrast for the colors in section 9 of the visual specification. | Ratios recorded; exceptions accepted by the Owner in writing.                                | |
| 15.6   | Enable the system setting "reduce motion".                    | Wave and typewriter loop stop.                                                                        | |

### UAT-16 SEO and metadata (R16, NFR-SEO)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 16.1   | View the page source of `/`.                                  | Title, one description, Open Graph, Twitter, `itemprop`, theme-color, icon, and manifest tags match the copy deck, section 8.1. | |
| 16.2   | Open `/manifest.json` and `/robots.txt`.                      | Content matches the copy deck, sections 8.2 and 8.3.                                                  | |
| 16.3   | Paste the site URL into a link-preview checker for Facebook, Twitter/X, LinkedIn. | Title, description, and `og-image.png` show.                                      | |
| 16.4   | Disable JavaScript and open `/`.                              | The text `You need to enable JavaScript to run this app.` shows.                                      | |

### UAT-17 Password generator and tool (R17, R18, BO-8)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 17.1   | Run the 20 vectors of `04-password-tool-specification.md`, section 5, through the generator. | Every result matches exactly.                                     | |
| 17.2   | Run the 6 invalid inputs of section 5.2.                      | Every result is `null` with the error text.                                                           | |
| 17.3   | Run the same input twice.                                     | Identical results.                                                                                    | |
| 17.4   | Compare the rebuilt function with the frozen baseline for 1000 random digit strings. | No difference.                                                              | |
| 17.5   | Mount the tool in a test harness: enter `123`, select `Generate Password`. | `Apihtml%3` shows under `Generated Password:`.                                                  | |
| 17.6   | Enter `12a`, select the button.                               | `-` shows and `❌ Please enter digits only.` shows in red.                                            | |
| 17.7   | Confirm that no route or link reaches the tool.               | Confirmed.                                                                                            | |

### UAT-18 Automated tests (R19)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 18.1   | Run the full test command once, with the network off.         | All tests pass; third-party widgets are replaced by test doubles.                                     | |
| 18.2   | Check the test list against R19.3 to R19.12.                  | Each item has at least one test.                                                                      | |

### UAT-19 Performance (NFR-PERF, R24.3, R24.4)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 19.1   | Run a Lighthouse mobile audit on the Home page of the production site. | Largest Contentful Paint 2.5 s or less; Cumulative Layout Shift 0.1 or less (D21 decided: targets accepted). | |
| 19.2   | Inspect the network list on first load of `/`.                | No PDF library or worker is downloaded until the Résumé page opens.                                   | |

### UAT-20 Quality gates and repository (R20)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 20.1   | Run lint, format check, tests, and production build.          | Zero errors and zero warnings for each.                                                               | |
| 20.2   | Make a commit with a formatting error.                        | The pre-commit hook blocks or fixes it (D16 decided: hooks and CI).                                          | |
| 20.3   | Check ignored files.                                          | `node_modules/`, `build/`, `coverage/`, env files, and IDE folders are not tracked.                   | |
| 20.4   | Read the README.                                              | Lists only technologies in use, commands, directory structure, and the files to edit for content.     | |

### UAT-21 Deployment (R21, BO-5)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 21.1   | Push to the production branch.                                | A production deployment runs and `https://tutqq.vercel.app` shows the rebuilt site.                   | |
| 21.2   | Open a pull request.                                          | A preview deployment is created.                                                                      | |
| 21.3   | Open `https://tutqq.vercel.app/about` directly.               | About shows (no 404 from the host).                                                                   | |
| 21.4   | Confirm the Vercel project settings match R21.2.              | Matches.                                                                                              | |

### UAT-22 Backup and migration (R22)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 22.1   | Walk through every item in `06-migration-and-backup-checklist.md`. | Every "must save" item is checked and its backup location is written down.                       | |
| 22.2   | Restore the bundle or archive into a temporary folder.        | The restored copy contains the 59 uncommitted paths, `.git`, and all assets.                          | |

### UAT-23 Documentation completeness and rebuild from documents (R23, NFR-MNT-4)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 23.1   | A person (or AI session) who has never seen the code builds the site from `.kiro/specs/portfolio-rebuild` and `docs/ba` only, with the saved assets. | The result passes UAT-1 to UAT-17 with no question to the Owner about missing facts. | |
| 23.2   | Record every question that arises.                            | Each question is added to the documents as a fact or a decision.                                      | |

### UAT-24 Improvements over the legacy build (R24)

| #      | Steps                                                         | Expected result                                                                                       | Result |
| ------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------ |
| 24.1   | Force an error inside a page component in a test build.       | A recoverable message shows instead of a blank screen.                                                | |
| 24.2   | Review the improvement list in the design document.           | Each improvement names the legacy behavior it replaces.                                               | |

## Sign-off

| Field                  | Value |
| ---------------------- | ----- |
| Build or commit tested |       |
| Date                   |       |
| Tester                 |       |
| Browsers and devices   |       |
| Defects raised         |       |
| Decision               | Accept / Accept with conditions / Reject |
| Owner signature        |       |
