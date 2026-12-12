# 03 Visual and UX Specification (Annex C)

| Item     | Value                                                                              |
| -------- | ---------------------------------------------------------------------------------- |
| Version  | 2.0 (draft for Owner review)                                                       |
| Date     | 2026-12-13                                                                         |
| Source   | The eight legacy stylesheets, the component markup, and Bootstrap 5.1.3 defaults    |
| Normative | Numeric values in this file are the target values of the rebuild. The goal is visual parity with the legacy site (assumption A3). |

## 1. Visual principles

- Dark purple theme, calm, with light text and one accent color.
- Content sits on semi-transparent dark gradients over an animated particle field.
- Small, quick transitions (0.3 s to 0.5 s) on hover; no page transitions.
- Layout uses a 12-column responsive grid with one mobile breakpoint.

## 2. Design tokens

### 2.1 Theme tokens (document level)

| Token                        | Value                                                                                                  | Used for                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| `--section-background-color` | `linear-gradient(to bottom left, rgba(17, 16, 16, 0.582), rgba(12, 8, 24, 0.904))`                     | Background of About, Projects, Résumé sections            |
| `--image-gradient`           | `linear-gradient(to bottom left, rgba(17, 16, 16, 0.678), rgba(12, 10, 22, 0.863))`                     | Overlay on the Home hero image                            |
| `--imp-text-color`           | `#c770f0`                                                                                              | Accent_Style (`.purple`, applied with `!important`)       |
| `--text-color-light`         | `white`                                                                                                | Light text                                                |
| `--button-bg-color`          | `#623686`                                                                                              | Primary button background and border                      |
| `--button-hover-bg-color`    | `#6d20c5d7`                                                                                            | Primary button hover background and border                |
| `--fork-btn-hover-bg-color`  | `#a24dd386`                                                                                            | Repository button hover background and border             |
| `--social-icon-hover-color`  | `#87209e`                                                                                              | Home social icon hover color, glow, and text shadow       |

### 2.2 Literal colors used outside tokens

| Value                              | Where                                                                  |
| ---------------------------------- | ---------------------------------------------------------------------- |
| `#0c0513`                          | Preloader background                                                   |
| `rgb(27 20 41)` to `rgb(20 15 35)` | Body background, `linear-gradient(to left, ...)`                       |
| `rgb(10, 4, 22)`                   | Footer background                                                      |
| `#1b1a2ea9`                        | Navigation bar when scrolled (sticky)                                  |
| `#181a27`                          | Navigation bar background below 768 px                                 |
| `rgb(250, 250, 250)`               | Navigation brand color                                                 |
| `#be50f4`                          | Menu toggle bars                                                       |
| `#c95bf5`                          | Link underline on hover                                                |
| `#934cce5e`                        | Repository button background                                           |
| `#cd5ff8`                          | Owner name highlight (`.main-name`)                                    |
| `whitesmoke`                       | Home hero text                                                         |
| `#be6adf`                          | Typewriter text                                                        |
| `#b562d6`                          | Typewriter cursor                                                      |
| `#68187a`                          | Home social icon halo (behind the icon circle)                         |
| `#801f95`                          | Halo glow on hover (`box-shadow: 0 0 15px`)                            |
| `#700c86`                          | Home social icon glyph color                                           |
| `rgba(255, 255, 255, 0.972)`       | Home social icon circle background                                     |
| `white`                            | Footer social icons; project intro line; section headings              |
| `rgba(119, 53, 136, 0.459)`        | Content card shadow                                                    |
| `rgba(129, 72, 144, 0.561)`        | Content card shadow on hover                                           |
| `rgba(200, 137, 230, 0.637)`       | Technology icon border                                                 |
| `rgba(197, 115, 230, 0.883)`       | Technology icon border on hover                                        |
| `rgba(89, 4, 168, 0.137)`          | Technology icon shadow                                                 |
| `rgb(155 126 172)`                 | About quote color                                                      |
| `#a588c0`                          | Quote attribution (blockquote footer)                                  |
| `#2d1950`                          | Scrollbar track                                                        |
| `rgba(178, 121, 216, 0.959)`       | Scrollbar thumb                                                        |
| `rgba(222, 130, 235, 0.911)`       | Scrollbar thumb hover                                                  |
| `#c084f5`                          | Contribution calendar color                                            |
| `red`                              | Password error text                                                    |
| `rgba(9, 5, 29, 0.171)`            | Navigation sticky shadow color                                         |

### 2.3 Typography

| Property        | Value                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------ |
| Body font       | `"Raleway", serif` (declared `!important`), weight 500, loaded from Google Fonts (`family=Raleway:wght@500&display=swap`) |
| Smoothing       | `-webkit-font-smoothing: antialiased`; `-moz-osx-font-smoothing: grayscale`                |
| Base size       | 16 px (browser default; Bootstrap `1rem`), line height 1.5                                 |
| Text alignment  | Application container: `center`. Hero and Home paragraph: `left`. Biography: `justify`.   |

Heading sizes defined by the site:

| Class / element              | Size                 | Notes                                                    |
| ---------------------------- | -------------------- | -------------------------------------------------------- |
| `.heading` (Home greeting)   | `2.4em`              | Left padding 50 px; bottom padding 15 px                 |
| `.heading-name` (Home names) | `2.5em`              | Left padding 45 px                                       |
| `.home-about-title`          | `2.6em`              |                                                          |
| `.project-heading`           | `2.3em`, weight 500  | Color white; top padding 10 px                           |
| `.about-heading`             | `2.1em`              | Bottom padding 20 px                                     |
| Typewriter text              | `2.2em`, weight 600  | Mobile: `1.4em`, weight 500                              |
| Typewriter cursor            | `2.4em`              | Hidden on mobile                                         |
| Home intro body              | `1.2em`              | Top padding 50 px                                        |
| Technology icon              | `4.5em`              |                                                          |
| Navigation                   | `1.2rem`             | Mobile `1.4rem`                                          |
| Footer h3                    | `1em`                | Margins `0.5em` top and bottom                           |
| Repository button            | `1.1em`; fork icon `1.2em`; star icon `1.1em` |                                                 |

### 2.4 Bootstrap 5.1.3 defaults the legacy look depends on

If the rebuild drops Bootstrap (D4 option b), reproduce these:

| Element / class              | Default value                                                                                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| Grid                         | 12 columns, gutter 1.5rem (padding 0.75rem each side), breakpoints sm 576, md 768, lg 992, xl 1200, xxl 1400 |
| `.container` max width       | 540 (sm), 720 (md), 960 (lg), 1140 (xl), 1320 px (xxl); `.container-fluid` is full width                  |
| Headings                     | weight 500, line height 1.2, bottom margin 0.5rem; h1 `calc(1.375rem + 1.5vw)` up to `2.5rem` from 1200 px; h3 `calc(1.3rem + 0.6vw)` up to `1.75rem` |
| `.btn`                       | padding `0.375rem 0.75rem`, font size 1rem, radius 0.25rem, 1px border, inline-block                       |
| `.card`                      | 1px border `rgba(0,0,0,0.125)` (overridden by shadow here), radius 0.25rem, body padding 1rem             |
| `.card-title`                | bottom margin 0.5rem                                                                                        |
| `.navbar`                    | flex, vertical padding 0.5rem, `.navbar-expand-md` collapses below 768 px, `.fixed-top` pins to the top    |
| `.nav-link`                  | padding `0.5rem 1rem` (overridden to `0.8rem 1rem`)                                                        |
| `.img-fluid`                 | `max-width: 100%; height: auto`                                                                             |
| `.blockquote`                | font size 1.25rem; `.blockquote-footer` font size 0.875em                                                   |

## 3. Global rules

| Rule                              | Specification                                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Body margin                       | 0                                                                                                                      |
| Button focus                      | `button:focus` and `.btn:focus`: no box shadow; `.btn:focus` also no outline (all `!important`). See decision D14.     |
| Primary button                    | Text white; background and border `#623686`; on hover `#6d20c5d7` (all `!important`)                                    |
| Accent class                      | `.purple { color: #c770f0 !important }`                                                                                |
| Scrollbar (WebKit)                | Width 7 px; track `#2d1950`; thumb `rgba(178, 121, 216, 0.959)` radius 12 px; thumb hover `rgba(222, 130, 235, 0.911)` radius 12 px |
| Preloader                         | Fixed, top 0, left 0, 100 percent by 100 percent, layer 999999, color `#0c0513`, image `pre.svg` centered, no repeat. After 1200 ms it is replaced by an empty element with opacity 0. |
| Scroll lock                       | While the preloader shows: container `overflow: hidden; height: 100vh`. Afterwards no restriction.                      |
| Particle layer                    | Element `#tsparticles`: fixed position, `background-repeat: no-repeat`, `background-size: cover`, width and height 100 percent (position, repeat, size declared `!important`) |
| Section layering                  | Home hero section has `position: relative; z-index: -1`. Other sections `position: relative`.                          |

## 4. Layout and component specifications

### 4.1 Page frame

```
+--------------------------------------------------------------+  <- viewport, body gradient
| [fixed] Navigation bar                                       |
+--------------------------------------------------------------+
|                                                              |
|   Page content (one Page_Section, particle layer behind)     |
|                                                              |
+--------------------------------------------------------------+
| Footer (rgb(10,4,22)): credit | copyright | social icons      |
+--------------------------------------------------------------+
```

### 4.2 Navigation bar

| State / breakpoint            | Specification                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Default (scroll offset < 20)  | `position: fixed`; padding `0.3rem 2rem`; font size `1.2rem`; transition `all 0.3s ease-out 0s`; transparent background |
| Sticky (scroll offset >= 20)  | Background `#1b1a2ea9`; transition `all 0.3s ease-out 0s`; shadow `0px 10px 10px 0px rgba(9, 5, 29, 0.171)`; `backdrop-filter: blur(15px)` |
| Below 768 px                  | Padding `1rem 2rem`; font size `1.4rem`; background `#181a27`; underline hidden; `.nav-link` padding `0.7rem 1rem`      |
| Brand                         | Color `rgb(250, 250, 250)`; bold name in `#cd5ff8`; `display: flex`                                                    |
| Links                         | Color white; padding `0.8rem 1rem` (and left/right `1rem`); weight 400; each item has `margin-left: 20px`; items right-aligned (`ms-auto`) |
| Link underline (hover)        | Pseudo-element, block, height 5 px, width 0 growing to 100 percent, radius 16 px, background `#c95bf5`, `bottom: 1px`, transition `all 0.3s ease-out 0s` |
| Menu toggle                   | Transparent background and border; three spans, each block, 27 px by 4 px, `#be50f4`, vertical margin 5 px              |
| Menu toggle, expanded         | Span 1: absolute, left 12 px, top 10 px, rotate 135 deg, opacity 0.9. Span 2: height 12 px, hidden. Span 3: absolute, left 12 px, top 10 px, rotate -135 deg, opacity 0.9. Spans 1 and 3 transition `transform 0.35s ease-in-out`. |
| Repository button             | Item padding top 10 px, font size `1.1em`; button line height `1.4em`, padding `0.25rem 1.1rem`, background `#934cce5e`, centered; hover: move up 2 px, background and border `#a24dd386`; no underline pseudo-element |
| Icons                         | Link icons: 2 px bottom margin. Fork icon `1.2em`; star icon `1.1em`.                                                  |

### 4.3 Footer

| Part              | Specification                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| Container         | Full width; background `rgb(10, 4, 22)`; padding top 10 px, bottom 8 px; `bottom: 0`                              |
| Grid              | Three columns of `md=4` (stacked below 768 px); every block center aligned at all widths                          |
| Text              | h3, font size `1em`, white, margins `0.5em` top and bottom                                                        |
| Social list       | Margins `0.5em` top and bottom, padding 0; items inline-block with left and right padding 15 px; link color white |

### 4.4 Home page

| Part                  | Specification                                                                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero section          | Background: `var(--image-gradient), url(home-bg.jpg)`, position top center, no repeat; padding top and bottom 30 px; layer behind (`z-index: -1`) |
| Hero content          | `.home-content`: padding `9rem 0 2rem`; color whitesmoke; text left                                                                              |
| Hero grid             | Left column `md=7` (`.home-header`, top padding 80 px); right column `md=5` (bottom padding 20 px)                                              |
| Wave                  | Inline-block; keyframes 0% 0deg, 10% 14deg, 20% -8deg, 30% 14deg, 40% -4deg, 50% 10deg, 60% 0deg, 100% 0deg; duration 2.1 s; infinite; origin `70% 70%` |
| Typewriter container  | Padding 50 px; text left                                                                                                                       |
| Typewriter text       | Wide: `2.2em`, `#be6adf`, weight 600; cursor `2.4em`, `#b562d6`. Below 768 px: `1.4em`, weight 500, `position: absolute`; cursor hidden        |
| Hero image            | Responsive width; maximum height 450 px                                                                                                        |
| Introduction block    | Full width; padding top and bottom 70 px; inner container with row: text column `md=8`, avatar column `md=4`                                    |
| Intro text column     | White; top padding 100 px, bottom padding 20 px; text center; title `2.6em`; body: top padding 50 px, `1.2em`, left aligned                     |
| Avatar column         | Content centered; top padding 9em; below 768 px top and bottom padding 2em; image responsive; tilt effect wraps the image                       |
| Social block          | Full-width column, centered, top padding 25 px, white text                                                                                     |
| Social list (home)    | Inline-block, centered, top padding 15 px, no inline-start padding; items inline-block with left and right padding 15 px                        |
| Social icon (home)    | Circle 40 px by 40 px, text center, font size `1.2em`, line height `2em`, background `rgba(255, 255, 255, 0.972)`, radius 50 percent, transition 0.5 s, glyph color `#700c86`. A halo behind it: same size, background `#68187a`, scale 0.9, layer -1; on hover the halo scales to 1.1 with shadow `0 0 15px #801f95`, and the icon gets color `#87209e`, box shadow `0 0 5px #87209e`, text shadow `0 0 2px #87209e`. |

### 4.5 About page

| Part                 | Specification                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Section              | Padding top 150 px, bottom 30 px; background `var(--section-background-color)`; color white                                                    |
| Intro row            | Centered; padding 10 px. Text column `md=7`: padding top 30 px, bottom 50 px. Image column `md=5` (`.about-img`): padding top 120 px, bottom 50 px; below 768 px top padding 0 |
| Heading              | `2.1em`, bottom padding 20 px                                                                                                                  |
| Biography card       | No border; transparent background; white text; paragraph justified                                                                             |
| Activity list        | No list markers; left aligned; left padding 1 px                                                                                              |
| Quote                | Color `rgb(155 126 172)`; attribution `#a588c0`                                                                                                |
| Icon grid            | Row centered, bottom padding 50 px; each cell `xs=4` (3 per row) and `md=2` (6 per row)                                                        |
| Technology icon cell | Font size `4.5em`; margin 15 px (10 px below 768 px); padding 10 px; opacity 0.93; border `1.7px solid rgba(200, 137, 230, 0.637)`; radius 5 px; `display: table`; shadow `4px 5px 4px 3px rgba(89, 4, 168, 0.137)`; overflow hidden; transition `all 0.4s ease 0s`; hover: scale 1.05, border `2.2px solid rgba(197, 115, 230, 0.883)` |
| Certification row    | Centered; bottom padding 50 px; each card in a column `md=4` with padding 50 px top and bottom, 25 px left and right                            |
| Calendar row         | Centered; bottom padding 10 px; heading bottom padding 20 px                                                                                    |

### 4.6 Projects page

| Part               | Specification                                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Section            | Padding top 150 px, bottom 30 px; background `var(--section-background-color)`                                                                      |
| Heading and intro  | Heading `.project-heading` (section 2.3); intro line white                                                                                          |
| Card row           | Centered; bottom padding 10 px; each card in a column `md=4`, padding 50 px top/bottom and 25 px left/right, height auto                              |
| Card               | Shadow `0 4px 5px 3px rgba(119, 53, 136, 0.459)`; white text; transparent background; opacity 0.9; transition `all 0.5s ease 0s`; height 100 percent    |
| Card hover         | Scale 1.02; overflow hidden; shadow `0 4px 4px 5px rgba(129, 72, 144, 0.561)`                                                                        |
| Card image         | Height 16 rem; padding 20 px; opacity 0.8; radius 10 px; at the top of the card                                                                      |
| Card title         | Accent color                                                                                                                                         |
| Card description   | Justified; height 8 rem                                                                                                                              |
| Card actions       | Primary buttons inline; second and later actions have left margin 14 px                                                                              |

### 4.7 Résumé page

| Part              | Specification                                                                                                                           |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Section           | Padding top 110 px, bottom 30 px; background `var(--section-background-color)`; color white                                              |
| Download row      | Centered (`justify-content-center`); `position: relative`; the button has `max-width: 250px`                                              |
| Preview row       | Top and bottom padding 50 px; centered                                                                                                    |
| Document          | Flex column, items centered, gap 10 px; each page at scale 1.7 (viewport > 786 px) or 0.6 (<= 786 px)                                     |
| Failure message   | Text centered                                                                                                                             |

### 4.8 Password tool (hidden)

Uses the Résumé section container (class `resume-section`): padding top 110 px, bottom 30 px, section gradient background, white text. Layout is the browser default for a heading, a label, a text input, a button, and a result block. The error message is red.

## 5. Particle background specification

| Setting                         | Value                          |
| ------------------------------- | ------------------------------ |
| Particle count                  | 160                            |
| Density                         | enabled, area 1500             |
| Particle size                   | 1                              |
| Link lines                      | disabled (opacity value 0.03, unused) |
| Movement                        | direction right, speed 0.05    |
| Opacity animation               | enabled, speed 1, minimum 0.05 |
| Click interaction               | push 1 particle                |
| Retina detection                | enabled                        |
| Element identifier              | `tsparticles`                  |
| Colors, shape, base opacity     | Library defaults of `react-tsparticles` 1.42.2 (white dots, circle shape, opacity 1 base) |

One instance renders in each Page_Section in the legacy build, so a Page change recreates it. R24.8 allows one shared instance.

## 6. Interaction behavior catalogue

| ID    | Component           | Trigger                              | Behavior                                                                                         |
| ----- | ------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| IX-1  | Preloader           | Site starts                          | Cover for 1200 ms, lock scroll, then disappear and unlock                                        |
| IX-2  | Navigation bar      | Scroll past 20 px                    | Switch to sticky appearance with 0.3 s transition; reverse when back above 20 px                 |
| IX-3  | Navigation bar      | Menu toggle select (below 768 px)    | Expand or collapse the menu; bars morph into a cross                                             |
| IX-4  | Navigation bar      | Brand or internal link select        | Collapse the menu and navigate without reload                                                    |
| IX-5  | Navigation bar      | Link hover (768 px and wider)        | Underline grows to full link width in 0.3 s                                                      |
| IX-6  | Navigation bar      | Repository button hover              | Move up 2 px; change color to `#a24dd386`                                                        |
| IX-7  | Route change        | Address changes                      | Scroll to the top of the page                                                                    |
| IX-8  | Home wave           | Always                               | Wave animation, 2.1 s loop                                                                       |
| IX-9  | Home typewriter     | Always                               | Types and deletes each title in turn, forever                                                    |
| IX-10 | Home avatar         | Pointer move over the image          | Parallax tilt (library defaults)                                                                 |
| IX-11 | Home social icon    | Hover                                | Halo grows, glow appears, glyph color changes (section 4.4), transition 0.5 s                    |
| IX-12 | Technology icon     | Hover                                | Scale 1.05 and stronger border, 0.4 s                                                            |
| IX-13 | Content card        | Hover                                | Scale 1.02 and stronger shadow, 0.5 s                                                            |
| IX-14 | Primary button      | Hover                                | Background and border change to `#6d20c5d7`                                                      |
| IX-15 | Particle background | Click on the page                    | One new particle appears                                                                         |
| IX-16 | External link       | Select                               | Opens a new tab                                                                                  |
| IX-17 | Résumé page         | Page opens                           | Reads viewport width once; renders all PDF pages at the matching scale                           |
| IX-18 | Résumé page         | Load failure                         | Shows the failure message; downloads still work                                                  |
| IX-19 | Password tool       | Select `Generate Password`          | Shows the password or the error with `-`                                                         |

## 7. Wireframes (text)

Legend: `[ ]` button, `( )` image, `=` heading text, `~` paragraph text, `*` accent words.

### 7.1 Home, desktop (1440 px)

```
+----------------------------------------------------------------------------------+
| Marcus                                  Home About Projects Resume Blogs [fork*] |  fixed nav
+----------------------------------------------------------------------------------+
| (hero background image under dark gradient; particles behind)                    |
|                                                                                  |
|   = Hi There! (wave)                               +-------------------------+   |
|   = I'M *TRUONG QUANG QUOC TU*                     |  (home-main.svg,        |   |
|   = You can call me *Marcus*                       |   max height 450 px)    |   |
|                                                    +-------------------------+   |
|      Java Developer|   (typewriter, left)                                        |
|                                                                                  |
+----------------------------------------------------------------------------------+
|  = LET ME *INTRODUCE* MYSELF (centered, 8 of 12 columns)      +----------------+ |
|  ~ I fell in love with programming ... (left aligned)         | (avatar, tilt) | |
|  ~ I am fluent in classics like *Java And Javascript.*        +----------------+ |
|  ~ Skilled in *...*  ~ My field of Interest's ... ~ Whenever possible ...        |
|                                                                                  |
|                         = FIND ME ON                                             |
|                         ~ Feel free to *connect* with me                         |
|                         (GitHub) (Facebook) (LinkedIn)  round white icons        |
+----------------------------------------------------------------------------------+
| Designed and Developed by marcustrng | Copyright (c) <year> marcustrng | icons    |
+----------------------------------------------------------------------------------+
```

### 7.2 Home, mobile (375 px)

```
+-------------------------+
| Marcus             [=]  |  fixed nav, background #181a27, toggle at right
+-------------------------+
| = Hi There! (wave)      |
| = I'M *TRUONG QUANG...* |
| = You can call me *M..* |
|   Java Developer  (1.4em, no cursor)
|                         |
| (home-main.svg)         |
+-------------------------+
| = LET ME *INTRODUCE*    |
|   MYSELF                |
| ~ paragraphs            |
| (avatar, 2em padding)   |
| = FIND ME ON            |
| (icons)                 |
+-------------------------+
| credit / copyright /    |
| icons  (stacked, centered)
+-------------------------+
```

### 7.3 About, desktop

```
+----------------------------------------------------------------------------------+
| nav                                                                              |
+----------------------------------------------------------------------------------+
| (150 px top padding)                                                             |
|  = Know Who *I'M*                                   +------------------------+   |
|  +--------------------------------------------+     | (about.png)            |   |
|  | Hi Everyone, I am *Marcus Tự Trương* from  |     | 120 px top padding     |   |
|  | *Ho Chi Minh city, Vietnam*                |     +------------------------+   |
|  | I am a *senior software engineer* in ...   |                                  |
|  |  -> Reading books                          |                                  |
|  |  -> Learning new skills                    |                                  |
|  |  -> Travelling                             |                                  |
|  | "Knowing is not enough, we must apply."    |                                  |
|  |                    Leonardo da Vinci       |                                  |
|  +--------------------------------------------+                                  |
|                                                                                  |
|           = Professional *Skillset*                                              |
|   [Java] [Spring] [Hibernate] [React] [Mongo] [Redis]   (6 per row)              |
|   [Git]  [MySQL]  [PostgreSQL] [Maven]                                           |
|           = *Tools* I use                                                        |
|   [IntelliJ] [Postman] [Swagger] [Docker] [Linux]                                |
|           = *Licenses & certifications*                                          |
|   +----------+  +----------+  +----------+      (3 cards, md=4 each)             |
|   | image    |  | image    |  | image    |                                       |
|   | title    |  | title    |  | title    |                                       |
|   | [Coursera]| | [Coursera]| | [Coursera]|                                      |
|   +----------+  +----------+  +----------+                                       |
|           = Days I *Code*                                                        |
|   (GitHub contribution calendar)                                                 |
+----------------------------------------------------------------------------------+
| footer                                                                           |
+----------------------------------------------------------------------------------+
```

Mobile: biography column and image stack (text first, then image with 0 top padding); icons 3 per row; certification cards one per row.

### 7.4 Projects, desktop

```
+----------------------------------------------------------------------------------+
| nav                                                                              |
+----------------------------------------------------------------------------------+
|                     = My Recent *Works*                                          |
|           ~ Here are a few projects I've worked on recently.                     |
|   +---------------------+   +---------------------+                              |
|   | (portfolio.png)     |   | (best-practice.png) |     3 columns of md=4,       |
|   | *Portfolio*         |   | *Best Practices*    |     the third is empty       |
|   | description (8 rem) |   | description (8 rem) |     (row is centered)        |
|   | [GitHub] [Demo]     |   | [GitHub]            |                              |
|   +---------------------+   +---------------------+                              |
+----------------------------------------------------------------------------------+
```

Mobile: one card per row.

### 7.5 Résumé, desktop and mobile

```
+------------------------------------------+
| nav                                      |
+------------------------------------------+
|              [ Download CV ]             |
|   +------------------------------+       |
|   | PDF page 1 (scale 1.7 / 0.6) |       |
|   +------------------------------+       |  10 px gap
|   +------------------------------+       |
|   | PDF page 2 ... N             |       |
|   +------------------------------+       |
|              [ Download CV ]             |
+------------------------------------------+
| footer                                   |
+------------------------------------------+
```

### 7.6 Password tool (hidden)

```
= Password Generator
Enter Numeric String: [ Enter digits only ] [Generate Password]
= Generated Password:
~ -            (or the password)
~ ❌ Please enter digits only.   (red, only after a rejected input)
```

## 8. Layout rules summary by breakpoint

| Breakpoint          | Rules                                                                                                                                   |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 768 px and wider    | Navigation expanded in a row; underline on hover; Home two columns (7/5 and 8/4); About 7/5; icon grid 6 per row; cards 3 per row; footer 3 columns |
| 767 px and narrower | Navigation collapsed behind toggle (padding `1rem 2rem`, `1.4rem`, `#181a27`); typewriter `1.4em` weight 500 absolute, no cursor; avatar padding 2em; about image top padding 0; icon margin 10 px; icon grid 3 per row; columns stacked |
| Résumé 786 px       | PDF scale 1.7 above 786 px; 0.6 at 786 px and below (this threshold differs from the 767 px breakpoint and must be kept)                  |

## 9. Accessibility and motion notes for the rebuild

- Keep visible focus rings (D14) and a single top-level heading per page (D13) unless the Owner decides otherwise.
- Stop the wave, the typewriter loop, and particle movement when the system requests reduced motion (R5.1, R15.7, R10.7).
- Contrast check required for: accent text `#c770f0` on the section gradient; quote text `rgb(155 126 172)`; attribution `#a588c0`; typewriter `#be6adf`. Report results in the acceptance record (R15.9).
