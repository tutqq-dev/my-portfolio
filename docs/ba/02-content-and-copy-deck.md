# 02 Content and Copy Deck (Annex B)

| Item     | Value                                                                              |
| -------- | ---------------------------------------------------------------------------------- |
| Version  | 2.1 (draft for Owner approval)                                                     |
| Date     | 2026-12-13                                                                         |
| Status   | Draft. Text was copied from the legacy code. Items marked **[D8]**, **[D9]**, **[D10]**, **[D24]** are decided (recommended default accepted, 2026-12-13). Text in this file is the decided text. Old and new strings for D8 and D24 are in section 11. D9 and D10 are assumptions the Owner can revise. |
| Normative | This file holds every visible string. If code and this file differ, this file wins. |

## 0. Reading guide

- **Verbatim** text is shown in code spans or quotes and must be reproduced character for character, including Unicode (`…` is U+2026, `©` is U+00A9, `ự` and `Tự` carry Vietnamese diacritics, `é` in "résumé").
- **[accent]text[/accent]** means the text uses the Accent_Style color `#c770f0` (token `--imp-text-color`).
- **[main-name]text[/main-name]** means the text uses the color `#cd5ff8`.
- **[b]**, **[i]** mean bold and italic.
- "Icon" columns give the neutral description first, then the source icon identifier from `react-icons` 4.3.1 in parentheses, so that a rebuild can use any icon set that shows the same symbol.
- Whitespace: legacy markup adds a space around some accented spans. Copy below is the rendered text with single spaces. Do not add extra visible spaces.

## 1. Language and document-level strings

| Item                         | Value                                                              |
| ---------------------------- | ------------------------------------------------------------------ |
| Document language            | `en`                                                               |
| Character set                | UTF-8                                                              |
| No-JavaScript message        | `You need to enable JavaScript to run this app.`                   |
| Root element identifier      | `root`                                                             |
| Viewport meta                | `width=device-width, initial-scale=1`                              |

## 2. Shared shell

### 2.1 Navigation bar

| Order | Element        | Visible label      | Destination                         | Opens in    | Icon                                          | Accessible name            |
| ----- | -------------- | ------------------ | ----------------------------------- | ----------- | --------------------------------------------- | -------------------------- |
| 0     | Brand          | `Marcus`           | `/`                                 | Same tab    | None                                          | Visible text               |
| 1     | Link           | `Home`             | `/`                                 | Same tab    | House outline (`AiOutlineHome`)               | Visible text               |
| 2     | Link           | `About`            | `/about`                            | Same tab    | User outline (`AiOutlineUser`)                | Visible text               |
| 3     | Link           | `Projects`         | `/project`                          | Same tab    | Projection screen with chart (`AiOutlineFundProjectionScreen`) | Visible text  |
| 4     | Link           | `Resume`           | `/resume`                           | Same tab    | Document (`CgFileDocument`)                   | Visible text               |
| 5     | Link           | `Blogs`            | `https://viblo.asia/u/tutqq`        | New tab     | Blog (`ImBlog`)                               | Visible text               |
| 6     | Button         | (icons only)       | `https://github.com/marcustrng/portfolio` | New tab | Code fork (`CgGitFork`) then filled star (`AiFillStar`) | `GitHub repository` |
| 7     | Menu toggle    | (three bars)       | Toggles the menu                    | n/a         | Three horizontal bars                         | `Toggle navigation` (default label of the UI library; controls the menu region `responsive-navbar-nav`) |

Notes:
- Brand text renders as ` Marcus ` in bold, color `#cd5ff8` (class `main-name`), with the brand link color `rgb(250, 250, 250)`.
- Icon and label are separated by one space. Icons have a 2 px bottom margin.
- External entries (5 and 6) carry `target="_blank"` and `rel="noopener noreferrer"`.
- The repository button uses the primary button style with the overrides in Annex C. Its icons are followed by a space between the fork and the star.

### 2.2 Footer

| Block | Element | Text                                         |
| ----- | ------- | -------------------------------------------- |
| 1     | h3      | `Designed and Developed by marcustrng`       |
| 2     | h3      | `Copyright © <year> marcustrng`              |
| 3     | List    | Social links, `footer` variant (section 2.3) |

`<year>` is the four-digit year of the Visitor's current date. `marcustrng` comes from the owner handle.

### 2.3 Social links (Home variant and Footer variant)

| Order | Accessible name | Destination                          | Icon                              |
| ----- | --------------- | ------------------------------------ | --------------------------------- |
| 1     | `GitHub`        | `https://github.com/marcustrng`      | GitHub logo filled (`AiFillGithub`)     |
| 2     | `Facebook`      | `https://www.facebook.com/tutqq96/`  | Facebook logo filled (`AiFillFacebook`) |
| 3     | `LinkedIn`      | `https://www.linkedin.com/in/tutqq/` | LinkedIn "in" (`FaLinkedinIn`)    |

All three open in a new tab with `rel="noopener noreferrer"`. The link has no visible text; the accessible name is set explicitly.

### 2.4 Preloader

No text. A full-screen overlay with the image `pre.svg` (section 9) on the background color `#0c0513` for 1200 ms.

## 3. Home page (`/`)

Page structure: hero section (identifier `home`), then introduction block (identifier `about`).

### 3.1 Hero section

| Order | Element       | Verbatim copy                                                                                       |
| ----- | ------------- | --------------------------------------------------------------------------------------------------- |
| 1     | h1            | `Hi There! 👋🏻` (the hand emoji is U+1F44B with skin-tone modifier U+1F3FB; wrapped in an element with role `img` and accessible label `waving hand`) |
| 2     | h1            | `I'M` + [main-name][b] `TRUONG QUANG QUOC TU` [/b][/main-name]                                      |
| 3     | h1            | `You can call me` + [main-name][b] `Marcus` [/b][/main-name]                                        |
| 4     | Typewriter    | Cycles through these titles in order: `Java Developer`, `Cloud Developer`, `Senior Software Engineer` **[D9: unchanged]**. Auto start, loop, delete speed 50. |
| 5     | Image         | File `home-main.svg`, alt text `Illustration of a developer working` **[D24, was `home pic`]**, responsive width, maximum height 450 px         |

Apostrophe in `I'M` is a straight apostrophe U+0027.

### 3.2 Introduction block

| Order | Element | Verbatim copy                                                                                                       |
| ----- | ------- | ------------------------------------------------------------------------------------------------------------------- |
| 1     | h1      | `LET ME` [accent]`INTRODUCE`[/accent] `MYSELF`                                                                      |
| 2     | p       | See the five statements below, separated by one blank line each (two line breaks)                                   |
| 3     | Image   | File `avatar.svg`, alt text `Avatar of Marcus Tự Trương` **[D24, was `avatar`]**, responsive width, wrapped in a tilt effect with library defaults     |
| 4     | h1      | `FIND ME ON`                                                                                                        |
| 5     | p       | `Feel free to` [accent]`connect`[/accent] `with me`                                                                 |
| 6     | List    | Social links, `home` variant (section 2.3)                                                                          |

Introduction paragraph, in order:

1. `I fell in love with programming and I have at least learnt something, I think… 🤷‍♂️` (the emoji is a shrug man: U+1F937, U+200D, U+2642, U+FE0F)
2. `I am fluent in classics like` [accent][b][i]`Java And Javascript.`[/i][/b][/accent]
3. `Skilled in` [accent][b][i]`Postgresql, MySQL, MongoDB, Redis, Hibernate, React and more.`[/i][/b][/accent]
4. `My field of Interest's are building new` [accent][b][i]`Web Technologies and Products`[/i][/b][/accent]
5. `Whenever possible, I also apply my passion for developing products with` [accent][b]`Java`[/b][/accent] `and` [accent][b][i]`Frameworks`[/i][/b][/accent] `like` [accent][b][i]`Spring boot and Apache Struts`[/i][/b][/accent]

Known text defect kept: "Interest's" (plural written with an apostrophe). D8 does not cover it. The Owner can add it to section 11 later.

## 4. About page (`/about`)

### 4.1 Biography row

| Order | Element | Verbatim copy                                                                                                                              |
| ----- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1     | h1      | `Know Who` [accent][b]`I'M`[/b][/accent]                                                                                                   |
| 2     | Card    | Biography block below                                                                                                                      |
| 3     | Image   | File `about.png`, alt text `Illustration of a laptop` **[D24, was `about`]**, responsive width                                                                              |

Biography block (justified text):

```
Hi Everyone, I am [accent]Marcus Tự Trương[/accent] from [accent]Ho Chi Minh city, Vietnam[/accent]
I am a [accent]senior software engineer[/accent] in [accent]FPT Software Ltd.[/accent]      <- [D9: unchanged]

Apart from coding, some other activities that I love to do!
```

Line breaks: one break after "Vietnam", then one break and one blank line after "Ltd.".

Activity list (no bullets; each item preceded by a pointing-right-hand icon `ImPointRight`, left aligned):

1. `Reading books`
2. `Learning new skills`
3. `Travelling`

Quote (color `rgb(155 126 172)`): `"Knowing is not enough, we must apply."` with straight double quotes.
Quote attribution (blockquote footer, color `#a588c0`): `Leonardo da Vinci`.

### 4.2 Skills

Heading: `Professional` [accent][b]`Skillset`[/b][/accent].

| Order | Name (accessible name) | Icon (source id)             |
| ----- | ---------------------- | ---------------------------- |
| 1     | `Java`                 | Java cup (`DiJava`)          |
| 2     | `Spring Boot`          | Spring Boot (`SiSpringboot`) |
| 3     | `Hibernate`            | Hibernate (`SiHibernate`)    |
| 4     | `React`                | React (`DiReact`)            |
| 5     | `MongoDB`              | MongoDB (`DiMongodb`)        |
| 6     | `Redis`                | Redis (`SiRedis`)            |
| 7     | `Git`                  | Git (`DiGit`)                |
| 8     | `MySQL`                | MySQL (`SiMysql`)            |
| 9     | `PostgreSQL`           | PostgreSQL (`SiPostgresql`)  |
| 10    | `Apache Maven`         | Apache Maven (`SiApachemaven`) |

### 4.3 Tools

Heading: [accent][b]`Tools`[/b][/accent] `I use`.

| Order | Name (accessible name) | Icon (source id)               |
| ----- | ---------------------- | ------------------------------ |
| 1     | `IntelliJ IDEA`        | IntelliJ IDEA (`SiIntellijidea`) |
| 2     | `Postman`              | Postman (`SiPostman`)          |
| 3     | `Swagger`              | Swagger (`SiSwagger`)          |
| 4     | `Docker`               | Docker (`SiDocker`)            |
| 5     | `Linux`                | Linux (`SiLinux`)              |

Each icon cell is an element with role `img` and the accessible name above; the icon itself is hidden from assistive technology.

### 4.4 Licenses and certifications

Heading: [accent][b]`Licenses & certifications`[/b][/accent] (ampersand written as `&`).

| Order | Card title (accent color)                                  | Image file                                              | Image alt text (title + ` certificate`)                                   | Action label | Action destination                                                                                  | Action icon                  |
| ----- | ---------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------- | ---------------------------- |
| 1     | `IBM Full Stack Software Developer Specialization`         | `Certificate/IBMFullStackSoftwareDeveloper.png`         | `IBM Full Stack Software Developer Specialization certificate`            | `Coursera`   | `https://www.coursera.org/account/accomplishments/specialization/certificate/8UHKKBS8F3PJ`          | Coursera (`SiCoursera`)      |
| 2     | `Cloud Application Development Foundations Specialization` | `Certificate/CloudApplicationDevelopmentFoundations.png` | `Cloud Application Development Foundations Specialization certificate`    | `Coursera`   | `https://www.coursera.org/account/accomplishments/specialization/certificate/4PJNMAHZM55S`          | Coursera (`SiCoursera`)      |
| 3     | `IBM DevOps and Software Engineering Specialization`       | `Certificate/IBMDevOpsandSoftwareEngineering.png`       | `IBM DevOps and Software Engineering Specialization certificate`          | `Coursera`   | `https://www.coursera.org/account/accomplishments/specialization/certificate/LSA8Y5HZHPUU`          | Coursera (`SiCoursera`)      |

Certification cards have no description text.

### 4.5 Days I Code

Heading: `Days I` [accent][b]`Code`[/b][/accent].
Widget: GitHub contribution calendar for username `marcustrng`; block size 15; block margin 5; color `#c084f5`; font size 16. Third-party data; if it cannot load, show nothing in its place.

## 5. Projects page (`/project`)

| Order | Element | Verbatim copy                                                                 |
| ----- | ------- | ----------------------------------------------------------------------------- |
| 1     | h1      | `My Recent` [accent][b]`Works`[/b][/accent]                                   |
| 2     | p       | `Here are a few projects I've worked on recently.` (white)                    |
| 3     | Cards   | One card for each project below                                               |

| Order | Title (card title, accent color) | Description (justified, 8 rem high)                                                                                   | Image file (alt text in section 9) | Action 1                                                      | Action 2                                           |
| ----- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------- | -------------------------------------------------- |
| 1     | `Portfolio`                                            | `Personal Portfolio built with react.js, React-Bootstrap.` **[D8, was `Personal Portfolio build with react.js, Material-UI.`]**                                                       | `Projects/portfolio.png`    | `GitHub` (`BsGithub`) to `https://github.com/marcustrng/portfolio` **[D10: assumption, revisable]** | `Demo` (`CgWebsite`) to `https://tutqq.vercel.app`  |
| 2     | `Best Practices`                                       | `My personal best practices project built with Java, SpringBoot, Redis, Keycloak, MySQL, MongoDB, and ReactJS.` **[D8, was `build with`]** | `Projects/best-practice.png` | `GitHub` (`BsGithub`) to `https://github.com/marcustrng/best-practice` | None (no demo)                                     |

Button content is the icon, a non-breaking space, then the label, for example `[icon] GitHub`.

## 6. Résumé page (`/resume`)

| Order | Element        | Verbatim copy or value                                                                                                  |
| ----- | -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1     | Button (top)   | Download icon (`AiOutlineDownload`) + non-breaking space + `Download CV`; opens `CV_TruongQuangQuocTu.pdf` in a new tab   |
| 2     | Preview        | Every page of `CV_TruongQuangQuocTu.pdf`, in order, centered column, 10 px gap, with link annotations active              |
| 3     | Button (bottom) | Same as the top button                                                                                                 |
| 4     | Failure message | `The résumé preview is unavailable. Use the download button to open the PDF.`                                           |

The failure message appears in place of the preview, text centered. Both buttons stay visible.

Page scale: 1.7 when the viewport width is greater than 786 px, otherwise 0.6. Width is read once on page open (initial value 1200).

## 7. Password tool (hidden, no route)

| Order | Element        | Verbatim copy                                                                                               |
| ----- | -------------- | ----------------------------------------------------------------------------------------------------------- |
| 1     | h1             | `Password Generator`                                                                                        |
| 2     | Label          | `Enter Numeric String:` (bound to the input with identifier `input`)                                        |
| 3     | Text input     | Placeholder `Enter digits only`                                                                             |
| 4     | Button         | `Generate Password`                                                                                         |
| 5     | h2             | `Generated Password:`                                                                                       |
| 6     | p (identifier `password-result`) | The password, or `-` when there is none                                                    |
| 7     | p (red, class `password-error`) | `❌ Please enter digits only.` (shown only after a rejected input; starts with U+274C)      |

## 8. Metadata (document head and files)

### 8.1 Document head

| Tag                                   | Value                                                       |
| ------------------------------------- | ----------------------------------------------------------- |
| charset                               | `utf-8`                                                     |
| icon link                             | `favicon.png`                                               |
| viewport                              | `width=device-width, initial-scale=1`                       |
| theme-color                           | `#000000`                                                   |
| manifest link                         | `manifest.json`                                             |
| title                                 | `Marcus Truong \| Portfolio` (unchanged)                    |
| description (name)                    | `Self Developed personal website built with React.js` **[D8, was `build with`]** |
| itemprop name                         | `Marcus Truong \| Portfolio` **[D8, was `MarcusTruong \| Portfolio`]** |
| itemprop description                  | `Self Developed personal website built with React.js` **[D8]** |
| itemprop image                        | `https://tutqq.vercel.app/og-image.png`                     |
| og:url                                | `https://tutqq.vercel.app`                                  |
| og:type                               | `website`                                                   |
| og:title                              | `Marcus Truong \| Portfolio` **[D8, was `MarcusTruong \| Portfolio`]** |
| og:description                        | `Self Developed personal website built with React.js` **[D8]** |
| og:image                              | `https://tutqq.vercel.app/og-image.png`                     |
| twitter:card                          | `summary_large_image`                                       |
| twitter:title                         | `Marcus Truong \| Portfolio` **[D8, was `MarcusTruong \| Portfolio`]** |
| twitter:description                   | `Self Developed personal website built with React.js` **[D8]** |
| twitter:image                         | `https://tutqq.vercel.app/og-image.png`                     |
| noscript (body)                       | `You need to enable JavaScript to run this app.`            |

(The backslash before the pipe only escapes the table; the real value is `Marcus Truong | Portfolio`.)

### 8.2 `manifest.json` (legacy, verbatim)

The legacy manifest is shown below. The rebuild keeps every value and adds one icon entry of 192x192 and one of 512x512 pixels (D18), from image files the Owner supplies.

```json
{
  "short_name": "Marcus Truong",
  "name": "Marcus Truong | Portfolio",
  "icons": [
    {
      "src": "favicon.png",
      "sizes": "24x24",
      "type": "image/png"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff"
}
```

### 8.3 `robots.txt` (verbatim)

```
# https://www.robotstxt.org/robotstxt.html
User-agent: *
Disallow:
```

## 9. Asset to purpose map

| File                                                       | Where it appears                          | Alt text (legacy)                                               | Alt text in the rebuild (decided, D24(b))                          |
| ---------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| `pre.svg`                                                  | Preloader background                      | None (decorative background)                                     | Keep decorative                                                    |
| `home-bg.jpg`                                              | Home hero background                      | None (decorative background)                                     | Keep decorative                                                    |
| `home-main.svg`                                            | Home hero image                           | `home pic`                                                       | `Illustration of a developer working` (decided; the Owner can correct it after viewing the file) |
| `avatar.svg`                                               | Home introduction                         | `avatar`                                                         | `Avatar of Marcus Tự Trương`                                       |
| `about.png`                                                | About biography row                       | `about`                                                          | `Illustration of a laptop` (decided; the Owner can correct it after viewing the file) |
| `Projects/portfolio.png`                                   | Projects card 1                           | `Portfolio`                                                      | `Screenshot of the Portfolio website`                              |
| `Projects/best-practice.png`                               | Projects card 2                           | `Best Practices`                                                 | `Screenshot of the Best Practices project`                         |
| `Certificate/IBMFullStackSoftwareDeveloper.png`            | About certification 1                     | `IBM Full Stack Software Developer Specialization certificate`   | Keep                                                               |
| `Certificate/CloudApplicationDevelopmentFoundations.png`   | About certification 2                     | `Cloud Application Development Foundations Specialization certificate` | Keep                                                         |
| `Certificate/IBMDevOpsandSoftwareEngineering.png`          | About certification 3                     | `IBM DevOps and Software Engineering Specialization certificate` | Keep                                                               |
| `CV_TruongQuangQuocTu.pdf`                                 | Résumé preview and download               | Not applicable                                                   | Not applicable                                                     |
| `favicon.png` (public)                                     | Browser tab, manifest                     | Not applicable                                                   | Not applicable                                                     |
| `og-image.png` (public)                                    | Link previews                             | Not applicable                                                   | Not applicable                                                     |

Byte sizes are in the requirements document (Asset Inventory).

## 10. Tone and style notes for future content

- English, first person, informal and friendly ("Hi Everyone", "Hi There!").
- Headings in the Home introduction use upper case; headings on other pages use title case.
- Key facts are highlighted with the Accent_Style, not with bold alone.
- Do not add content not listed here without a change to this file and to the requirements.

## 11. Change record for decided corrections (D8, D24)

Decided 2026-12-13 (recommended default accepted). The "New" column is the text the rebuild uses and is the text in the sections above.

### 11.1 D8: wording corrections

| Where                                   | Old (legacy)                                              | New (rebuild)                                              |
| --------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------- |
| Projects card 1, description (R11.4)    | `Personal Portfolio build with react.js, Material-UI.`    | `Personal Portfolio built with react.js, React-Bootstrap.` |
| Projects card 2, description (R11.4)    | `My personal best practices project build with Java, SpringBoot, Redis, Keycloak, MySQL, MongoDB, and ReactJS.` | `My personal best practices project built with Java, SpringBoot, Redis, Keycloak, MySQL, MongoDB, and ReactJS.` |
| Meta `description`                      | `Self Developed personal website build with React.js`     | `Self Developed personal website built with React.js`      |
| `itemprop` description                  | `Self Developed personal website build with React.js`     | `Self Developed personal website built with React.js`      |
| `og:description`                        | `Self Developed personal website build with React.js`     | `Self Developed personal website built with React.js`      |
| `twitter:description`                   | `Self Developed personal website build with React.js`     | `Self Developed personal website built with React.js`      |
| `itemprop` name                         | `MarcusTruong \| Portfolio`                               | `Marcus Truong \| Portfolio`                               |
| `og:title`                              | `MarcusTruong \| Portfolio`                               | `Marcus Truong \| Portfolio`                               |
| `twitter:title`                         | `MarcusTruong \| Portfolio`                               | `Marcus Truong \| Portfolio`                               |

Strings already correct and unchanged: document title `Marcus Truong | Portfolio`, manifest `short_name` `Marcus Truong`, manifest `name` `Marcus Truong | Portfolio`. The display name `Marcus Tự Trương` (with diacritics) in the biography and in Site_Config is a different value and stays. "React-Bootstrap" is the library name chosen in D4. The wording `react.js` in the Portfolio description is unchanged because D8 does not cover it.

### 11.2 D24: alternative texts

| Image                          | Old (legacy)                       | New (rebuild)                                         |
| ------------------------------ | ---------------------------------- | ----------------------------------------------------- |
| `home-main.svg`                | `home pic`                         | `Illustration of a developer working`                 |
| `avatar.svg`                   | `avatar`                           | `Avatar of Marcus Tự Trương`                          |
| `about.png`                    | `about`                            | `Illustration of a laptop`                            |
| `Projects/portfolio.png`       | `Portfolio`                        | `Screenshot of the Portfolio website`                 |
| `Projects/best-practice.png`   | `Best Practices`                   | `Screenshot of the Best Practices project`            |

The texts for `home-main.svg` and `about.png` were proposed without opening the image files. The Owner can correct them after viewing the files.

### 11.3 Decisions recorded without a string change

| Decision | Outcome                                                                                                  |
| -------- | -------------------------------------------------------------------------------------------------------- |
| D9       | Job title and employer text stay unchanged (typewriter `Senior Software Engineer`; biography `senior software engineer` in `FPT Software Ltd.`). Assumption A7; the Owner can revise. |
| D10      | Repository owner is `marcustrng` (`https://github.com/marcustrng/portfolio`), as in the site text. Assumption A8; the Owner can revise. |
