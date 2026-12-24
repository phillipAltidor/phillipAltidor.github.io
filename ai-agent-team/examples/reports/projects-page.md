# Projects page: agent reports

The spec was already approved, so the spec-writer was not used for this job.

## Builder

Tasks 1 and 2 are built, not verified. I have no browser or shell here, so I haven't seen the page rendered or run any git commands.

**1. Files**
- Created: website/projects.html
- Changed: website/style.css

**2. Tasks**
- Task 1, create the page: built, not verified.
- Task 2, style the boxes: built, not verified. I made only the three edits in the spec: the comment above `.about-page`, the new rules after `.about-story`, and the rule at the end of the 1201px block.
- Task 3, check the result: not done. It belongs to the tester.

**3. How the code works**
- The page copies About's head and header, with the title changed and the current-page mark moved to the Projects link.
- The title and boxes reuse About's styles. The new `project-` styles add left-aligned text, small headings and the tools line.
- The boxes are in a grid: one column by default, three equal columns from 1201px.
- Each box is a flex column. The automatic space above the tools line pushes it to the bottom, so the tools lines should line up across a row.

**4. What the tester should check**
- Everything in Task 3, plus the Task 1 and 2 acceptance criteria. That includes comparing the words with the spec's tables and running both git checks against `d185e1f`.
- Most likely places for a layout problem:
  - 1201px with visible scrollbars, where the boxes are narrowest in a row.
  - 1366 x 768, where each Problem sentence must show without scrolling.
  - 320px, where the GitHub link must fit on one line.
  - The bottoms of the tools lines, because they may wrap to different numbers of lines.
- Home and About should be pixel-identical to the baseline. No existing CSS rule was changed, only the comment.

**5. Unsure about**
- No questions about the spec, and I found no conflicts in it.
- The Contact menu link leads nowhere until that page exists, which the spec expects.

## Tester

PASS

Every testable criterion in specs/projects_page.md passed. One Home/About comparison differed once and then matched on every repeat (see "One result to know about").

I tested in installed Chrome (headless, empty profile) through a local server. The baseline was a copy of commit d185e1f in a temporary folder. "All 10 setups" means the 8 test sizes with scrollbars hidden, plus 320 and 1201 with real 15px scrollbars (content width confirmed as 305 and 1186).

## 1. Criteria

**Task 1: page**

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| Words in `main` | Script comparing the page text with the spec tables, in order | Exact match | All 30 pieces of text match, in order | Pass |
| Browser tab | Read the title in Chrome | Projects \| Phillip Altidor | Same | Pass |
| Head and header | Compared with `about.html` | Same except the title and `aria-current` | Same; `aria-current` is only on Projects | Pass |
| Elements in `main` | Counted tags | 1 h1, 3 h2, 9 h3, no svg/img/form/button/footer | Same | Pass |
| Link | Read the address and label, did not open it | One link, as in step 6 | Same, opens in the same tab | Pass |
| No `style=`, `<style>`, `tabindex`, inline script | Search | None | None | Pass |
| "Never on the page" list | Pattern search, and read the page | None | None | Pass |

**Task 2: styles**

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| Only the three edits | Diff against d185e1f, plus a comparison with the spec's CSS | Three edits | Three edits; both CSS blocks match (indentation aside) and are in the right places | Pass |
| `@media` blocks | Search | 601 and 1201 only | Same | Pass |
| Every class has a rule | Script | All | All 10 | Pass |
| Colors | Search | The four listed | The four listed | Pass |

**Task 3: result**

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| Order, layout, widths | Measured in all 10 setups | Spec table | 288 (273 with scrollbars), 343, 704, 880, 880, 357.7 (352.7 with scrollbars), 412, 412 | Pass |
| Gap between boxes | Measured | 32px | 32px | Pass |
| Row alignment | Measured at 1201 and up | Equal heights, tops and tools-line bottoms; edges match the name and "Resume" | All match within 0.02px | Pass |
| Box style | Computed styles | White, 1px #C4C9D2, 32px corners, 24px padding, left-aligned | Same | Pass |
| Text sizes, weights, font, color | Computed styles in all 10 setups | Spec table | Same | Pass |
| Title centering and spacing | Measured | Centered; 32px or 48px below | Same | Pass |
| Fit at 1366 x 768 | Measured | Title, names, what-it-is lines and Problem sentences visible | The lowest of these ends at 533px | Pass |
| Fit at 1920 x 1080 | Page height | No scrolling | 1080px | Pass |
| Sideways scrolling, cut-off or overlapping text | Measured in all 10 setups, and viewed 6 of the 14 screenshots | None | None | Pass |
| Header matches About | Compared positions in all 10 setups | Same | Same; only Projects has the 2px underline | Pass |
| Menu at 1200 and below | Clicked the button twice, pressed Escape, compared positions, checked what is in front | Opens, closes, Escape closes, in front, moves nothing | Same; Escape returns focus to the button | Pass |
| GitHub link | Measured | Underlined, one line at 320, at least 44px tall | Same, 44px tall | Pass |
| Tab order and outlines | Pressed Tab at every size, menu closed and open | Spec order, full 3px navy outline | Same; reaching the GitHub link closes the menu | Pass |
| Requests and console | Logged both | Nothing external; only the favicon error | Same | Pass |
| Home and About pixel-identical | Full-page screenshots against the baseline, all 10 setups | Identical | Identical, with one exception that did not repeat (see below) | Pass |
| Links to the new page | Clicked "View projects" on Home, and "Projects" in the menu on Home and About, at 375 and 1366 | Open `projects.html` | All open it | Pass |

**Must Not Break**

| Item | What I ran | Actual | Result |
|---|---|---|---|
| Home and About look and work the same | Pixel comparison and clicks above | Unchanged; Home is exactly 768px tall at 1366 x 768 | Pass |
| Menu links and order | Header comparison and Tab order | Same four, same order | Pass |
| Existing `style.css` rules | Diff | Only a comment changed | Pass |
| Resume PDF, fonts, `menu.js`, `northbridge-student-portal.png` | `git status` and diff against d185e1f | Unchanged | Pass |

**One result to know about**
- About at 320 with visible scrollbars differed from the baseline in one run. The page size was the same.
- I repeated that check 5 times as a full page and 5 times as a window view, waiting longer before each capture. All 10 were pixel-identical.
- I didn't keep the differing picture, so the cause is unconfirmed. Capture timing is my best guess. No existing style rule changed.

**Unusual cases tried, no problems**
- Widths of 280, 600, 601, 683, 1280, 1440 and 2560: no sideways scrolling, and the title size changes at 601 as intended.
- Extra letter and word spacing at 320, 1201 and 1366: no cut-off text.
- Widening the window with the menu open: the menu closes.
- JavaScript off at 375: the menu links show and the button is hidden.

## 2. Failures

None.

## 3. Gaps in the spec (not failures; Phillip decides)

- At 1366 x 768, the bottom edge of the window cuts through the tools lines. The spec allows scrolling there.
- Some line breaks split terms: "AWS / EC2" in the Northbridge tools line at 1366 and 1920, and "three- / person" at 320.
- In a row, the AI agent team box has a visible empty space between the GitHub link and its tools line, because the tools lines align at the bottom.
- The Contact menu link gives a 404. The spec expects this until that page exists, but visitors would see it if this were published first.

## 4. Not tested

- Needs a human: whether the page looks right to Phillip and makes its point in 30 seconds.
- Needs a human: a real phone, and browsers other than Chrome.
- I did not open the GitHub link, so I haven't confirmed that the address loads. The spec says to check the address only.

## 5. Screenshots

Each picture's width is confirmed. The browser session is closed and both local servers are stopped. The only project files I added are these:

- reports/screenshots/projects-page/projects-laptop.png
- reports/screenshots/projects-page/projects-laptop-full.png
- reports/screenshots/projects-page/projects-large.png
- reports/screenshots/projects-page/projects-phone.png
- reports/screenshots/projects-page/projects-phone-full.png
- reports/screenshots/projects-page/projects-phone-menu.png
- reports/screenshots/projects-page/projects-320.png
- reports/screenshots/projects-page/projects-320-full.png
- reports/screenshots/projects-page/projects-768.png
- reports/screenshots/projects-page/projects-768-full.png
- reports/screenshots/projects-page/projects-1000.png
- reports/screenshots/projects-page/projects-1000-full.png
- reports/screenshots/projects-page/projects-1200.png
- reports/screenshots/projects-page/projects-1200-full.png

There is no full-page picture at 1920 because that page doesn't scroll.

## Code reviewer

PASS

No High or Medium problems.

**Problems (both Low, neither blocks)**

1. Low. Shared styles still carry About-only names. `website/projects.html` lines 28-30 and 35 use `about-page`, `about-title`, `about-intro` and `about-box`.
   - Why it matters: someone editing an `.about-` rule could change Projects without meaning to.
   - Fix: nothing needed now. The spec requires these names, and the comment at `website/style.css` lines 322-323 warns about it. If a third page reuses them, rename them to neutral names in a separate change.

2. Low. The comment at `style.css` line 440 says "two boxes in a row", which is now true only of About's boxes. Project boxes stay stacked at that width.
   - Why it matters: it could mislead someone editing that block.
   - Fix: say "About's boxes two in a row". The spec allows only three edits to this file, so this belongs in a later change.

**Done well**
- The page follows the `about.html` pattern. The head and header differ only in the title and in where `aria-current` sits.
- By reading, the text in `main` matches the spec's tables, link and order. I found nothing extra and nothing from the "Never on the page" list.
- The CSS is small and the three additions match the spec. Each class has a rule, and no new colors or breakpoints were added.
- The cascade works as intended. `.project-box .project-tools` overrides the `.about-box p + p` margin, so the tools lines sit at the bottom of each box.
- The new comments explain why each rule is there, in the same style as the rest of the file.
- I saw no leftover or unused code. In the four screenshots I opened (1366, 1920, 1000 and 320 full page), the layout is clean, with no overlap or clipping.

**Couldn't judge**
- I had no shell, so I didn't run `git diff` against `d185e1f`. I can't confirm that the three edits are the only changes to `style.css`, or that no other website file changed.
- I didn't run the page. Keyboard order, the menu, console errors, the exact measurements, and whether Home and About are pixel-identical are for the tester.
- Whether the page makes its point in 30 seconds, and how it looks on a real phone or in other browsers, needs a person.

## Security reviewer

PASS

No High or Medium problems. Two Low notes. Neither is a flaw in the new code.

## 1. Problems

| Problem | File and line | Level | Why it matters | How to fix |
|---|---|---|---|---|
| A screenshot of a named student's record (name, major, GPA, credits) sits in the folder that gets published. No page uses it. This is not part of this change. | `website/northbridge-student-portal.png` (top right, welcome banner and "Academic Summary" row) | Low | Anything in `website/` is public, even if no page links to it. The resume and `design/home_page.md` line 71 say the data is fictional, but the picture has no caption saying so. | Phillip confirms the student is fictional. If the picture isn't needed, he could move it out of `website/`. |
| Six older reports contain full file paths that show the computer's username. This is not part of this change. | `reports/`: `about-page-layout.md`, `about-page.md`, `home-headline.md`, `layout-fixes.md`, `menu-banner.md`, `restyle.md` (219 matches in total) | Low | They are harmless while only `website/` is published. They would show a personal computer path if the whole project were ever pushed. | Keep publishing only `website/`, never the project's own history. |

## 2. Checked and found clean

**`website/projects.html` (read in full)**
- It has no passwords, keys, tokens, comments, phone number, home address, student data, teammates' names or contact details, server address or computer paths.
- It says "AWS EC2" and "nginx", but gives no address. The resume already lists both.
- The only outside link is the GitHub repository address named in the spec. It is a normal link that sends no form data. It opens in the same tab, so the page isn't exposed to the new-tab risk.
- The link label says "Website code on GitHub", so it doesn't claim the repository contains the agents.
- It has no form, input field, inline script or outside code. The only script is the local `menu.js`.

**Claims on the page (the "can't back up" rule)**
- **Northbridge:** the four portals, 20+ rules, row locks, 77 use cases and AWS with HTTPS all match the resume. The role wording matches CLAUDE.md.
- **MovieMax:** the course project, embeddings, pgvector and one approved table match the resume.
- **AI agent team:** there are exactly seven agent files in `~/.claude/agents`, each with its own limited tool list.

**`website/style.css` (read in full)**
- It loads only the four local font files. It has no `@import`, outside address or private detail in its comments.

**Other files**
- **`website/menu.js`:** it sends nothing, stores nothing and doesn't insert user input into the page.
- **`website/index.html` and `website/about.html`:** no secrets or private details. The outside links on Home go to Phillip's own LinkedIn and GitHub.
- **Resume PDF:** no phone number or street address, only a general area and the email approved in CLAUDE.md. The document details I could search show only his name and the software used. Its links are his email, GitHub and LinkedIn.
- **New screenshots:** I opened `projects-laptop-full.png` and `projects-phone-menu.png`. They show only the page, with no address bar or desktop.
- **Project-wide pattern search:** no phone numbers, private server addresses or common key formats in the files the search covers. The number matches in `index.html` and `specs/home_page.md` are icon drawing data. The matches in the `impeccable` skill files are the standard local address, 127.0.0.1.
- **`.env` files:** I found none, and `.gitignore` covers `.env`, `.env.*` and `*.env`.

## 3. Couldn't check

- **Git history and the exact diff:** I have no command tool. I read both changed files in full, but didn't compare `style.css` with the baseline or search old commits for secrets.
- **The public repository and live site:** I didn't visit them. The local Git config has no remote, so I can't confirm what is public now.
- **Whether the student in the screenshot is fictional:** only Phillip can confirm.
- **Claims against the real projects:** I compared the wording with the resume, not with the Northbridge or MovieMax code.
- **The other 12 new screenshots:** I didn't open them.
- **Hidden text in images and the PDF:** my search can't fully read compressed or binary content.

**Before publishing (not a security problem):** the Contact link in the menu points to `contact.html`, which doesn't exist yet. The spec expects this, but the publisher's own rules make it stop on a broken page link.

## Design reviewer

CHANGES

The page is clean, on brand and shows no AI-style decoration. A first-time visitor can tell within 10 seconds that it lists three projects. There are two Medium problems, and the spec causes both. I ran the unslop skill as an audit only and changed nothing.

**Problems**

1. **Medium: the AI agent team box doesn't say what the project is.**
   - Where: `website/projects.html` lines 49 and 53. The spec causes it (`specs/projects_page.md`, Box 2 table).
   - The line under the name is only "Personal project." CLAUDE.md asks for "one line on what it is".
   - "Seven agents" never says they are AI agents in Claude Code. "Claude Code" appears only in the small tools line, which is below the fold at 1366 x 768.
   - The fix also doesn't visibly answer the problem. The problem is that one AI "can miss its own mistakes", but nothing says that one agent checks another's work.
   - Fix: get Phillip's approval for new words built only from known facts. For example, "Personal project: seven AI agents in Claude Code." Then add to "What I built" that separate agents check the work, if he can back that up.

2. **Medium: from 601px to 1200px, the boxes don't share edges with the name and menu button.**
   - Where: `website/style.css` lines 402-407, from Task 2 of the spec.
   - The boxes are capped at 880px and centered, while the header runs to 32px from each side.
   - At 1200px the name starts at x=32 and the boxes at x=160. At 1000px they are 28px apart, which looks like a near miss. See `projects-1200.png` and `projects-1000.png`.
   - CLAUDE.md says the name and last link line up with the content edges.
   - Fix: remove the 880px cap so the boxes reach the page padding. Lines of text would then get very long at 1200px. The other choice is for Phillip to accept the narrower centered column, as About does, and say so in CLAUDE.md. This is his call.

3. **Low: at 1366 x 768 the tools lines are sliced in half at the bottom of the screen.**
   - Where: `website/style.css` lines 468-474. See `projects-laptop.png`.
   - The spec allows scrolling here, but the half-line looks cropped, and tools are something a recruiter scans for. The page only runs about 110px past the screen.
   - Fix: tighten the space above and below the title on this page only, so About doesn't change. Recheck that the tools lines then show in full.

4. **Low: "AWS EC2" breaks across two lines in the three-column layout.**
   - Where: `website/projects.html` line 44. It shows at 1366 and 1920.
   - Fix: put a non-breaking space between "AWS" and "EC2". The visible words stay the same.

**What works and should stay**
- The same order in all three boxes (Problem, What I built, Result) makes them quick to scan and compare.
- In the laptop layout, the boxes have equal height, their tops and tools lines line up, and their outer edges match the name and "Resume".
- The header, title style, thin borders, navy on white and Poppins match About. The page holds up next to `design/reference-about.png`.
- There are no icons, pictures, gradients or hype words.
- The phone and 320px layouts stack cleanly, with readable text and no visible cut-off or overlap.
- The GitHub link is clearly a link, and its label doesn't overclaim.
- The open phone menu sits over the content and moves nothing.
- The Northbridge and MovieMax boxes state a clear problem and fix.

**What I couldn't judge without seeing it running**
- There is no screenshot at 1201 x 800, the narrowest three-column width. The spec's screenshot list doesn't ask for one.
- Hover and keyboard focus outlines, tab order, and Escape closing the menu.
- Visible scrollbars, a real phone, and browsers other than Chrome.
- Where the GitHub link leads, and whether Home and About are unchanged.
- The Contact menu link leads nowhere until that page is built, which the spec expects. It should be built or dealt with before this is published.

Screenshots are in `reports/screenshots/projects-page/`.

# Redesign with cards and case studies: first check

## Spec-writer

===SPEC===
# Spec: Projects page

Status: Written 2026-12-23. Awaiting Phillip's yes. Replaces the first version of this spec, which is already built. "Baseline" below means commit `8900e0d`.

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
            <a class="button" href="https://github.com/phillipAltidor/phillipAltidor.github.io">GitHub</a>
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

     **`ai-agent-team.html`**

     | Part | Text |
     |---|---|
     | Title | AI agent team \| Phillip Altidor |
     | Name | AI agent team |
     | Role line | Personal project: seven AI agents in Claude Code. |
     | Problem | One AI doing everything can miss its own mistakes. |
     | What I built | Each has one job, and only the tools it needs. I approve the plan and the final result. |
     | Result | It built, tested and published this website. |
     | Tools line | Tools: Claude Code, Git, GitHub |

     **`moviemax.html`**

     | Part | Text |
     |---|---|
     | Title | MovieMax \| Phillip Altidor |
     | Name | MovieMax |
     | Role line | An AI movie search, made for a course project. |
     | Problem | People often remember the story, not the title. |
     | What I built | The app lets people search in plain English, with OpenAI embeddings and pgvector. |
     | Result | It finds movies from a description, and SQL written by the AI can only read one approved table. |
     | Tools line | Tools: Python, Flask, PostgreSQL, pgvector, OpenAI API |

- **Depends on:** None.
- **Acceptance criteria:**
  - Each page's title and words match its table exactly, in the order of the structure above, with nothing added.
  - Each page has one `h1`, three `h2`, one link in `main`, and no picture.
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

     /* 128px wide like other buttons, but two can shrink to fit a small phone */
     .project-buttons .button {
       flex: 0 1 128px;
       min-width: max-content;
     }

     /* Case study pages: one narrow column, so lines are easy to read */
     .case-study {
       width: 100%;
       max-width: 600px;
       margin: 0 auto;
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
  - The file has only two `@media` blocks, at 601px and 1201px.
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
    | 1366, 1920 | Three in a row | 412px | 362 x 241.3px |

  - The gap between cards is 32px. Each card has a white background, a 1px #C4C9D2 border, 32px corners and 24px padding.
  - All three pictures are the same size at each window width, with 16px corners that visibly clip the picture.
  - Names, lines and buttons are centered in the card.
  - In a row, the cards have equal height, and the tops of the pictures, names, lines and buttons line up. The first card starts at the left edge of the header's name, and the last ends at the right edge of "Resume".

  **Buttons**
  - Every button is outlined, 48px tall, with its text on one line. "Case study" and "GitHub" sit side by side with a 16px gap at every test size, inside the card's padding.
  - Every button is 128px wide, except the two in the agent team card at 320, which may be narrower.
  - If the two buttons don't fit at 320, that is a failure to report. Don't let them wrap or shrink the text.

  **Agent diagram**
  - It shows seven white shapes on navy: spec writer, builder and tester in the first row, the three reviewers in the second, and publisher in the third.
  - Every label is in Poppins and inside its shape, with at least 4 SVG units free on the left and right (measure with `getBBox`).
  - Labels display at about 12.5px at 320 with scrollbars hidden, and about 19px at 1366.

  **Case study pages**
  - The column is 600px wide and centered from 768px up. Below that, it fills the page inside the side padding. Text is left-aligned.
  - No line has 80 characters or more.
  - "AWS EC2" never breaks across two lines.
  - "Back to projects" is underlined, at least 44px tall, and opens `projects.html`.

  **Text**
  - All text is Poppins. It is #11284A, except the word "MovieMax" in the navy box, which is white.

    | Text | 600px and below | 601px and up | Weight |
    |---|---|---|---|
    | "Browse my recent" | 16px | 16px | 400 |
    | `h1` on all four pages | 32px | 48px | 700 |
    | Card names, and case study headings | 18px | 18px | 600 |
    | Card lines, sentences and "Back to projects" | 16px | 16px | 400 |
    | Buttons | 14px | 14px | 500 |
    | Tools lines | 14px | 14px | 400 |
    | "MovieMax" in the navy box | 32px | 32px | 600 |

  **Fit**
  - All four pages show in full without scrolling at 1366 x 768 and 1920 x 1080. Projects also does at 1201 x 800.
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
- **Blockers:** Phillip's yes, and the reference picture. The main session compares the reference with this plan when it arrives, and updates the plan first if they disagree.
===DESIGN===
# Design plan: Projects page

Status: Awaiting Phillip's yes. Exact build values and checks are in `specs/projects_page.md`.

## The main idea

A picture, a name and buttons. A recruiter sees three projects at a glance and opens the one that interests them. The longer text is on a short case study page for each project.

## Reference picture

- `design/reference-projects.png`: the look Phillip asked for.

Comparison with the reference: **pending**. The picture had not arrived when this was written. This plan follows Phillip's written description only.

## Layout

### Projects, laptop (1201px and wider)

```
Phillip Altidor                     About   Projects   Contact   Resume
                                            --------
                         Browse my recent
                             Projects

( .-----------------. ) ( .-----------------. ) ( .-----------------. )
( |   screenshot    | ) ( |  agent diagram  | ) ( |    MovieMax     | )
( '-----------------' ) ( '-----------------' ) ( '-----------------' )
(     Northbridge     ) (    AI agent team    ) (      MovieMax       )
(      one line       ) (      one line       ) (      one line       )
(    (Case study)     ) ( (Case study)(GitHub)) (    (Case study)     )
```

The whole page fits a 1366 x 768 screen. At 1200px and below, the same cards stack in one centered column, no wider than on a laptop.

### The agent diagram

```
[Spec writer]--[ Builder ]--[ Tester ]
                                 |
      .-------------.------------'
[  Code     ]  [ Security ]  [ Design   ]
[ reviewer  ]  [ reviewer ]  [ reviewer ]
      '-------------.------------'
               [ Publisher ]
```

It shows the real order. The three reviewers work at the same time.

### Case study page, every size

```
Back to projects
Northbridge
Role line

Problem
...
What I built
...
Result
...

Tools: ...
```

## Colors

No new colors.

| Color | Used for |
|---|---|
| #FFFFFF | Background, cards, diagram shapes and lines, "MovieMax" in the navy box |
| #11284A | All other text, buttons, and the ground of the diagram and the MovieMax box |
| #C4C9D2 | Thin border on the cards and the open menu |

The diagram has a navy ground so that it matches the MovieMax box and the dark top of the Northbridge screenshot.

## Type

Poppins everywhere, with sans-serif as the backup.

| Text | 600px and below | 601px and up | Weight |
|---|---|---|---|
| "Browse my recent" | 16px | 16px | 400 |
| "Projects", and the name on a case study | 32px | 48px | 700 |
| Card names, and case study headings | 18px | 18px | 600 |
| Card lines and sentences | 16px | 16px | 400 |
| Buttons | 14px | 14px | 500 |
| Tools line | 14px | 14px | 400 |

Diagram labels are about 19px on a laptop and 12.5px on the smallest phone.

## Sizes and spacing

- Cards are 412px wide on a laptop and never wider. They have 32px corners, 24px padding and 32px between them.
- Pictures are 3:2 with 16px corners, 362 x 241px on a laptop.
- There is 16px between the picture and the name, and 16px between the line and the buttons.
- Buttons are 128px wide and 48px tall. On the smallest phones, the two in the agent team card get slightly narrower so they stay side by side.
- On a laptop, there is 32px above the title, below it, and below the cards. On About it is 48px, which would make this page too tall.
- Case study text is in a centered column 600px wide, which is about 70 characters a line.

## Choices to know about

- MovieMax has a navy box with its name until there is a screenshot. A comment in the code says how to swap it.
- The Northbridge picture's description for screen readers says the data is fictional. Nothing visible on the card says so.
- The case study pages have no pictures, and no menu link is underlined on them.
===CLAUDE===
**1. Page count**

Old:
- Pages: four, with the same menu on every page and no footer on any page. The menu has four links: About, Projects, Contact and Resume. My name on the left links to Home. Build one at a time, starting with Home. The header is white with navy text. My name and the last link line up with the edges of the content, which is up to 1300px wide on every page. At 1200px wide and below, a hamburger menu replaces the links.

New:
- Pages: four, plus a short case study page for each project, with the same menu on every page and no footer on any page. The menu has four links: About, Projects, Contact and Resume. My name on the left links to Home. Build one at a time, starting with Home. The header is white with navy text. My name and the last link line up with the edges of the content area, which is up to 1300px wide on every page. Text and stacked cards can be narrower and centered. At 1200px wide and below, a hamburger menu replaces the links.

**2. Projects bullet** (keep the two-space indent)

Old:
  - Projects: three boxes, side by side on a laptop and stacked on a phone: Northbridge, AI agent team and MovieMax. Each has one line on what it is, then Problem, What I built, Result and a small line of tools. Few words and no pictures for now. The agent team box links to this website's public GitHub repository.

New:
  - Projects: three cards, side by side on a laptop and stacked on a phone: Northbridge, AI agent team and MovieMax. Each has a picture, the name, one short line and a "Case study" button, all centered. The agent team card also has a "GitHub" button that links to this website's public repository. MovieMax has a plain navy box until I have a screenshot.
  - Case studies: one short page per project, opened from its card. Each has a "Back to projects" link, my role, Problem, What I built, Result and a small line of tools. No pictures.
===END===

**Sentences made wrong by moving the picture**
- `design/home_page.md` line 71: says Projects uses `website/northbridge-student-portal.png` with a caption, and "The picture stays in the `website` folder." Both parts are now wrong. Suggested replacement: "**Projects page:** Northbridge, with `website/northbridge-portal-card.png`. The older picture, `northbridge-student-portal.png`, is in `design/`."
- `specs/home_page.md` line 22 ("stays in `website/` for that page") and line 175 ("stay in `website/`, unchanged").
- `specs/about_page.md` line 189: a check command uses the old path. Line 217 says the picture stays unchanged. The file is unchanged, only moved.
- `specs/layout_fixes.md` line 200, `specs/menu_banner.md` line 139 and `specs/restyle.md` line 350 say only "unchanged", so they are still true of the file. Old reports are history, so I'd leave them.

**Questions for Phillip**
1. The reference picture is still needed. It could change the corners, spacing, borders or button style.
2. The Northbridge screenshot visibly shows "Welcome back, Emily!", a major, credits and a GPA of 3.38. His card layout has no caption, so "Student portal, shown with fictional data." is only in the picture's description for screen readers. Is that fine, or does he want those approved words visible, for example on the Northbridge case study page? The plan follows his card description, with no visible caption.

**For you to know**
- **Not rendered:** I calculated the layout and estimated the Poppins text widths, so the tester has to confirm both.
- **Fit at 1366 x 768:** with About's spacing, Projects would be about 787px tall. With the 32px spacing it is about 739px, or 763px if a card's line wraps to two lines.
- **Tightest spots:** the two buttons at 320 with visible scrollbars, which have 207px for text and padding and need about 180px, and "reviewer" in the diagram, about 86 of 104 units.
- **CLAUDE.md line 1:** I added one sentence, "Text and stacked cards can be narrower and centered." The design reviewer read the old line as requiring cards to reach the content edges at 1200px and below, which the capped column doesn't do. Drop it if you want only the page count changed.
- **Before publishing:** the Contact menu link still leads nowhere, now from three more pages.

## Builder

Tasks 1 to 3 are built, not verified. I had no browser or shell, so I haven't seen any page rendered or run a git diff.

**1. Files (only the five the spec allows)**
- Changed: `website/projects.html`
- Changed: `website/style.css`
- Created: `website/northbridge.html`
- Created: `website/ai-agent-team.html`
- Created: `website/moviemax.html`

**2. Tasks**
- Task 1, Projects page: built, not verified. `main` is the spec's block. The head and header were meant to stay the same, but I rewrote the whole file, so confirm that with a diff.
- Task 2, case study pages: built, not verified. The words come from the spec's tables, and the head and header are based on `about.html`. Northbridge also has the picture and caption.
- Task 3, styles: built, not verified. I made only the four listed edits.
- Task 4: not done. It belongs to the tester.

Text searches of `website/` showed:
- `project-link` and `project-tools` are gone.
- Nothing refers to the moved `northbridge-student-portal.png`.
- `style.css` has two `@media` blocks (601px and 1201px) and only the four allowed colors.
- None of the case study pages has `aria-current`.

**3. How it works**
- The Projects page is a grid with one column, which becomes three from 1201px.
- Each card is a column of picture, name, line and buttons. An automatic margin pushes the buttons to the bottom, so they line up across a row.
- One CSS class gives the screenshot, the SVG diagram and the navy MovieMax box the same 3:2 shape and rounded corners.
- The three case study pages share one centered column, up to 600px wide.

**4. What the tester should check**
Everything in Task 4, and these first:
- **320px, with and without visible scrollbars:** the two agent team buttons stay side by side on one line. With scrollbars there are only about 207px for both buttons and the gap, so this is the tightest spot.
- **Diagram:** labels are in Poppins and fit their shapes with at least 4 units free on each side.
- **Fit:** Projects shows without scrolling at 1366 x 768 and 1201 x 800. AI agent team and MovieMax do at 1366 x 768.
- **Unchanged pages:** Home and About are pixel-identical to commit `8900e0d`.
- **Diffs:** run the spec's git commands to confirm that only the intended files and lines changed.

**5. Unsure about**
- No questions about the spec.
- The Northbridge picture shows a first name ("Emily"), a major, credits and what looks like a GPA. The caption says the data is fictional. I can't confirm that from the files, so I relied on the approved spec.

## Tester

PASS

Every criterion I could test passes, with no failures. I tested in installed Chrome (headless) at all eight sizes with scrollbars hidden, then at 320 and 1201 with real 15px scrollbars. The baseline was a copy of commit `8900e0d`, with every file's hash checked.

## 1. Criteria

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| **Task 1:** `main` of projects.html | Script compared it line by line with the spec block | Same, apart from indentation | Same | Pass |
| Rest of projects.html | Compared with baseline | Same | Same | Pass |
| **Task 2:** titles, words, order, structure | Script built each page's `main` from the spec tables and compared | Exact match, nothing added | Exact on all 3 pages | Pass |
| Case study head and header | Compared with about.html | Same, apart from title and `aria-current` | Same | Pass |
| **Task 3:** style.css | Applied the four edits to the baseline and compared | Identical | Identical, character for character | Pass |
| Old classes, media blocks, class rules, colors | grep and script | No old classes, 601 and 1201 only, every class has a rule, 4 colors | As expected | Pass |
| **Cards:** sizes, gaps, borders, corners, padding, centering | Measured at every size | Spec table, within 1px | All match, including 273px and 352.7px cards with scrollbars | Pass |
| Cards in a row | Measured at 1201, 1366, 1920 | Equal height, tops line up, edges match name and "Resume" | Match | Pass |
| **Buttons** | Measured at every size | 48px tall, one line, 16px gap, 128px wide, inside padding | Match. At 320 the agent card's two buttons are 111px each, side by side | Pass |
| **Diagram** | `getBBox` and screenshots | 7 shapes in the right rows, Poppins, at least 4 units free | Smallest side space is 10.4 units. Labels are 12.6px at 320 and 19.1px at 1366 | Pass |
| **Case study layout** | Measured at every size | 600px centered column, no line of 80+ characters, "AWS EC2" unbroken | Match. Longest line is 75 characters | Pass |
| Northbridge picture and caption | Measured | Column width, 3:2, 16px corners, 24px and 8px gaps | Match | Pass |
| "Back to projects" | Measured, then opened with Enter | Underlined, 44px+, opens projects.html | Match | Pass |
| **Text:** font, size, weight, color | Computed styles | Spec table | Match | Pass |
| **Fit** | Page height against window | Three pages fit at 1366 x 768 and 1920 x 1080. Projects fits at 1201 x 800 | All fit. Only Northbridge scrolls (1140 and 1193px tall) | Pass |
| No sideways scroll or cut-off text | Measured at every size, viewed screenshots | None | None | Pass |
| **Header** | Compared with About at each size | Same position, only Projects underlined, only on Projects | Match | Pass |
| Menu at 1200 and below | Clicked, pressed Enter and Escape | Opens, closes, sits in front, moves nothing | Works. Escape returns focus to the button | Pass |
| Tab order and outline | Pressed Tab through every page | Spec order, full 3px navy outline, menu closes on reaching `main` | Match | Pass |
| Link names, hidden MovieMax box | Accessibility snapshot | Three "Case study: ..." names, box hidden | Match | Pass |
| Requests and console | Logged both | Local only, no error except favicon | Match | Pass |
| **Files** | git, SHA-256 | Expected list, portal picture moved to `design/` | Match, hash is correct | Pass |
| Home and About pixel-identical | Compared full-page captures at every size, with scrollbars at 320 and 1201 | Identical | Identical (see note) | Pass |
| Case study buttons | Clicked each | Right page | Right page | Pass |

**Note on About:** in the first run, About at 320 and 375 differed from the baseline. I repeated each size four times per version with a short wait, and all eight captures were identical. I think the first difference was capture timing, because About's files and the styles it uses are unchanged.

**Must Not Break:** all pass.
- `index.html`, `about.html`, `menu.js`, the fonts and the resume PDF are unchanged.
- All six pages have the same four menu links in the same order.
- "View projects" and every "Projects" link open projects.html.

## 2. Failures

None.

## 3. Gaps in the spec (not failures, Phillip decides)

1. **Shorter laptop windows.** A browser's own bars can leave a 1366 x 768 laptop about 650px of page height. At 1366 x 650, Projects is 716px tall and the bottom 9px of the buttons is cut off until you scroll. MovieMax is 667px tall and scrolls slightly, but its last line still shows.
2. **"Fictional data" isn't visible on the Projects page.** The card picture shows a student name ("Emily") and a GPA. The note is only in the picture's alt text there. Visible text appears only on the case study page.
3. **If the Northbridge picture fails to load**, its alt text on the card is navy on a navy box, so sighted visitors can't read it.

I also tried widths from 280 to 2560px and blocked `menu.js`. There was no sideways scroll, and the full links showed without the script.

## 4. Not tested (needs a human)

- Whether the pages look right to Phillip and match the reference closely enough.
- A real phone, and browsers other than Chrome.
- Whether the GitHub page opens. I only checked its address, which matches the spec: `https://github.com/phillipAltidor/phillipAltidor.github.io`.

## 5. Screenshots

I checked every file's width. The old files were already gone from the folder.

- reports/screenshots/projects-page/projects-laptop.png
- reports/screenshots/projects-page/projects-large.png
- reports/screenshots/projects-page/projects-phone.png
- reports/screenshots/projects-page/projects-phone-full.png
- reports/screenshots/projects-page/projects-phone-menu.png
- reports/screenshots/projects-page/projects-phone-menu-full.png
- reports/screenshots/projects-page/projects-320.png
- reports/screenshots/projects-page/projects-320-full.png
- reports/screenshots/projects-page/projects-1200.png
- reports/screenshots/projects-page/projects-1200-full.png
- reports/screenshots/projects-page/projects-1201.png
- reports/screenshots/projects-page/northbridge-laptop.png
- reports/screenshots/projects-page/northbridge-laptop-full.png
- reports/screenshots/projects-page/northbridge-large.png
- reports/screenshots/projects-page/northbridge-large-full.png
- reports/screenshots/projects-page/northbridge-phone.png
- reports/screenshots/projects-page/northbridge-phone-full.png
- reports/screenshots/projects-page/ai-agent-team-laptop.png
- reports/screenshots/projects-page/ai-agent-team-large.png
- reports/screenshots/projects-page/ai-agent-team-phone.png
- reports/screenshots/projects-page/moviemax-laptop.png
- reports/screenshots/projects-page/moviemax-large.png
- reports/screenshots/projects-page/moviemax-phone.png

My test browsers and local servers are stopped. The screenshots are the only project files I added or changed.

## Code reviewer

PASS

I found no High or Medium problems. The `main` of `projects.html`, the three case study pages and the new CSS rules match the spec's blocks and tables. The headers match `about.html`, apart from `aria-current`, which is correct on each page.

All paths are under the project folder.

**Problems (all Low, none blocks the work)**

1. **`about-*` class names now style other pages.** Low. `website/style.css` lines 322-369 and `website/projects.html` lines 28-35.
   - Why it matters: `.about-page`, `.about-title`, `.about-intro` and `.about-box` are shared styles, so someone editing "About" could change Projects and the case studies by accident. The comment at lines 322-325 warns about this, and the spec required these names.
   - Fix: in a later change, give the shared classes neutral names such as `.page`, `.page-title` and `.box`.

2. **The heading style is written twice.** Low. `website/style.css` lines 379-384 (`.about-box h2`) and 471-476 (`.case-study h2`).
   - Why it matters: the size, weight and line height are identical, so a change to one can miss the other.
   - Fix: put those three properties in one rule with both selectors, and keep only the margins separate. The spec gave the CSS word for word, so this would need a spec change.

3. **The MovieMax swap comment leaves out a cleanup step.** Low. `website/projects.html` lines 79-81.
   - Why it matters: after the div is replaced with a screenshot, the `.project-picture-name` rule (`website/style.css` lines 430-438) is no longer used, and nothing says to remove it. The sample `width="1266" height="844"` could also be copied unchanged, although the next line says to use the real size.
   - Fix: add "then delete `.project-picture-name` from style.css" to the comment. This also needs a spec change, because the comment is part of the required block.

**What is done well**
- One `.project-picture` rule gives the image, the SVG and the placeholder div the same size and shape. Its comment explains why the extra `.project-box` selector is needed.
- The cards reuse `.about-box` and `.buttons` instead of adding parallel styles.
- The case studies share one small set of rules and need no new breakpoints.
- The `project-link` and `project-tools` styles are gone from `website/`.
- CSS comments explain the reason for a rule, in the same style as the rest of the file.
- The diagram and picture have text alternatives, the placeholder is hidden from screen readers, and each "Case study" link has a distinct accessible name.

**What I couldn't judge**
- I had no shell, so I couldn't diff against `8900e0d`. That leaves unconfirmed that the four listed edits are the only `style.css` changes, that nothing outside `main` changed in `projects.html`, and that Home, About, `menu.js`, the fonts and the PDF are untouched.
- I also couldn't check the SHA-256 of `design/northbridge-student-portal.png`.
- I didn't render the pages or review the screenshots, so layout, sizes, the diagram label fit and keyboard behavior are the tester's to confirm.

## Security reviewer

PASS

No High or Medium problems. There are two Low ones, and neither is in the files that would be published now.

## 1. Problems

| Problem | File and line | Level | Why it matters | How to fix it |
|---|---|---|---|---|
| Old review reports contain file paths that show the computer's username. | `reports/`: 246 lines match a search for local paths or "localhost" across all seven top-level report files: `about-page-layout.md` (75, first at line 11), `restyle.md` (59), `layout-fixes.md` (34), `projects-page.md` (26), `home-headline.md` (25), `menu-banner.md` (16), `about-page.md` (11) | Low | It would be exposed only if the whole project were made public. The rule is to publish only `website/`. | Keep publishing only `website/`. Use relative paths in future reports. |
| The older portal screenshot shows a student's first and last name with GPA, credits and holds. It has left `website/`, but earlier commits probably still have it there. | Now at `design/northbridge-student-portal.png` (name at top right). Older reports and specs place it at `website/northbridge-student-portal.png`. | Low | If publishing carries over the `website` folder's git history, the picture could still be found in the public repository. The project says the data is fictional, so little harm is likely. | Publish a fresh copy of the current `website/` files, without the old history. |

## 2. Checked and found clean

- **`projects.html`, `northbridge.html`, `ai-agent-team.html`, `moviemax.html`** (read in full):
  - No passwords, keys, tokens, phone number, home address, teammate names or contact details, server address or computer paths.
  - The one HTML comment (`projects.html`, lines 79-81) is harmless.
  - Northbridge says "Deployed to AWS with HTTPS" but gives no address or link.
  - No page says the GitHub repository contains the agents.
- **Forms, links and scripts:**
  - There are no forms, iframes, inline scripts, trackers or user input fields.
  - The only script is the site's own `menu.js`. It sends and stores nothing.
  - The only outside link in the changed pages is the project's GitHub repository (`projects.html`, line 74). It is a normal link and loads no outside code.
- **`style.css`** (read in full): no outside addresses or imports. All four fonts load from `website/fonts`.
- **`website/northbridge-portal-card.png`:**
  - No browser address bar, server address, surname, student ID or contact details. It shows a first name, major, minor, credits and GPA.
  - The Northbridge page says the data is fictional in a visible caption. The Projects card says so only in its alt text, as the spec asks.
  - A search found no standard text or camera metadata, and no computer path, in this file or the older picture.
- **Resume PDF** (visible text; linked from every page): no phone number or street address, only a general area. It says the Northbridge data is fictional.
- **Claims:** the Northbridge and MovieMax facts match the resume.
- **`CLAUDE.md`, the Projects spec and design file, and `menu.js`** (read in full): no secrets. The email and LinkedIn in `CLAUDE.md` are listed for public use.
- **`.env` files:** none found in the project. `.gitignore` covers `.env`, `.env.*` and `*.env`. No `.pem`, `.key`, `.p12` or `.pfx` files either.
- **Pattern search of `website`, `design`, `specs` and `reports`:** no real secrets or phone numbers. The address-like numbers are parts of the GitHub icon's drawing, plus one local-only test address in a report.
- **Git settings:** the commit email is a GitHub no-reply address, and the config holds no login details.

## 3. Couldn't check

- **Whether the student in the screenshot is fictional:** I relied on the resume, design files and caption. Phillip can confirm.
- **Git history and the exact diff:** I have no command tool. I read the current files, but couldn't search old commits for secrets or confirm that the older screenshot is in them.
- **Rights to the campus photo and icons inside the portal screenshot:** the files don't say where they came from. `CLAUDE.md` allows only images Phillip has the rights to use, so he should confirm.
- **"Published this website"** (`ai-agent-team.html`, line 37): the git config has no remote, so I saw no sign that the site has been published. The line becomes accurate once the agents publish it.
- **Hidden PDF properties and compressed image metadata:** I viewed the PDF's page and searched the images for standard markers, but couldn't run a metadata tool.
- **Every screenshot in `reports/screenshots/`:** I opened only `projects-page/northbridge-laptop-full.png`, which is clean. These files aren't in the published folder.
- **Third-party tool files in `.claude/`:** I saw only part of the search results for them and didn't review them. They aren't in this change or the published folder.

## Design reviewer

CHANGES

The pages show almost no signs of AI-made design (no gradients, glows, emoji or hype). The Projects page is clear within 10 seconds. The problems are below. All paths are under the project folder.

**Problems, most important first**

1. **Medium. Case study pages start at a different height on each page, with a large gap on the shorter ones.**
   - Where: `website/style.css:181-186` (`main` centers its content) and `website/style.css:453-458` (`.case-study`).
   - "Back to projects" sits at these heights:

     | Screenshot size | Northbridge | AI agent team | MovieMax |
     |---|---|---|---|
     | 1920 | 253px | 434px | 422px |
     | 1366 | 200px | 252px | 240px |
     | 375 | 191px | 251px | 229px |

   - At 1920 the two short pages float in mid-screen under a big blank area. The link and title also jump when you move between projects.
   - Fix: top-align this column only, for example `margin: 0 auto auto` on `.case-study`. The spec's reuse of the centered About pattern causes this.

2. **Medium. The Northbridge screenshot is unreadable and looks cut off.**
   - Where: `website/northbridge-portal-card.png`, used at `website/projects.html:36` and `website/northbridge.html:32`.
   - The whole portal is shrunk into 362px on the card and 600px on the case study, so most of the text is a blur. The right edge slices through "Cumulative" and the "Semester Schedule" tile.
   - It is also tall enough that Problem, What I built and Result are all below the fold at 1366x768.
   - Fix: use a tighter real screenshot with fictional data, taken in a narrower window or cropped to one complete area, so nothing is sliced and the text is larger. A shorter picture on the case study would also bring Problem into view. The spec fixes this picture.

3. **Medium. The "GitHub" button promises the wrong thing.**
   - Where: `website/projects.html:74`.
   - On the "AI agent team" card, a hiring manager will expect the agents' code. The repository holds only the website's files, so they would find HTML and CSS and may doubt the claim.
   - Fix: label it "Website code". CLAUDE.md and the spec cause this by putting the link on this card.

4. **Medium. The MovieMax card looks like a placeholder.**
   - Where: `website/projects.html:82`.
   - The navy box only repeats the name printed right below it. Next to a screenshot, a diagram and the reference's full pictures, it reads as unfinished.
   - Fix: add your own MovieMax screenshot using the swap comment already in the code. The spec causes this as a temporary choice, so you may decide to accept it for now.

5. **Low. "What I built" on the agent page starts with a dangling "Each".**
   - Where: `website/ai-agent-team.html:35`.
   - A skimmer who jumps to that heading has to look back up to learn what "Each" means.
   - Fix: "Seven agents, each with one job and only the tools it needs. I approve the plan and the final result." The spec wording causes this.

**What works and should stay**
- The three cards line up exactly at 1201 and 1366: same height, with pictures, names, lines and buttons level. Their outer edges match the name and "Resume".
- The Projects page fits one screen at 1201, 1366 and 1920, with balanced space.
- The agent diagram is the strongest visual. It shows the real order, is readable down to 320, and belongs to this project.
- Each card has one short line and clear buttons. Stacked cards at 320, 375 and 1200 are tidy, and the two buttons stay side by side.
- The case studies have a narrow, readable column and a clear Problem, What I built, Result order, with specific facts and no hype.
- The open phone menu sits over the page without moving anything.
- Navy on white, Poppins and the generous space match the chosen look.

**What I couldn't judge**
- **Missing sizes:** there are no screenshots at 768 or 1000 for any page, and none at 320, 1200 or 1201 for the three case studies. The spec's screenshot list doesn't ask for them, but its test sizes include them.
- **Behaviour:** hover, keyboard focus, opening and closing the menu, link targets, and whether the GitHub repository is live.
- **Devices:** a real phone and browsers other than Chrome.

**Outside the design, worth knowing**
- CLAUDE.md as loaded for me still describes three text boxes with "no pictures for now". That conflicts with the approved spec, which says CLAUDE.md would be updated.
- The Contact menu link leads nowhere. The spec expects this for now, but a visitor would hit it if the site were published like this.

# Redesign: second check, after fix round 1

## Builder

Fix round 1: the edit is made. It is built, not verified. I only read the code and did not open the pages in a browser.

1. Files changed
- website/style.css: only the `.case-study` rule and its comment. The margin went from `0 auto` to `0 auto auto`, and the comment now explains why.

2. Tasks
- Design problem 1, case study pages starting at different heights: built, not verified. The new rule and comment match your text and the version now in specs/projects_page.md (Task 3).
- Other reviewer notes: not done, as you asked.

3. How it works
- `main` fills the space below the header and centers its content vertically, so shorter case study pages started lower.
- The auto bottom margin takes up all the spare space, so the content stays at the top.
- The existing `.about-page` top padding then sets the gap: 32px on phones and 48px from 601px up.
- Only the three case study pages use the `.case-study` class, so Home, About and Projects should not change.

4. What the tester should check
- "Back to projects" starts at the same height on northbridge.html, ai-agent-team.html and moviemax.html at each test size: 32px below the header at 600px and below, and 48px from 601px.
- The column is still 600px wide and centered from 768px up, and fills the page inside the side padding below that.
- AI agent team and MovieMax still fit without scrolling at 1366 x 768 and 1920 x 1080.
- Home and About are still pixel-identical to the baseline, and Projects looks the same as before this fix.
- The case study screenshots in reports/screenshots/projects-page/ need retaking, since they show the old position.

5. Unsure about
- Nothing that affects this fix. On tall windows, AI agent team and MovieMax will now have more empty space at the bottom. The spec expects this ("Extra space goes at the bottom").

## Tester

PASS

Every criterion that can be tested in Chrome passed. I found no failures. I retested everything from scratch in installed Chrome with an empty temporary profile. The baseline was commit 8900e0d, exported to a temporary folder.

## 1. Results

"All sizes" means the spec's 8 test sizes with scrollbars hidden. Layout, text and fit were also measured with real 15px scrollbars at 320 and 1201.

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| **Task 1:** `main` | Line-by-line comparison with the spec block, ignoring indentation | Identical | Identical | Pass |
| Task 1: outside `main` | Compared with the baseline | Unchanged | Unchanged | Pass |
| **Task 2:** titles and words | Built each page's `main` from the spec tables and compared | Exact, nothing added | Exact on all 3 pages | Pass |
| Task 2: counts | Counted tags in `main` | 1 h1, 3 h2, 1 link; picture on Northbridge only | Matches | Pass |
| Task 2: head and header | Compared with `about.html` | Same, except title and `aria-current` | Matches | Pass |
| **Task 3:** `style.css` | Applied the 4 edits to the baseline and compared | Identical | Identical | Pass |
| Old classes, media blocks, class rules, colors | Search of `website/` | No old classes; 601 and 1201 only; every class has a rule; 4 colors | Matches | Pass |
| **Cards:** sizes | Measured at all sizes and with scrollbars | Spec table | All match within 1px; with scrollbars, 273px (223 x 148.7) and 352.7px (302.7 x 201.8) | Pass |
| Cards: gap, border, corners, padding, centering | Measured | 32px gap, 1px #C4C9D2, 32px corners, 24px padding, centered | Matches | Pass |
| Cards in a row | Measured at 1201, 1366, 1920 | Equal height, parts lined up, edges match the header | Matches (at 1366, 33 to 1333 for both cards and header) | Pass |
| Picture corners | Measured, and viewed in screenshots | 16px, visibly clipped | Matches | Pass |
| **Buttons** | Measured at all sizes and with scrollbars | 48px tall, one line, side by side, 16px gap, 128px wide except the agent pair at 320 | Matches. Agent pair: 111px each at 320, 105.5 and 101.5px with scrollbars | Pass |
| **Diagram** | `getBBox` and a look at it | 7 shapes, Poppins, at least 4 units free at the sides | Smallest side space is 10.4 units; all labels inside | Pass |
| Diagram label size | Measured | About 12.5px at 320, about 19px at 1366 | 12.6px and 19.1px | Pass |
| **Case studies:** column | Measured at all sizes | 600px centered from 768 up, left-aligned | Matches | Pass |
| "Back to projects" | Measured and clicked | Same height on all 3 pages, 32px or 48px below the header, 44px tall, underlined, opens Projects | Matches | Pass |
| Line length and "AWS EC2" | Read the rendered lines | Under 80 characters; never split | Longest is 75; not split at any size | Pass |
| Northbridge picture and caption | Measured | Column width, 3:2, 16px corners, 24px above, 8px to caption | Matches (600 x 400 on laptop) | Pass |
| **Text** | Computed styles | Spec table | Fonts, sizes, weights and colors match | Pass |
| **Fit** | Page height against window height | No scrolling where the spec says so | Projects fits at 1201, 1366 and 1920. AI agent team and MovieMax fit at 1366 and 1920. Northbridge scrolls, as allowed | Pass |
| No sideways scroll, cut-off or overlap | Measured at all sizes, viewed screenshots | None | None | Pass |
| **Header** | Compared with About at all sizes | Same size and position; only Projects underlined, on Projects | Matches | Pass |
| Menu at 1200 and below | Click, Enter, Escape at 5 widths, 4 pages | Opens, closes, sits in front, moves nothing | Matches; Escape returns focus to the button | Pass |
| Tab order and outline | Pressed Tab through all pages and sizes, menu closed and open | Spec order; full 3px navy outline; reaching `main` closes the menu | Matches | Pass |
| Accessible names | Accessibility tree | Three "Case study: ..." names; navy box hidden | Matches | Pass |
| Requests and console | Logged during the run | Own site only; only the favicon error | Matches | Pass |
| **Files** | `git status`, `git diff`, SHA-256 | Only the listed changes; screenshot moved to `design/` with the given hash | Matches | Pass |
| **Home and About** pixel-identical | Full-page comparison with the baseline at all sizes | Identical | Identical; see note below | Pass |
| "Case study" buttons | Clicked all 3 | Right pages | Right pages | Pass |
| **Must Not Break** | `git diff`, clicks | `index.html`, `about.html`, `menu.js`, fonts and PDF unchanged; "View projects" and every Projects link work | All unchanged and working | Pass |

**Note on About at 320:** some comparisons differed, by 52 pixels with a color change of at most 19 out of 255. I repeated it 8 times on each side. Current and baseline both switch between the same two renderings, so the baseline also differs from itself. This is browser drawing noise, not a change in the page.

## 2. Failures

None.

## 3. Gaps in the spec (not failures)

- **Very large text:** when I doubled the text size on a 375px phone with a temporary style, Northbridge scrolled sideways by 69px and MovieMax by 49px. This is a rough simulation, not a real phone's text setting. The spec has no rule for enlarged text.

Unusual cases that worked:
- Windows of 280, 600, 601, 844 x 390 (phone sideways), 1280 x 720, 1440 and 2560 had no sideways scroll, and all buttons stayed inside the cards.
- With JavaScript off, the menu links show on Projects and Northbridge, the two pages I tried.
- Opening a case study with the Enter key works.
- Hovering over the GitHub button turns it navy with white text.

## 4. Not tested (needs a human)

- Whether the pages look right to Phillip and match the reference closely enough.
- A real phone, and browsers other than Chrome.
- The GitHub link was not opened, as the spec asks. Its address is correct: https://github.com/phillipAltidor/phillipAltidor.github.io
- The Contact link still leads nowhere, as the spec expects.

## 5. Screenshots

All 23 files were replaced under the same names, and every width is correct. I overwrote the old files instead of deleting them first, and none are left over. I viewed 7 of the 23: `projects-laptop`, `projects-phone-full`, `projects-320-full`, `projects-phone-menu`, `northbridge-laptop-full`, `northbridge-phone-full`, `ai-agent-team-laptop` and `moviemax-phone` (8 counting both Northbridge pictures). The rest I checked by size and measurement only.

- reports/screenshots/projects-page/projects-laptop.png
- reports/screenshots/projects-page/projects-large.png
- reports/screenshots/projects-page/projects-phone.png
- reports/screenshots/projects-page/projects-phone-full.png
- reports/screenshots/projects-page/projects-phone-menu.png
- reports/screenshots/projects-page/projects-phone-menu-full.png
- reports/screenshots/projects-page/projects-320.png
- reports/screenshots/projects-page/projects-320-full.png
- reports/screenshots/projects-page/projects-1200.png
- reports/screenshots/projects-page/projects-1200-full.png
- reports/screenshots/projects-page/projects-1201.png
- reports/screenshots/projects-page/northbridge-laptop.png
- reports/screenshots/projects-page/northbridge-laptop-full.png
- reports/screenshots/projects-page/northbridge-large.png
- reports/screenshots/projects-page/northbridge-large-full.png
- reports/screenshots/projects-page/northbridge-phone.png
- reports/screenshots/projects-page/northbridge-phone-full.png
- reports/screenshots/projects-page/ai-agent-team-laptop.png
- reports/screenshots/projects-page/ai-agent-team-large.png
- reports/screenshots/projects-page/ai-agent-team-phone.png
- reports/screenshots/projects-page/moviemax-laptop.png
- reports/screenshots/projects-page/moviemax-large.png
- reports/screenshots/projects-page/moviemax-phone.png

I changed no project files except these screenshots. The test browsers are closed and both local servers I started are stopped.

## Code reviewer

PASS

No High or Medium problems. The words, structure and CSS values in the five files match the spec as far as I can tell by reading them.

**Problems**

1. **Low: the MovieMax case study doesn't state your role.** `website/moviemax.html` line 31 reads "An AI movie search, made for a course project." `CLAUDE.md` says each case study has "my role", and the other two pages give it ("I led development...", "Personal project..."). A recruiter can't tell whether you built it alone or in a team. The line matches the spec, so this is a gap in the spec and not a builder error. To fix it, decide on a true role line and update the spec and page together.

2. **Low: the `about-*` class names now serve other pages.** `.about-page` is on the three case study pages. `.about-page`, `.about-title`, `.about-intro` and `.about-box` are on Projects (`website/style.css` lines 322-328). A change made for About can affect four other pages. The spec asks for these names and the CSS comment warns about it, so nothing is needed now. If the sharing grows, rename them to neutral names such as `.page` and `.box` in a separate change.

**Done well**
- The case study pages follow the `about.html` head and header pattern, with a short and consistent `main`.
- The CSS comments explain why, for example the extra `.project-box` selector that beats `.about-box svg`, and the auto margins on the buttons and case study column.
- The old `project-link` and `project-tools` styles are gone. I saw no unused new rules, and every new class in the pages has a rule.
- No new colors, breakpoints or scripts, and nothing extra beyond the spec.
- The HTML comment explains how to swap in a MovieMax screenshot.
- The MovieMax claim about AI-written SQL reading one approved table is backed by `design/resume.md` line 23.

**Couldn't judge**
- I had no shell, so I didn't diff against baseline `8900e0d`. That leaves unchecked whether only the four listed edits changed `style.css`, and whether everything outside `main` in `projects.html` is unchanged.
- I didn't render the pages, so layout, sizes, fit, wrapping, the diagram labels and keyboard behavior are for the tester.
- I didn't review `reports/`, which also shows changes in git status.

## Security reviewer

PASS

No High or Medium problems. There are three Low notes, and none blocks the work.

## 1. Problems

| Problem | File and line | Level | Why it matters | How to fix |
|---|---|---|---|---|
| The Northbridge card shows a student's first name, major, credits and GPA with no visible "fictional" label. Only the alt text says so. The case study page does have a visible caption. | website/projects.html, line 36 (picture: website/northbridge-portal-card.png) | Low | A recruiter could take it for a real student's record. The approved spec asks for it this way, so it is Phillip's choice. | Optional: add the short visible caption to the card too, after updating the spec. |
| The new picture has embedded Content Credentials (C2PA) metadata. It says Claude provided the file and may have created or modified it, and it includes file IDs and signing details. | website/northbridge-portal-card.png, metadata near the start of the file | Low | Anyone who downloads the picture can read it. In the readable text I found no name, email, location or computer path. The site already says AI agents built it, so this is for awareness. | No fix needed. Phillip should just know it is there. |
| Full computer paths, which show the Mac account name, are in the project's reports. | reports/projects-page.md, first at lines 10, 11, 41 and 130-143, with more through line 1064. A combined search for paths and server addresses also matched other files in reports/, which I didn't open. | Low | They would show a personal computer path if the whole project were ever published. CLAUDE.md publishes only `website/`, which has none. | Keep publishing only `website/`, as one new commit without the project's history. The publisher's instructions already require this. |

## 2. Checked and found clean

I read the spec, all four pages, style.css, menu.js, index.html, about.html, .gitignore and the resume PDF. I also looked at both Northbridge pictures.

- **Passwords, keys and tokens:** a pattern search of the project matched only files in `.claude/skills/impeccable/`, which I didn't open. There were no matches in `website/`, `design/`, `specs/` or `reports/`.
- **Phone numbers and home address:** no phone number in the common US formats in any searchable text. None is visible in the resume PDF, which gives only a general region, the approved email and profile links. No home address on the pages.
- **Teammates:** no names or contact details. The page says only "three-person capstone".
- **Server address:** none on the pages or visible in either picture. The matches in index.html line 47 are icon drawing numbers.
- **Student data:** the new picture is cropped so the surname and logout area no longer show. The resume says the 1,500 student records are fictional.
- **Moved picture:** the older one, which shows a full name, is in `design/` and gone from `website/`. No page uses it.
- **Forms, scripts and outside code:** no forms, input fields, iframes or inline event handlers. The only script is the local menu.js, which sends and stores nothing. Fonts, styles and pictures are all local.
- **User input:** the pages take none.
- **Outside links:** the only one on the new and changed pages is the GitHub repository, over HTTPS, and it matches the repository named in CLAUDE.md.
- **HTML comment (projects.html, lines 79-81):** only a note on swapping the picture. Nothing private.
- **Claims:** the Northbridge and MovieMax statements match the resume. No page says the repository contains the agents.
- **.env files:** I found none, and .gitignore covers `.env`, `.env.*` and `*.env`.

## 3. Couldn't check

- **Whether the student is truly fictional:** I relied on the resume and the caption. Phillip should confirm that "Emily" comes from the generated data.
- **Picture rights:** the screenshot includes a campus photo and icons. I can't tell where they came from. Phillip should confirm he may use them.
- **Git history and exact changes:** I had no command tool, so I couldn't run `git diff`, search old commits or check the moved picture's SHA-256. The older picture was in `website/` in earlier commits, so the history shouldn't be published.
- **Live behavior:** I read the code but didn't load the pages or watch network requests. I didn't open the GitHub link or check that the repository exists.
- **PDF metadata and compressed picture data:** I checked the PDF's visible content only, and the new picture's readable text only. I didn't check the metadata of the older picture in `design/`.
- **Two things for publishing time, not security problems:** `contact.html` doesn't exist yet, which the spec expects, but the publisher's link check will stop on it. Also, ai-agent-team.html line 37 says the team "published this website", which is only true once it is live. The local git config lists no remote.

## Design reviewer

CHANGES

There are three Medium problems, and some screen sizes have no screenshots, so I can't give a PASS. I opened all 27 screenshots and the reference picture. This was an audit only, and I changed nothing. All paths are under the project folder.

**Problems**

1. **Medium (the spec causes it): the Northbridge picture pushes the story off the first screen.**
   - At 1366x768, the first screen is the title, role and screenshot, with the caption cut at the bottom edge. Problem, What I built and Result are all hidden.
   - At 1920x1080, Result is cut off after its heading.
   - A recruiter with 30 seconds may never see the problem Phillip solved, which is the site's goal.
   - Where: `website/northbridge.html:32-33`, `website/style.css:492-498`.
   - Fix: move the picture and caption below the tools line. This needs a spec change.

2. **Medium (the spec causes it): "Each has one job" doesn't say each what.**
   - It is the first sentence under "What I built".
   - The sentence before it on the page is about "One AI doing everything", and the "seven AI agents" line is further up. Someone skimming headings can't tell what "Each" means.
   - Where: `website/ai-agent-team.html:35`.
   - Fix: "Each of the seven agents has one job, and only the tools it needs."

3. **Medium (the spec causes it): the MovieMax case study never states Phillip's role.**
   - "An AI movie search, made for a course project" doesn't say whether he built it alone, led it or did one part. "The app lets people search" doesn't say either.
   - `CLAUDE.md` asks for "my role" on every case study. Northbridge states one, and the agent team says "Personal project".
   - Where: `website/moviemax.html:31`, `:35`.
   - Fix: ask Phillip what his role was and add only that. `design/resume.md` says "Course Project" and "Built an AI search app" but gives no team size.

4. **Low: the Northbridge screenshot looks cut off on the right.**
   - The "Cumulative" card is sliced through its label, and the second Quick Access card and the campus banner run off the edge.
   - It shows most on the case study, where the picture is large. The pale bottom corners also nearly fade into the white page.
   - Where: `website/northbridge-portal-card.png`, shown at `website/northbridge.html:32`.
   - Fix: use a capture of Phillip's own portal at a window width where whole cards fit, still at 3:2 and with fictional data.

5. **Low (CLAUDE.md and the spec cause it): the GitHub button may disappoint.**
   - It sits on the "AI agent team" card, so a visitor will expect the agents' code. The spec says the repository holds only the website's files.
   - Where: `website/projects.html:74`.
   - Fix: a label such as "Website code" would set the right expectation. This is Phillip's call.

**What works and should stay**
- The Projects page is clear within 10 seconds: a title, three named cards and one obvious button on each.
- At 1366, 1201 and 1920, the three cards are equal, their pictures, names, lines and buttons line up, and the outer edges match the name and "Resume". The whole page fits without scrolling.
- The agent diagram shows something true about the project and reads well, down to 320.
- At 375 and 320, cards stack cleanly and both agent team buttons stay side by side. I saw no sideways overflow or clipped text on Projects.
- The case studies have a calm, narrow left-aligned column, clear headings and short copy, and "Back to projects" is in the same place on all three.
- The navy, white and pale-border palette is consistent. I saw no gradients, glows, emoji or filler icons.
- The navy MovieMax box repeats the name below it, but it looks deliberate, and it is Phillip's stated choice until he has a screenshot.

**Missing or not judged**
- **Missing screenshots:**
  - There are none at 768 or 1000 wide for any of the four pages, although both are test sizes in the spec.
  - The three case study pages also have none at 320, 1200 or 1201.
  - The spec's screenshot list leaves these out. Projects stacks the same way at 1200, but that doesn't show the other pages or sizes.
- **Needs it running:** hover and focus outlines, Tab order, opening and closing the menu with Escape, whether the buttons and links open the right pages, and font loading.
- **Needs a person:** a real phone and browsers other than Chrome.
- **Contact link:** it leads nowhere until that page is built. The spec expects this, but it has to exist before publishing, since contacting Phillip is the visitor's final step.

# Changes after Phillip's review: retest of what changed

## Builder

All five edits are made. The spec on disk agrees with them, and so does CLAUDE.md. I had no browser, so nothing has been checked on screen.

**1. Files changed**
- website/projects.html
- website/ai-agent-team.html
- website/moviemax.html
- website/northbridge.html
- website/style.css

I created and deleted no files.

**2. Tasks**
1. "Website code" button, same link: built, not verified.
2. Agent team "What I built" text: built, not verified.
3. MovieMax role line: built, not verified.
4. Northbridge picture and caption moved, unchanged, to after the tools line: built, not verified.
5. `.project-buttons .button` rule and comment: built, not verified.

**3. How it works**
- Edits 1 to 3 change words only.
- On Northbridge, the picture and caption now come last in the column. Their existing styles still apply: 24px above the picture and 8px above the caption.
- Buttons on the Projects cards start at 128px wide. Two in one card can shrink on a small phone, but never narrower than their text plus 6px of padding on each side.

**4. What the tester should check**
- **Buttons at 320px, with and without visible 15px scrollbars:** "Case study" and "Website code" should stay side by side, on one line each, with a 16px gap and inside the card's padding. This is the tightest spot, because "Website code" is longer than "GitHub".
- **Button width elsewhere:** every Projects button should be 128px wide at the other test sizes.
- **Northbridge:** the picture should be 24px below the tools line, with the caption 8px below it. At 1366 x 768, everything from "Back to projects" to the tools line should show without scrolling.
- **MovieMax and AI agent team:** both have longer text now. They should still fit without scrolling at 1366 x 768 and 1920 x 1080, with no line of 80 characters or more.
- **Website code link:** the address should still be https://github.com/phillipAltidor/phillipAltidor.github.io.
- **Home and About:** the CSS edit only targets `.project-buttons`, so they should look the same as before.

**5. Unsure about**
- Only whether the two buttons fit at 320px with visible scrollbars, because I couldn't measure it. The spec says to report it as a failure if they don't fit.

## Tester

PASS

Every criterion the changes could affect passes. The spec has eight test sizes. I ran all four pages at each one, then at 320 and 1201 with visible 15px scrollbars (usable width 305 and 1186).

## 1. Criteria

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| Changes since 26dcef5 | `git diff --name-status`, plus a folder comparison with a copy of 26dcef5 | Only the intended files | Only the 4 pages and `style.css` differ. Nothing was added or removed | Pass |
| Changes since 8900e0d | `git diff --name-status`, `git status` | The list in the spec | Matches | Pass |
| Projects `main` and the rest of the page | Script comparing with the spec block and the baseline | Same | Same | Pass |
| Case study words, titles, order, head and header | Script comparing with the spec tables and `about.html` | Exact, no `aria-current` | Exact on all three. The Northbridge picture and caption are last | Pass |
| `style.css` | Rebuilt from 8900e0d plus the four edits, then compared | Identical | Identical | Pass |
| Media blocks, classes, colors, old class names | Script | 2 blocks, all classes have rules, 4 colors, no old names | As expected | Pass |
| Card sizes, gap, border, corners, centering, row alignment | Measured at every size | Spec table, within 1px | All match, including 273px and 352.7px cards with scrollbars | Pass |
| Buttons | Measured at every size | 48px tall, one line, 16px gap, inside the padding, 128px wide except the pair at 320 | Pair is 128 + 128 from 375 up, 111 + 111 at 320, and 96.8 + 110.3 at 320 with scrollbars. Nothing wraps or spills out | Pass |
| Agent diagram | `getBBox`, screenshots | At least 4 units free, about 12.5px and 19px labels | 10.4 units, 12.56px and 19.11px | Pass |
| Case study column | Measured | 600px centered from 768, fills the page below that | As expected | Pass |
| "Back to projects" height | Measured | Same on all three pages, 32px or 48px below the header | Same on all three at every size | Pass |
| Longest line | Counted characters | Under 80 | 76 | Pass |
| "AWS EC2" stays together | Read the rendered lines | One line | One line at every size | Pass |
| Northbridge picture | Measured | Column width, 3:2, 16px corners, 24px below the tools line, caption 8px below | As expected | Pass |
| Northbridge text at 1366 x 768 | Measured | Tools line shows without scrolling | Tools line ends at 639px | Pass |
| Text sizes, weights, colors, font | Computed styles | Spec table | Match | Pass |
| Fit | Scroll sizes | No scrolling on the listed pages, nothing sideways | As expected. MovieMax also fits at 375 x 812 | Pass |
| Header | Compared positions with About | Same, with the correct underline | Same at every size | Pass |
| Keyboard | Tab at 1366, 375 and 320, and with the menu open at 375 | Correct order, full 3px outline, menu closes on reaching `main` | As expected on all four pages | Pass |
| Menu | Click, click again and Escape at 375 | Opens and closes, sits in front, moves nothing | As expected on all four pages | Pass |
| Accessible names, hidden MovieMax box | Accessibility tree, HTML | As in the spec | As expected | Pass |
| Links | Clicked all three case study buttons and the back links at 1366 and 375 | Right pages | Correct. The "Website code" address is right; I didn't open it | Pass |
| Requests and console | Logged while loading each page | Nothing from other sites, only the favicon error | As expected | Pass |
| Home and About | Full-page picture comparison with 26dcef5 at all 8 sizes | Identical | Identical. About at 320 differed once, then matched in three repeats, so I treat it as a loading-timing difference | Pass |
| Moved screenshot | SHA-256 | Matches the spec | Matches, and it is gone from `website/` | Pass |

**Must Not Break:** Home, About, the menu, `menu.js`, the fonts and the resume PDF are unchanged since 26dcef5. "View projects" and the "Projects" links on Home and About still point to `projects.html`; I checked those addresses but didn't click them.

**Skipped as unaffected**
- Comparing Home and About with 8900e0d. I compared with 26dcef5, as you asked.
- Menu clicks at 320, 768, 1000 and 1200. `menu.js` and the menu styles didn't change.

## 2. Failures

None.

## 3. Gaps in the spec (not failures)

- **Very narrow windows:** at 280px wide, Projects now scrolls sideways by 6px, because "Website code" is longer than "GitHub". It didn't at 26dcef5. It is fine at 300px and up.
- **Wider text spacing at 320:** if a visitor increases letter and word spacing (the usual accessibility values), Projects scrolls sideways by 7px. It didn't at 26dcef5.
- **Tight fit at 320:** "Website code" has about 6px between its text and border on each side. With visible scrollbars, the two buttons also differ in width (96.8px and 110.3px). The spec allows both.

## 4. Not tested, needs a human

- Whether the pages look right to Phillip and match the reference closely enough.
- A real phone, and browsers other than Chrome.
- Whether the new MovieMax role line is true. I only checked that it matches the spec.

The visible scrollbar checks needed a visible Chrome window with an empty profile, because hidden Chrome doesn't draw scrollbars. I closed it and stopped both servers.

## 5. Screenshots

I retook all 23 under the same names and checked their widths. The same pages scroll as before, so no `-full` file was added or is out of date. `projects-phone.png` came out identical to the old one, so git shows no change for it.

- reports/screenshots/projects-page/projects-laptop.png
- reports/screenshots/projects-page/projects-large.png
- reports/screenshots/projects-page/projects-phone.png
- reports/screenshots/projects-page/projects-phone-full.png
- reports/screenshots/projects-page/projects-phone-menu.png
- reports/screenshots/projects-page/projects-phone-menu-full.png
- reports/screenshots/projects-page/projects-320.png
- reports/screenshots/projects-page/projects-320-full.png
- reports/screenshots/projects-page/projects-1200.png
- reports/screenshots/projects-page/projects-1200-full.png
- reports/screenshots/projects-page/projects-1201.png
- reports/screenshots/projects-page/northbridge-laptop.png
- reports/screenshots/projects-page/northbridge-laptop-full.png
- reports/screenshots/projects-page/northbridge-large.png
- reports/screenshots/projects-page/northbridge-large-full.png
- reports/screenshots/projects-page/northbridge-phone.png
- reports/screenshots/projects-page/northbridge-phone-full.png
- reports/screenshots/projects-page/ai-agent-team-laptop.png
- reports/screenshots/projects-page/ai-agent-team-large.png
- reports/screenshots/projects-page/ai-agent-team-phone.png
- reports/screenshots/projects-page/moviemax-laptop.png
- reports/screenshots/projects-page/moviemax-large.png
- reports/screenshots/projects-page/moviemax-phone.png

# MovieMax role correction

## Builder

The MovieMax role line is changed. Built, not verified.

1. **File changed:** website/moviemax.html, line 31 only. It now reads: "Research project, advised by my professor. I built the database, the AI search, the result ranking and the SQL safety rules."

2. **Task:** Update the MovieMax role line: built, not verified. The text matches the role line in specs/projects_page.md. The heading already said "What I built", so I left it alone. Before the edit, I searched the HTML files in website/ for "course project", "team" and "What we built". The only MovieMax match was the line I replaced; the other matches are the AI agent team project's name.

3. **How it works:** It is a plain text change in the paragraph under the h1. No styles or structure changed.

4. **What the tester should check:**
   - The page's words match the MovieMax table in the spec.
   - The new line is about the same length as the old one, so check that it wraps cleanly on laptop and phone, with no line of 80 characters or more.
   - The page still fits without scrolling at 1366 x 768 and 1920 x 1080.
   - The MovieMax screenshots in reports/screenshots/projects-page/ need retaking, because they were made before this edit.

5. **Unsure about:** Nothing in this change. I did not search CLAUDE.md or the design folder for the old MovieMax wording.

## Tester

PASS

I retested only `website/moviemax.html`. "All sizes" means 320x568, 375x812, 768x1024, 1000x800, 1200x800, 1201x800, 1366x768 and 1920x1080 with scrollbars hidden, plus 320 and 1201 with visible 15px scrollbars. I used Chrome through Playwright CLI and a local server.

## 1. Criteria

| Criterion | What I ran | Expected | Actual | Result |
|---|---|---|---|---|
| Only MovieMax changed | `git diff 036b12d -- website`, `git status` | One page changed | Only `moviemax.html`, one line (the role line). `style.css`, `menu.js`, fonts, PDF and other pages unchanged | Pass |
| Words and title match the spec | Script comparing `main` line by line with the spec's table and structure | Exact match, nothing added | Exact match. The heading is "What I built" and the new role line is correct | Pass |
| Structure | Counted elements in `main` | One `h1`, three `h2`, one link, no picture | 1, 3, 1, 0 | Pass |
| Head and header | Compared the source with `about.html` | Same, apart from title and `aria-current` | Same. No `aria-current`, no menu link underlined | Pass |
| Header size and position | Measured against About, all sizes | Same | Same at all sizes | Pass |
| Column | Measured, all sizes | 600px and centered from 768 up, fills the page below that, left-aligned | 600px and centered from 768 up. 288px at 320, 343px at 375, 273px at 320 with scrollbars. Left-aligned | Pass |
| "Back to projects" position | Measured on all three case studies, all sizes | Same height; 32px below the header up to 600, 48px from 601 | Same on all three; 32px and 48px, including at exactly 600 and 601. Extra space is at the bottom | Pass |
| "Back to projects" link | Styles, mouse click, Enter key | Underlined, at least 44px tall, opens `projects.html` | Underlined, 44px, opens it both ways | Pass |
| Line length | Measured rendered lines, all sizes | Under 80 characters | Longest is 75 | Pass |
| Text styles | Computed styles, all sizes | Poppins, #11284A, sizes and weights in the spec's table | All match: `h1` 32/48px 700, headings 18px 600, sentences and link 16px 400, tools 14px 400 | Pass |
| Fits without scrolling | Page height against window height | Fits at 1366x768 and 1920x1080 | Fits at both | Pass |
| No sideways scroll, cut-off or overlap | Page and element widths, all sizes, plus the three screenshots viewed | None | None | Pass |
| Menu button | Click, Escape and Enter at 1200 and below | Opens, closes, Escape closes, sits in front, moves nothing | All correct. Escape returns focus to the button | Pass |
| Tab order and outline | Tab with the menu closed (all sizes) and open (1200 and below) | Spec order, full 3px navy outline, reaching `main` closes the menu | Correct order, nothing extra, full outline each time, menu closes | Pass |
| MovieMax "Case study" button | Clicked it on Projects | Opens `moviemax.html` | Opens it | Pass |
| Requests and console | Logged both | Nothing from other sites; only a `favicon.ico` error | Only local requests; the one error was the missing `favicon.ico` | Pass |
| No "team" or "course project" for MovieMax | Searched text files in `CLAUDE.md`, `specs/`, `design/` and `website/`, except `design/resume.md` | None | None. Remaining "team" matches are about the AI agent team or Northbridge teammates. "My old class site" in `CLAUDE.md` is about the old website | Pass |

**Must Not Break:** Since `036b12d`, no file used by Home, About or the other pages has changed. From MovieMax, the name, About and Projects links open the right pages.

**Unusual inputs, no problems:** a 280px wide window, a sideways phone (812x375), and double-size sentences, headings and back link at 375.

My first visible-scrollbar run didn't show real scrollbars. I repeated it with them on (305px and 1186px of usable width), and the results above use that run.

## 2. Failures

None.

## 3. Gaps in the spec

- `CLAUDE.md` gives a role description for Northbridge and the AI agent team, but not for MovieMax. The new wording is only in the spec and on the page.
- The website's resume PDF was out of scope, so I didn't check whether its MovieMax wording agrees with the new role line. Compare them before publishing.

## 4. Not tested

- **Needs a human:** whether the page looks right to Phillip, a real phone, and browsers other than Chrome.
- Other pages were not retested, as you asked. I only opened About, Northbridge, AI agent team, Projects and Home for the comparisons and links above.
- I didn't click Contact (its page doesn't exist yet, as expected) or Resume.

## 5. Screenshots

Retaken under the same names. Each has the correct width. The page doesn't scroll at these sizes, so no `-full` versions are needed.

- reports/screenshots/projects-page/moviemax-laptop.png (1366 x 768)
- reports/screenshots/projects-page/moviemax-large.png (1920 x 1080)
- reports/screenshots/projects-page/moviemax-phone.png (375 x 812)

I changed no other project files. The browser session is closed and the server is stopped. The uncommitted changes are these three pictures, `specs/projects_page.md` and `website/moviemax.html`.
