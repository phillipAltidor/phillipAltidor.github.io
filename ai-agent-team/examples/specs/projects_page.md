# Spec: Projects page

Status: Approved by Phillip on 2026-12-23, with the picture and caption on the Northbridge case study added at his request. On the same day he moved that picture below the tools line, changed "GitHub" to "Website code", and gave new words for the agent team and MovieMax. Replaces the first version of this spec, which is already built. Later the same day he asked for larger cards on large screens and larger project names. Section 7 covers that change and wins where it differs from sections 1 to 6. `specs/wider_site.md` now sets the card widths from 1700px up, the three card pictures, the Northbridge case study picture, which picture files are in `website/`, and the "Website code" link's new tab, and wins where the two differ. "Baseline" in sections 1 to 6 means commit `8900e0d`. `specs/github_buttons.md` now sets the card order, the GitHub button on every card (it replaces "Website code") and what the public repository holds, which now includes the agents, and wins where the two differ.

## 1. Goal

Redesign the Projects page as three simple cards (picture, name, one line, buttons) and move the longer text to one short case study page per project.

## 2. Scope

**Included**
- `website/projects.html`: three cards instead of three text boxes.
- Three new pages: `website/northbridge.html`, `website/ai-agent-team.html` and `website/moviemax.html`.
- `website/style.css`: new card and case study styles. Styles that only the old boxes used are removed.

**Not included**
- Any change to `index.html`, `about.html`, `menu.js`, the fonts or the resume PDF.
- The Contact page. Its menu link leads nowhere until that page is built, which is expected.
- A footer, shadows, animations, new colors, new breakpoints, or anything loaded from another site.
- Merging or publishing. Phillip sees screenshots first and decides.

**Never on these pages**
- The Northbridge server's address, or teammates' names or contact details.
- A phone number, home address, password, key or real student data.
- A statement that the GitHub repository contains the agents. It holds only the website's files.
- Any visible words in `main` that aren't in this spec. The words inside the Northbridge screenshot are allowed.

**Who changes what**
- **Main session** (the Claude session that runs the agents), before the builder starts: saves this spec and `design/projects_page.md`, updates `CLAUDE.md`, saves the reference as `design/reference-projects.png`, and runs `git mv website/northbridge-student-portal.png design/`. Afterwards it handles up to two rounds of fixes and commits the work.
- **Builder** (writes the code): does Tasks 1 to 3. Changes only the five files under "Included". If the job needs another change, stop and report why.
- **Tester** (checks the work): does Task 4. Changes only `reports/screenshots/projects-page/`.

`website/northbridge-portal-card.png` (1266 x 844) is already in place. Nobody edits it.

## 3. Tasks

Use the words and values given. If one doesn't work, report it instead of trying another.

### Task 1: Rebuild the Projects page

- **Work:** In `website/projects.html`, keep the head and header as they are. Replace the whole `main` with this:

  ```html
  <main>
    <div class="about-page projects-page">
      <div class="about-title">
        <p class="about-intro">Browse my recent</p>
        <h1>Projects</h1>
      </div>

      <div class="project-boxes">
        <div class="about-box project-box">
          <img class="project-picture" src="northbridge-portal-card.png" width="1266" height="844" alt="Student portal, shown with fictional data.">
          <h2>Northbridge</h2>
          <p>University system with four portals</p>
          <div class="buttons project-buttons">
            <a class="button" href="northbridge.html" aria-label="Case study: Northbridge">Case study</a>
          </div>
        </div>

        <div class="about-box project-box">
          <svg class="project-picture" viewBox="0 0 360 240" role="img" aria-label="Diagram: spec writer, builder and tester in order, then code, security and design reviewers at the same time, then publisher.">
            <path d="M114 41H128M232 41H246M298 70V100M62 100V85H298M180 85V100M62 158V173H298V158M180 158V188" fill="none" stroke="#FFFFFF" stroke-width="2"/>
            <g fill="#FFFFFF">
              <rect x="10" y="12" width="104" height="58" rx="12"/>
              <rect x="128" y="12" width="104" height="58" rx="12"/>
              <rect x="246" y="12" width="104" height="58" rx="12"/>
              <rect x="10" y="100" width="104" height="58" rx="12"/>
              <rect x="128" y="100" width="104" height="58" rx="12"/>
              <rect x="246" y="100" width="104" height="58" rx="12"/>
              <rect x="120" y="188" width="120" height="40" rx="12"/>
            </g>
            <g fill="#11284A" font-size="19" font-weight="600" text-anchor="middle">
              <text x="62" y="37">Spec</text>
              <text x="62" y="59">writer</text>
              <text x="180" y="48">Builder</text>
              <text x="298" y="48">Tester</text>
              <text x="62" y="125">Code</text>
              <text x="62" y="147">reviewer</text>
              <text x="180" y="125">Security</text>
              <text x="180" y="147">reviewer</text>
              <text x="298" y="125">Design</text>
              <text x="298" y="147">reviewer</text>
              <text x="180" y="215">Publisher</text>
            </g>
          </svg>
          <h2>AI agent team</h2>
          <p>Seven AI agents that built this website</p>
          <div class="buttons project-buttons">
            <a class="button" href="ai-agent-team.html" aria-label="Case study: AI agent team">Case study</a>
            <a class="button" href="https://github.com/phillipAltidor/phillipAltidor.github.io">Website code</a>
          </div>
        </div>

        <div class="about-box project-box">
          <!-- To use a screenshot, replace this div with:
               <img class="project-picture" src="FILE.png" width="1266" height="844" alt="What it shows">
               Use a 3:2 picture, and put its real size in width and height. -->
          <div class="project-picture project-picture-name" aria-hidden="true">MovieMax</div>
          <h2>MovieMax</h2>
          <p>AI movie search in plain English</p>
          <div class="buttons project-buttons">
            <a class="button" href="moviemax.html" aria-label="Case study: MovieMax">Case study</a>
          </div>
        </div>
      </div>
    </div>
  </main>
  ```

- **Depends on:** None.
- **Acceptance criteria:**
  - `main` matches the block above. Only indentation may differ.
  - Everything outside `main` is the same as the baseline.

### Task 2: Create the case study pages

- **Work:** Create the three pages, using `about.html` as the pattern.
  1. **Head:** the same as in `about.html`, except for the title.
  2. **Header:** the same as in `about.html`, but no link has `aria-current`.
  3. **Main:** this structure, with the words from the tables:

     ```html
     <main>
       <div class="about-page case-study">
         <a class="back-link" href="projects.html">Back to projects</a>
         <h1>NAME</h1>
         <p>ROLE LINE</p>
         <h2>Problem</h2>
         <p>PROBLEM</p>
         <h2>What I built</h2>
         <p>WHAT I BUILT</p>
         <h2>Result</h2>
         <p>RESULT</p>
         <p class="case-tools">TOOLS LINE</p>
       </div>
     </main>
     ```

     **`northbridge.html`**

     | Part | Text |
     |---|---|
     | Title | Northbridge \| Phillip Altidor |
     | Name | Northbridge |
     | Role line | University system. I led development on a three-person capstone. |
     | Problem | Registration has many rules, and two students can try to take the last seat at the same time. |
     | What I built | The system has four portals, 20+ registration rules and row locks that prevent overbooking. |
     | Result | Covers 77 use cases. Deployed to AWS with HTTPS. |
     | Tools line | Tools: PHP, MySQL, Python, JavaScript, AWS EC2, nginx |

     Write "AWS EC2" as `AWS&nbsp;EC2`, so it stays on one line.

     On this page only, add these two lines after the tools line, as the last things in the column:

     ```html
     <img class="case-picture" src="northbridge-portal-card.png" width="1266" height="844" alt="Northbridge student portal home page">
     <p class="case-caption">Student portal, shown with fictional data.</p>
     ```

     **`ai-agent-team.html`**

     | Part | Text |
     |---|---|
     | Title | AI agent team \| Phillip Altidor |
     | Name | AI agent team |
     | Role line | Personal project: seven AI agents in Claude Code. |
     | Problem | One AI doing everything can miss its own mistakes. |
     | What I built | Each of the seven agents has one job, and only the tools it needs. I approve the plan and the final result. |
     | Result | It built, tested and published this website. |
     | Tools line | Tools: Claude Code, Git, GitHub |

     **`moviemax.html`**

     | Part | Text |
     |---|---|
     | Title | MovieMax \| Phillip Altidor |
     | Name | MovieMax |
     | Role line | Research project, advised by my professor. I built the database, the AI search, the result ranking and the SQL safety rules. |
     | Problem | People often remember the story, not the title. |
     | What I built | The app lets people search in plain English, with OpenAI embeddings and pgvector. |
     | Result | It finds movies from a description, and SQL written by the AI can only read one approved table. |
     | Tools line | Tools: Python, Flask, PostgreSQL, pgvector, OpenAI API |

- **Depends on:** None.
- **Acceptance criteria:**
  - Each page's title and words match its table exactly, in the order of the structure above, with nothing added.
  - Each page has one `h1`, three `h2`, and one link in `main`. Northbridge has one picture with the caption below it. The other two pages have no picture.
  - Each `header` matches the one in `about.html`, apart from the missing `aria-current`.

### Task 3: Update the styles

- **Work:** In `website/style.css`, make only these edits:
  1. Replace the comment above `.about-page` with:

     ```css
     /* About page. Projects also uses .about-page, .about-title, .about-intro
        and .about-box, and the case study pages use .about-page, so check
        all of them after a change.
        Keep the top and bottom padding equal, so the content stays centered. */
     ```

  2. Replace everything from the comment `/* Projects page. The boxes are stacked until the laptop size. */` through the end of the `.project-box .project-tools` rule with:

     ```css
     /* Projects page. The cards are stacked until the laptop size,
        and no wider than they are in a row. */
     .project-boxes {
       display: grid;
       gap: 32px;
       max-width: 412px;
       margin: 0 auto;
     }

     /* Used with .about-box. The column lets the buttons sit at the bottom. */
     .project-box {
       display: flex;
       flex-direction: column;
     }

     /* Every card picture has this size and shape: an img, an svg or a div.
        .project-box is needed here to win over the .about-box svg rule. */
     .project-box .project-picture {
       display: block;
       width: 100%;
       height: auto;
       aspect-ratio: 3 / 2;
       margin: 0 0 16px;
       border-radius: 16px;
       background-color: #11284A;
       object-fit: cover;
     }

     /* A project's name in place of a picture */
     .project-box .project-picture-name {
       display: flex;
       align-items: center;
       justify-content: center;
       color: #FFFFFF;
       font-size: 32px;
       font-weight: 600;
     }

     /* The auto margin lines up the buttons at the bottom of cards in a row */
     .project-buttons {
       flex-wrap: nowrap;
       margin-top: auto;
       padding-top: 16px;
     }

     /* 128px wide like other buttons, but two can shrink to fit a small phone.
        The smaller side padding only shows when they shrink. */
     .project-buttons .button {
       flex: 0 1 128px;
       padding: 0 6px;
       min-width: max-content;
     }

     /* Case study pages: one narrow column, so lines are easy to read.
        The auto bottom margin keeps it at the top, so every page starts
        at the same height. */
     .case-study {
       width: 100%;
       max-width: 600px;
       margin: 0 auto auto;
     }

     .back-link {
       display: block;
       width: fit-content;
       line-height: 44px;
     }

     .case-study h1 {
       margin: 8px 0;
       line-height: 1.2;
     }

     .case-study h2 {
       margin: 24px 0 4px;
       font-size: 18px;
       font-weight: 600;
       line-height: 1.3;
     }

     /* Fills each line, but avoids one word alone on the last */
     .case-study p {
       margin: 0;
       text-wrap: pretty;
     }

     .case-study .case-tools {
       margin-top: 24px;
       font-size: 14px;
     }

     /* Northbridge's screenshot, as wide as the text, with a small caption */
     .case-picture {
       display: block;
       width: 100%;
       height: auto;
       margin-top: 24px;
       border-radius: 16px;
     }

     .case-study .case-caption {
       margin-top: 8px;
       font-size: 14px;
     }
     ```

  3. Replace the comment above the `min-width: 601px` block with `/* Wider than a phone: more space, larger text and About's boxes two in a row */`.
  4. At the end of the `min-width: 1201px` block, replace the comment `/* Projects: three boxes in a row, as wide as the page content */` and its `.project-boxes` rule with:

     ```css
     /* Projects: three cards in a row, as wide as the page content.
        Less space around the title, so the page fits a laptop screen. */
     .project-boxes {
       grid-template-columns: repeat(3, 1fr);
       max-width: none;
     }

     .projects-page {
       padding: 32px 0;
     }

     .projects-page .about-title {
       margin-bottom: 32px;
     }
     ```

- **Depends on:** Tasks 1 and 2.
- **Acceptance criteria:**
  - Those four edits are the only difference from the baseline in `style.css`.
  - `project-link` and `project-tools` appear nowhere in `website/`.
  - The file has only four `@media` blocks, at 601px, 768px (Contact only), 1201px and 1700px (Projects only).
  - Every class used in the four pages has a rule in `style.css`.
  - The only colors in the file are #11284A, #FFFFFF, #4D5E77 and #C4C9D2.

### Task 4: Check the result

- **Work:** Check everything below, plus the criteria in Tasks 1 to 3. If something fails, report it. Don't change a value to make it pass.
- **Depends on:** Tasks 1 to 3.
- **How to read these checks:**
  - "The test sizes" are 320 x 568, 375 x 812, 768 x 1024, 1000 x 800, 1200 x 800, 1201 x 800, 1366 x 768 and 1920 x 1080.
  - Test every size with scrollbars hidden. Then repeat with visible 15px scrollbars at 320 and 1201 only.
  - Sizes and positions may differ by up to 1px. This doesn't apply to the pixel-identical check.
- **Acceptance criteria:**

  **Cards**
  - The order is Northbridge, AI agent team, MovieMax. Sizes are:

    | Window width | Layout | Card width | Picture |
    |---|---|---|---|
    | 320 | Stacked | 288px | 238 x 158.7px |
    | 320, visible scrollbars | Stacked | 273px | 223 x 148.7px |
    | 375 | Stacked | 343px | 293 x 195.3px |
    | 768, 1000, 1200 | Stacked, centered | 412px | 362 x 241.3px |
    | 1201 | Three in a row | 357.7px | 307.7 x 205.1px |
    | 1201, visible scrollbars | Three in a row | 352.7px | 302.7 x 201.8px |
    | 1366 | Three in a row | 412px | 362 x 241.3px |
    | 1700 and up | Three in a row, centered | 505px | 455 x 303.3px |

  - The gap between cards is 32px. Each card has a white background, a 1px #C4C9D2 border, 32px corners and 24px padding.
  - All three pictures are the same size at each window width, with 16px corners that visibly clip the picture.
  - Names, lines and buttons are centered in the card.
  - In a row, the cards have equal height, and the tops of the pictures, names, lines and buttons line up. Below 1700px, the first card starts at the left edge of the header's name, and the last ends at the right edge of "Resume". From 1700px, the row is centered in the window and wider than the header's content.

  **Buttons**
  - Every button is outlined, 48px tall, with its text on one line. "Case study" and "Website code" sit side by side with a 16px gap at every test size, inside the card's padding.
  - Every button is 128px wide, except the two in the agent team card at 320, which may be narrower.
  - If the two buttons don't fit at 320, that is a failure to report. Don't let them wrap or shrink the text.

  **Agent diagram**
  - It shows seven white shapes on navy: spec writer, builder and tester in the first row, the three reviewers in the second, and publisher in the third.
  - Every label is in Poppins and inside its shape, with at least 4 SVG units free on the left and right (measure with `getBBox`).
  - Labels display at about 12.5px at 320 with scrollbars hidden, and about 19px at 1366.

  **Case study pages**
  - The column is 600px wide and centered from 768px up. Below that, it fills the page inside the side padding. Text is left-aligned.
  - "Back to projects" starts at the same height on all three pages at each window size, 32px below the header at 600px and below, and 48px from 601px. Extra space goes at the bottom.
  - No line has 80 characters or more.
  - "AWS EC2" never breaks across two lines.
  - On Northbridge, the picture is as wide as the column, 3:2, with 16px corners. It is 24px below the tools line, and the caption is 8px below it. At 1366 x 768, everything from "Back to projects" to the tools line shows without scrolling.
  - "Back to projects" is underlined, at least 44px tall, and opens `projects.html`.

  **Text**
  - All text is Poppins. It is #11284A, except the word "MovieMax" in the navy box, which is white.

    | Text | 600px and below | 601px and up | Weight |
    |---|---|---|---|
    | "Browse my recent" | 16px | 16px | 400 |
    | `h1` on all four pages | 32px | 48px | 700 |
    | Card names | 24px | 28px | 600 |
    | Case study headings | 18px | 18px | 600 |
    | Card lines, sentences and "Back to projects" | 16px | 16px | 400 |
    | Buttons | 14px | 14px | 500 |
    | Tools lines, and the Northbridge caption | 14px | 14px | 400 |
    | "MovieMax" in the navy box | 32px | 32px | 600 |

  **Fit**
  - Projects, AI agent team and MovieMax show in full without scrolling at 1366 x 768 and 1920 x 1080. Projects also does at 1201 x 800. Northbridge may scroll, because of its picture.
  - At every test size, no page scrolls sideways, and no text is cut off or overlaps.

  **Header and keyboard**
  - On all four pages, the header has the same size and position as on About. On Projects, only the Projects link is underlined. On the case study pages, no menu link is.
  - At 1200 and below, the menu button opens and closes the list, and Escape closes it. The open list sits in front of the page and moves nothing.
  - With the menu closed, Tab reaches the header links (or the name and menu button at 1200 and below), then the links in `main` from top to bottom, and nothing else. With the menu open, its four links come before those in `main`, and reaching `main` closes the menu.
  - Each item reached shows the full 3px navy outline.
  - The accessible names of the case study links are "Case study: Northbridge", "Case study: AI agent team" and "Case study: MovieMax". The navy MovieMax box is hidden from screen readers.
  - The pages request nothing from another site, and log no console error except for the missing `favicon.ico`.

  **Files and other pages**
  - `website/northbridge-student-portal.png` no longer exists. `design/northbridge-student-portal.png` does, with the SHA-256 `06f31bc9bde18dae5527c749233db5ced330515195afd40e4ceb048c29fe3a77`.
  - Home and About are pixel-identical to the baseline at every test size.
  - Each "Case study" button opens the right page.

### How to check it

Run commands from the project folder. Put scripts and baseline copies in a temporary folder outside the project.

- `git status --short website` and `git diff --name-status 8900e0d -- website`: together show only `projects.html` and `style.css` changed, the three case study pages and `northbridge-portal-card.png` added, and `northbridge-student-portal.png` gone.
- Serve `website/` from a local web server. Confirm that `window.innerWidth` is the width being tested, and wait for the fonts before measuring.
- For visible scrollbars, add a temporary style in the test browser only.
- Check the GitHub link's address without opening it.
- **Screenshots:** delete the old files in `reports/screenshots/projects-page/`, then save new ones there with scrollbars hidden and the menu closed, unless a name says otherwise.
  - For each of `projects`, `northbridge`, `ai-agent-team` and `moviemax`: `NAME-laptop.png` (1366 x 768), `NAME-large.png` (1920 x 1080) and `NAME-phone.png` (375 x 812).
  - For Projects only: `projects-320.png`, `projects-1200.png`, `projects-1201.png`, and `projects-phone-menu.png` (375 x 812, menu open).
  - Where a page scrolls, also save the full page with `-full` before `.png`.

**Needs a person**
- Whether the pages look right to Phillip, and match the reference closely enough.
- A real phone, and browsers other than Chrome.

The tester lists any check it couldn't do as "needs a human", not as passed.

## 4. Must Not Break

- How Home and About look and work.
- The menu on every page, with its four links in the same order.
- Every `style.css` rule that Home and About use.
- The resume PDF, fonts and `menu.js`, unchanged.
- "View projects" on Home, and "Projects" in every menu, still open `projects.html`.

## 5. Risk

**Level:** Low.

**Reason:** It changes one unpublished page and adds three small ones. It handles no private data and is easy to undo.

## 6. Open Questions and Blockers

- **Open questions:** None that stop the build.
- **Before publishing:** The Contact page must exist. Phillip confirmed on 2026-12-23 that the student in the Northbridge picture, Emily, is made-up data and that the campus photo is AI-generated, so he can use both.
- **Blockers:** None. Where `design/reference-projects.png` differs from this spec, the spec wins, as Phillip decided.

## 7. Change: larger cards and names, and a new About sentence

Requested by Phillip on 2026-12-23. "Baseline" in this section means commit `ef89bc7`.

**Goal:** Make the project cards and names easier to read, and say on About which roles Phillip is looking for.

**Who changes what**
- **Builder:** does Tasks 5 to 7. Changes only `website/style.css` and `website/about.html`.
- **Tester:** does Task 8. Changes only `reports/screenshots/larger-cards/`.

**Not included:** any change to `projects.html`, the header, other pages, or the 32px "MovieMax" in the navy box. No merging or publishing. Phillip sees the screenshots first.

If a given value doesn't work, report it instead of trying another.

### Task 5: Larger project names

- **Work:** In `website/style.css`:
  1. Directly after the `.project-box` rule, add:

     ```css
     /* Must come after the .about-box h2 rule, to win over it */
     .project-box h2 {
       font-size: 24px;
     }
     ```

  2. At the end of the `min-width: 601px` block, add:

     ```css
     .project-box h2 {
       font-size: 28px;
     }
     ```

- **Depends on:** None.
- **Acceptance criteria:**
  - Project names are 24px at 600px and below, and 28px from 601px. Weight stays 600.
  - Each name is on one line at every test size in Task 8.
  - Box titles on About and headings on the case study pages are still 18px.

### Task 6: Larger cards on large screens

- **Work:** In `website/style.css`:
  1. At the end of the file, add:

     ```css
     /* Large screens: wider project cards. The row is wider than the page
        content, and sticks out the same amount on both sides. */
     @media (min-width: 1700px) {
       .project-boxes {
         grid-template-columns: repeat(3, 505px);
         justify-content: center;
       }
     }
     ```

  2. Replace the comment at the top of the file with:

     ```css
     /* Shared styles for every page.
        The main rules are for phones. The four blocks at the end change them
        for wider windows: 601px and up, 768px and up (Contact only), laptops
        at 1201px and up, then 1700px and up (Projects only). */
     ```

- **Depends on:** None.
- **Acceptance criteria:**
  - At 1700 and 1920, each card is 505px wide with 32px between them, and each picture is 455 x 303.3px (3:2).
  - At those widths, the space left of the first card equals the space right of the last.
  - At 1699 and below, card widths and picture sizes match the baseline.

### Task 7: New About sentence

- **Work:** In `website/about.html`, in the `about-story` paragraph, replace "I build full-stack and AI software that solves real problems." with "I'm looking for forward deployed engineer and AI automation roles." Change nothing else.
- **Depends on:** None.
- **Acceptance criteria:**
  - The paragraph is exactly: "I'm looking for forward deployed engineer and AI automation roles. I led development of Northbridge, a university system with four portals, from database design to AWS. Before that, I analyzed billing accounts to find what went wrong and explained it to customers."
  - `grep -n 'I build full-stack' website/about.html` prints nothing.
  - That sentence is the only difference from the baseline in `about.html`.

### Task 8: Check both pages

- **Work:** Serve `website/` from a local web server, wait for the fonts, and check everything below, plus the criteria in Tasks 5 to 7. Sizes may differ by up to 1px. Report failures. Don't fix them.
- **Depends on:** Tasks 5 to 7.
- **The test sizes:** 320 x 568, 375 x 812, 600 x 900, 601 x 900, 1200 x 800, 1201 x 800, 1366 x 768, 1699 x 1000, 1700 x 1000 and 1920 x 1080, with scrollbars hidden. Repeat 1700 with a visible 15px scrollbar.
- **Acceptance criteria:**
  - Projects shows in full without scrolling at 1201 x 800, 1366 x 768 and 1920 x 1080. At 1366 x 768 it needs about 752px, so there is little room to spare.
  - About shows in full without scrolling at 1366 x 768 and 1920 x 1080.
  - From 1201px, the three cards have equal height, and the tops of their pictures, names, lines and buttons line up.
  - Buttons keep their baseline size, and the two in the agent team card stay side by side.
  - At every test size, neither page scrolls sideways, and no text is cut off or overlaps.
  - The header on both pages is pixel-identical to the baseline at every test size.
  - On About, everything except the paragraph keeps its baseline size, and its position too unless the paragraph's number of lines changes.
  - Home, Contact and the three case study pages are pixel-identical to the baseline at 375 x 812, 1366 x 768 and 1920 x 1080.
  - `git diff --name-only ef89bc7 -- website` prints only `website/about.html` and `website/style.css`.
- **Screenshots:** For each of `projects` and `about`, save these in `reports/screenshots/larger-cards/` with the menu closed: `NAME-large.png` (1920 x 1080), `NAME-laptop.png` (1366 x 768), `NAME-phone.png` (375 x 812) and `NAME-phone-full.png` (375px wide, whole page).

**Needs a person:** whether both pages look right to Phillip. He says yes before any merge.

**Must not break:** the menu and header, the stacked cards at 1200px and below, every button's link, and all other pages.

**Risk:** Low. Two small style changes and one sentence, all easy to undo. No private data is involved.

**Open questions and blockers:** None that stop the build.
