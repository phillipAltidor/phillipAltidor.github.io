# Spec: Contact page

Status: Revised on 2026-12-23 at Phillip's request, after he saw the first build. This replaces the first version. "First build" means commit `0874ed0` on the `contact-page` branch. "Baseline" means commit `dcd31a0`, before the Contact page existed. `specs/wider_site.md` now makes LinkedIn, GitHub and the menu's Resume link open in a new tab, and wins where the two differ.

## 1. Goal

A Contact page where a hiring manager can reach Phillip in one click, with a card like the one in `design/reference-contact.png`.

## 2. Scope

**Included**
- `website/contact.html`: the card holds three links, each an icon with text: email, LinkedIn and GitHub.
- Three new files: `website/icon-email.svg`, `website/icon-linkedin.svg` and `website/icon-github.svg`.
- `website/style.css`: new card styles. Styles only the old card used are removed.
- `CLAUDE.md`: the Contact line under "Pages".

**Not included**
- The sentence about roles and the Resume button. Both are removed. Resume stays in the menu.
- The sample's "Contact Me" title, bottom menu and copyright line.
- A form, phone number, home address, new colors, or anything loaded from another site.
- Changes to other pages, `menu.js`, the fonts or the resume PDF.
- Merging or publishing. Phillip sees the screenshots first and decides.

**Who changes what**
- **Main session** (the Claude session that runs the agents): saves this spec and the sample, and updates `CLAUDE.md`. After the checks, it shows Phillip the laptop and phone screenshots.
- **Builder:** does Tasks 1 to 3. Changes only the five `website/` files listed above.
- **Tester:** does Tasks 4 and 5. Changes only `reports/screenshots/contact-page/`.

If a given value doesn't work, report it instead of trying another.

## 3. Tasks

Tasks 1 to 3 are changes to the first build.

### Task 1: Add the icons

- **Work:** Create three files with exactly this content. Each is a white symbol on a navy circle.

  `website/icon-email.svg`

  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="16" fill="#11284A"/>
    <rect x="8" y="10" width="16" height="12" rx="1.5" fill="#FFFFFF"/>
    <path d="M8.5 11L16 17L23.5 11" fill="none" stroke="#11284A" stroke-width="1.5"/>
  </svg>
  ```

  `website/icon-linkedin.svg`

  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="16" fill="#11284A"/>
    <path transform="translate(4.14 4.12)" fill="#FFFFFF" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
  </svg>
  ```

  `website/icon-github.svg` (the navy shape is a disc with the cat cut out, so the white circle behind it shows through)

  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="15" fill="#FFFFFF"/>
    <path transform="translate(0 -0.396) scale(1.33333)" fill="#11284A" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
  ```

- **Depends on:** None.
- **Acceptance criteria:**
  - The three files match the content above.

### Task 2: Change the card

- **Work:** In `website/contact.html`, replace the whole `main` with this. Change nothing else.

  ```html
  <main>
    <div class="about-page">
      <div class="about-title">
        <p class="about-intro">Get in touch</p>
        <h1>Contact</h1>
      </div>

      <div class="about-box contact-box">
        <a href="mailto:phillipaltidor@yahoo.com"><img src="icon-email.svg" width="32" height="32" alt="">phillipaltidor@yahoo.com</a>
        <a href="https://www.linkedin.com/in/phillip-altidor-a2b623362"><img src="icon-linkedin.svg" width="32" height="32" alt="">LinkedIn</a>
        <a href="https://github.com/phillipAltidor"><img src="icon-github.svg" width="32" height="32" alt="">GitHub</a>
      </div>
    </div>
  </main>
  ```

- **Depends on:** Task 1.
- **Acceptance criteria:**
  - `main` matches the block above. Only indentation may differ.
  - Everything outside `main` is the same as in the first build.

### Task 3: Change the styles

- **Work:** In `website/style.css`, make five edits.
  1. Replace the comment at the top of the file with:

     ```css
     /* Shared styles for every page.
        The main rules are for phones. The three blocks at the end change them
        for wider windows: 601px and up, 768px and up (Contact only), then
        laptops at 1201px and up. */
     ```

  2. Replace the `header a:hover` rule and the comment above it with:

     ```css
     /* Menu links, and the links in the Contact card.
        Keep this after the current page's rule, so the thicker line wins there too */
     header a:hover,
     .contact-box a:hover {
       text-decoration: underline;
       text-decoration-thickness: 4px;
     }
     ```

  3. Replace the `.contact-box` rule, the `.contact-email` rule after it, and both of their comments with:

     ```css
     /* Contact page: one card, used with .about-box. The links are stacked,
        centered as a group, with their icons in one vertical line.
        The small side padding lets the email fit on a 320px phone. */
     .contact-box {
       display: grid;
       justify-content: center;
       justify-items: start;
       gap: 8px;
       max-width: 412px;
       margin: 0 auto;
       padding: 24px 12px;
     }

     /* An icon and its text, tall enough to tap easily */
     .contact-box a {
       display: flex;
       align-items: center;
       gap: 8px;
       min-height: 44px;
       text-decoration: none;
       text-underline-offset: 6px;
     }
     ```

  4. In the 601px block, delete the `.contact-email` rule and its comment.
  5. Between the 601px block and the comment above the 1201px block, add:

     ```css
     /* Contact: the three links in a row, in a card just wider than the row.
        The row doesn't fit in windows narrower than about 700px. */
     @media (min-width: 768px) {
       .contact-box {
         grid-auto-flow: column;
         gap: 32px;
         width: fit-content;
         max-width: none;
         padding: 24px;
       }

       .contact-box a {
         font-size: 20px;
       }
     }
     ```

- **Depends on:** Task 2.
- **Acceptance criteria:**
  - Those five edits are the only changes from the first build in `style.css`.
  - `contact-email` appears nowhere in `website/`.

### Task 4: Check the Contact page

- **Work:** Serve `website/` from a local web server, wait for the fonts, and check the list below with scrollbars hidden. Sizes may differ by up to 1px. Report failures. Don't fix them.
- **Depends on:** Tasks 1 to 3.
- **The test sizes:** 320 x 568, 375 x 812, 600 x 800, 601 x 800, 767 x 1024, 768 x 1024, 1200 x 800, 1201 x 800, 1366 x 650, 1366 x 768 and 1920 x 1080.
- **Acceptance criteria:**

  **Fit**
  - At every test size, the whole page shows without scrolling in either direction, and nothing overlaps or is cut off.

  **Card**
  - There is one card, centered across the page: white, with a 1px #C4C9D2 border and 32px corners.

    | Window width | Links | Card width | Side padding | Link text |
    |---|---|---|---|---|
    | 320 | Stacked | 288px | 12px | 16px |
    | 375 | Stacked | 343px | 12px | 16px |
    | 600, 601, 767 | Stacked | 412px | 12px | 16px |
    | 768 and up | One row | The row plus 50px | 24px | 20px |

  - Top and bottom padding is 24px at every size.
  - Stacked: the three icons share the same left edge, with 8px between links. The space left of the icons equals the space right of the email.
  - In a row: the order is email, LinkedIn, GitHub, with 32px between links and the icons level with each other.

  **Links**
  - Each icon and its text are inside one link. Clicking either one uses the same link.
  - Each link is at least 44px tall, with its text on one line, a 32 x 32px icon and an 8px gap.
  - The three addresses match Task 2 exactly, and no link has a `target`. Check them without opening them.
  - The text has no underline until the link is pointed at. Then the text gets a 4px underline, and the icon doesn't.
  - Screen readers get these link names: "phillipaltidor@yahoo.com", "LinkedIn" and "GitHub".

  **Icons**
  - All three load with status 200 and show a white envelope, "in" and cat on navy circles. No symbol is cut off.

  **Text**
  - All text is Poppins and #11284A. "Get in touch" is 16px. "Contact" is bold (700), 32px at 600px wide and below, and 48px above that.
  - The only words in `main` are "Get in touch", "Contact", the email address, "LinkedIn" and "GitHub".
  - There is no footer, bottom menu or copyright line.

  **Header and keyboard**
  - At 375 x 812 and 1366 x 768, the header has the same size and position as on Projects, and only "Contact" is underlined in the menu.
  - The menu button shows at 1200, and the full links show at 1201.
  - At 375 and 1200, the button opens and closes the menu, Escape closes it, and opening it moves nothing on the page.
  - With the menu closed, Tab goes through the header, then email, LinkedIn and GitHub, and nothing else. Each shows the full 3px navy outline, including at 320.
  - The page requests nothing from another site and logs no console error, except for a missing `favicon.ico`.

  **Screenshots**
  - Delete the old files in `reports/screenshots/contact-page/`, then save these there. The menu is closed unless the table says otherwise.

    | File | Size | Shows |
    |---|---|---|
    | `contact-320.png` | 320 x 568 | Page |
    | `contact-phone.png` | 375 x 812 | Page |
    | `contact-767.png` | 767 x 1024 | Last stacked width |
    | `contact-768.png` | 768 x 1024 | First row width |
    | `contact-1200.png` | 1200 x 800 | Page |
    | `contact-1201.png` | 1201 x 800 | Page |
    | `contact-1366x650.png` | 1366 x 650 | Page |
    | `contact-laptop.png` | 1366 x 768 | Page |
    | `contact-large.png` | 1920 x 1080 | Page |
    | `contact-phone-menu.png` | 375 x 812 | Menu open |
    | `contact-1200-menu.png` | 1200 x 800 | Menu open |
    | `contact-320-focus-email.png` | 320 x 568 | Email selected with Tab |
    | `contact-laptop-focus-email.png` | 1366 x 768 | Email selected with Tab |
    | `contact-laptop-hover-email.png` | 1366 x 768 | Pointer on the email |
    | `contact-laptop-hover-linkedin.png` | 1366 x 768 | Pointer on LinkedIn |
    | `contact-card-closeup.png` | 1366 x 768 at 4x pixel density | The card only, to inspect the icons |

### Task 5: Check the menu links and the other pages

- **Work:** Test at 1366 x 768 (full links) and 375 x 812 (open the hamburger menu before each menu link).
  1. On `contact.html`, click the name and all four menu links.
  2. On `index.html`, `about.html`, `projects.html`, `northbridge.html`, `ai-agent-team.html` and `moviemax.html`, click the Contact link.
- **Depends on:** Tasks 1 to 3.
- **Acceptance criteria:**
  - Every click opens the right file with status 200:

    | Link | Opens |
    |---|---|
    | Phillip Altidor | `index.html` |
    | About | `about.html` |
    | Projects | `projects.html` |
    | Contact | `contact.html` |
    | Resume | `Phillip_Altidor_Website_Resume.pdf`, type `application/pdf` |

  - Those six other pages are pixel-identical to the baseline at both sizes. Keep baseline copies in a temporary folder outside the project.
  - Compared with the first build, `website/` differs only by the edited `contact.html` and `style.css` and the three new icons.

**Needs a person:** whether the page looks right to Phillip, that the email link opens a new email on a real device, and that the LinkedIn and GitHub links open his profiles. The tester lists these as "needs a human", not as passed.

## 4. Must Not Break

- How the six other pages look and work.
- The menu, with the same four links in the same order on every page, including the thicker underline on hover.
- The resume PDF, fonts and `menu.js`, unchanged.

## 5. Risk

**Level:** Low.

**Reason:** It changes one unpublished page and is easy to undo. The only shared rule it touches is the menu's hover underline, which keeps the same values. The only personal details shown are the email and profile links Phillip asked for.

## 6. Open Questions and Blockers

- **Open questions:** None.
- **Blockers:** None.
