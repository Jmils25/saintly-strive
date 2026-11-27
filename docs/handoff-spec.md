# Saintly Strive — App Development Handoff

**UI/UX, frontend design, onboarding logic, and backend requirements**

> This is the original product handoff, preserved verbatim as the authoritative spec.
> Decisions made *after* this handoff (stack, scope, architecture) live in [`decisions.md`](decisions.md)
> and take precedence where they differ — most notably, v1 is **local-first with no server**,
> so the API contracts in §21–25 are implemented as a typed local service, not HTTP endpoints.

---

## Project status

Saintly Strive is currently being designed as a Catholic faith-based mobile application with a distinctive retro 80s / 8-bit / neopixel video-game aesthetic.

Several conceptual frontend screens have already been established. Future development should preserve the same visual language consistently across the entire application.

**IMPORTANT:**
Do NOT redesign the established visual identity unless specifically instructed.
New screens should look like they belong to the same game/app as the existing screens.

---

## 1. Brand identity

**App name:** SAINTLY STRIVE

**Motto:** "Strive for Virtue. Live for Heaven."

**Core purpose:**
Saintly Strive is a Catholic faith platform intended to help users grow closer to Christ through prayer, Scripture, devotion, virtue, reflection, planning, and spiritual formation.

**Brand logo** is composed of:

- A gold Cross at the top
- A series of small ascending gold pixel steps leading upward toward the Cross
- The logo should suggest progression toward holiness / Heaven

In pixel-art interfaces, render the logo as an authentic 8-bit sprite.

---

## 2. Global visual design system

**Overall style:** Authentic retro 80s pixel-art / arcade-game / neopixel interface.

Use:

- Low-resolution pixel aesthetics
- Chunky pixel edges
- Pixel fonts
- Hard-edged UI components
- Pixelated highlights and shadows
- No smooth modern gradients unless they imitate retro glow
- No rounded modern SaaS-style UI
- No minimalist iOS card aesthetic
- No photorealistic UI elements inside the actual application

**Background:** Near-black / pitch-black background. Overlay a very subtle square grid reminiscent of an old arcade or digital game environment. Add occasional small pixel stars/sparkles around the interface.

**Accent colors** — primary palette:

- Neon Cyan: `#00FFFF`
- Bright Yellow / Gold
- White
- Magenta
- Occasional electric blue
- Occasional lime/electric green
- Very dark charcoal / black

The Catholic religious symbols, especially the Cross and Eucharist, should primarily use gold, yellow, and white.

**Pixel decorations:** Small cyan, magenta, blue, and yellow pixel stars can be positioned throughout the background. Neon corner brackets may be used near screen corners.

**Typography:** Use bold pixel / arcade fonts.

Primary titles:
- Large
- Yellow
- White pixel outline
- Black pixel shadow

UI labels:
- White pixel text
- Cyan used for secondary headings
- Yellow may highlight important words or names

---

## 3. St. Carlo Acutis character

Carlo acts as the user's guide throughout Saintly Strive. Maintain a CONSISTENT Carlo sprite across all future screens.

Established sprite characteristics:

- Young male
- Brown hair
- Friendly / joyful expression
- Red sweater
- Blue collar details
- Beige / khaki pants
- White sneakers with blue/red accents
- Backpack
- Pixel-art appearance
- May hold a small dark-colored item/device/book containing a white Cross

Do not randomly redesign Carlo between screens.

Carlo serves somewhat like a friendly RPG guide/NPC who accompanies the user through their faith journey.

Tone:

- Friendly
- Encouraging
- Catholic
- Youthful
- Welcoming
- Never overly childish
- Never presented as clergy

---

## 4. Eucharist icon

A recurring visual element is a pixelated Eucharistic symbol. Established design:

- White circular Host
- Small gold Cross in the center
- Gold/yellow rays around it
- Gold chalice/base beneath it

Maintain the same general colors and sprite appearance whenever reused.

---

## 5. Start screen

This screen has already been conceptually designed.

**Top:** Large `SAINTLY` / `STRIVE` — yellow pixel lettering, white pixel outline, dark shadow. The Saintly Strive stairway + Cross logo appears beside the title.

**Center:** Large Carlo pixel sprite.

**Under Carlo:** Pixel Eucharist icon.

**Bottom:** Large cyan START button.

**Button:**

- Background: `#00FFFF`
- Inside: white pixel border
- Text: `START`
- Text color: black
- Font: monospace / pixel arcade font

The button should look tactile, beveled, and game-like.

---

## 6. Start button interactions

**Default:** Cyan button with white inner pixel border.

**Hover / keyboard focus:**

- Button becomes white
- Text remains black
- Button sprite moves 1 pixel down, 1 pixel right

This simulates an old game button being physically pressed.

**Click:** Start a PIXEL STARBURST TRANSITION.

Animation concept:

1. Normal interface
2. Small white/yellow/cyan starburst begins
3. Starburst expands
4. Large pixel explosion/starburst fills most of screen
5. Screen fades / resolves into next scene

Avoid smooth cinematic fades. The transition should visibly feel pixelated.

---

## 7. First onboarding panel — name entry

After the user presses START, Carlo appears. Screen maintains EXACT SAME visual language as Start screen.

Header may continue to show `SAINTLY STRIVE`.

Secondary heading: `YOU MEET CARLO`

Carlo appears beside a pixel RPG dialogue box.

> **CARLO:** "Hi there! What is your name?"

Below:

- Text input: `ENTER YOUR NAME...`
- Button: `CONFIRM`

The CONFIRM button should use the established cyan pixel-button design.

---

## 8. Backend name validation requirement

This requirement should NOT appear as explanatory text on the frontend.

Only appropriate names are allowed. The backend must prevent users from saving names containing:

- Profanity
- Slurs
- Sexual / explicit language
- Intentionally offensive language
- Clearly disguised profanity
- Common attempts to bypass filtering

Possible normalization before validation:

1. Trim whitespace
2. Unicode normalize
3. Convert to lowercase/case-folded representation
4. Detect punctuation inserted into blocked words
5. Detect obvious spacing tricks
6. Detect obvious repeated-character tricks
7. Detect common leetspeak substitutions
8. Compare against a maintained blocked-term list

Examples of transformations that may need validation:

```
badword
b@dword
b.a.d.w.o.r.d
b a d w o r d
b4dw0rd
```

**IMPORTANT:** Do not make fuzzy matching so aggressive that legitimate names are frequently rejected.

If the name is rejected, frontend displays EXACTLY:

> "This name is not allowed. Please try again"

Do not save the invalid value as the user's confirmed display name.

---

## 9. Successful name response

If the name passes validation, store the user's accepted first/display name. Carlo responds using that name.

Conceptual example (uses "Josh"):

> "Hi Josh, nice to meet you!
>
> I am Carlo, I will be walking with you on your faith journey growing closer to Christ!"

For production:

> "Hi {displayName}, nice to meet you!
>
> I am Carlo, I will be walking with you on your faith journey growing closer to Christ!"

The user's name may be highlighted in yellow while the remainder of the dialogue remains white.

---

## 10. Returning-user question

> **CARLO:** "Have you used Saintly Strive before {displayName}?"

Two large pixel buttons beneath: `YES` / `NO` — both use the established cyan button styling.

Flow:

- **NO** → Begin Saintly Strive tutorial.
- **YES** → Ask whether they want a tutorial reminder.

---

## 11. Tutorial reminder question

If user answered YES to having used Saintly Strive before:

> **CARLO:** "Would you like a tutorial reminder?"

Two options: `YES` / `NO`

- **YES** → Start tutorial walkthrough.
- **NO** → Skip onboarding/tutorial and navigate directly to the MAIN MENU.

---

## 12. Onboarding state machine

Recommended conceptual flow:

```
START
  ↓
ENTER_NAME
  ↓
VALIDATE_NAME

IF INVALID:
  ↓
NAME_ERROR
  ↓
ENTER_NAME

IF VALID:
  ↓
CARLO_INTRO
  ↓
USED_BEFORE?

NO
  ↓
TUTORIAL
  ↓
MAIN_MENU

YES
  ↓
TUTORIAL_REMINDER?

YES
  ↓
TUTORIAL
  ↓
MAIN_MENU

NO
  ↓
MAIN_MENU
```

Suggested internal states:

```
START
NAME_ENTRY
NAME_VALIDATION
WELCOME
RETURNING_USER_CHECK
TUTORIAL_REMINDER
TUTORIAL
MAIN_MENU
```

---

## 13. Main menu

The Main Menu has already been conceptually designed. It MUST retain the same:

- Dark pixel grid
- Neon accents
- Pixel stars
- Pixel typography
- Cyan outlines
- 80s arcade aesthetic

Title: `SAINTLY` / `STRIVE`

However, on the Main Menu:

- **IMPORTANT:** The title should be SMALLER and MORE CONDENSED than on the Start / Intro screen.
- DO NOT place the Saintly Strive Cross/stairs logo next to the title on this screen.
- The logo belongs inside the HOLINESS PATHWAY menu box.

---

## 14. Dynamic date

Directly beneath `SAINTLY STRIVE`, display the current `DAY OF WEEK, MONTH DAY`.

Conceptual frontend example: `Saturday, August 8`

The actual production value must be dynamic. Do NOT hardcode "Saturday, August 8." Use the user's/local app date.

Recommended format: `EEEE, MMMM d` — e.g. `Saturday, August 8`, `Sunday, August 9`.

---

## 15. Main menu grid

There are EXACTLY SIX primary menu boxes. Layout: 3 rows vertically × 2 columns horizontally.

The cards should:

- Be equally sized
- Be evenly spaced
- Align perfectly
- Have strong cyan pixel borders
- Be large enough for both label and icon
- Have large touch targets
- Preserve sufficient spacing around text
- Remain readable on iPhone-sized displays

Order:

| | Column 1 | Column 2 |
|---|---|---|
| Row 1 | PRAYER | SAINTLY DEVOTIONS |
| Row 2 | HOLINESS PATHWAY | DAILY PLANNER |
| Row 3 | SCRIPTURE AND JOURNAL | OPTIONS AND ABOUT |

---

## 16. Main menu tile details

**A. PRAYER** — Label `PRAYER`. Icon: pixelated folded/praying hands. Natural/light skin tones; small gold Cross accent is acceptable.

**B. SAINTLY DEVOTIONS** — Label `SAINTLY` / `DEVOTIONS`. Icon: use the SAME established Carlo sprite and Eucharist sprite. Do not redesign them.

**C. HOLINESS PATHWAY** — Label `HOLINESS` / `PATHWAY`. Icon: Saintly Strive logo — gold pixel stairs ascending upward, gold Cross at top. This is where the logo appears on the Main Menu.

**D. DAILY PLANNER** — Label `DAILY` / `PLANNER`. Icon: pixel calendar — blue header, white calendar body, dark/gray markings.

**E. SCRIPTURE AND JOURNAL** — Label `SCRIPTURE` / `AND JOURNAL`. Icon: Bible (light/medium brown, pixel art, small gold Cross on cover) and pen (black/dark body, can include subtle gold details).

**F. OPTIONS AND ABOUT** — Label `OPTIONS` / `AND ABOUT`. Icon: large RED pixel question mark.

---

## 17. Main menu UX

Every menu tile should behave like an arcade-game selection card.

- **Default:** Black interior, cyan pixel outline
- **Hover / focus:** Brighter cyan/white border, subtle pixel glow
- **Pressed:** Move tile approximately 1 px down, 1 px right
- **Selected:** Brief neon/pixel flash followed by page transition

Keyboard accessibility and mobile touch accessibility should still be supported despite the retro design.

---

## 18. Responsive / mobile requirements

Primary target is portrait mobile. Design references have been shown inside iPhone-style mockups.

Actual frontend implementation should respect:

- iPhone safe areas
- Dynamic Island/notch areas
- Bottom home indicator area
- Responsive scaling
- Touch targets
- Different iPhone viewport heights

Do NOT make application layout depend on a fake iPhone frame. The phone mockups are presentation assets only. Inside the production app, use the entire safe viewport.

---

## 19. Promotional poster

A promotional poster design has also been created using the same visual system.

Poster content:

- `SAINTLY` / `STRIVE`
- Saintly Strive stairway/Cross logo
- Motto: `STRIVE FOR VIRTUE.` / `LIVE FOR HEAVEN.`
- Pixel characters / avatars
- Eucharist
- Promotional copy: `COMING SOON` / `FALL 2026` / `APP IN DEVELOPMENT!`

Visual style — same black grid, neon stars, cyan, magenta, yellow/gold, pixel typography, Carlo-inspired pixel characters, Catholic imagery.

This poster is MARKETING material rather than an interactive application screen.

---

## 20. Backend data model — recommended

Suggested implementation structure, to be adapted to the project's backend technology:

```json
{
  "id": "...",
  "displayName": "Josh",
  "onboardingComplete": true,
  "hasUsedSaintlyStriveBefore": true,
  "tutorialCompleted": true,
  "tutorialReminderRequested": false,
  "createdAt": "...",
  "updatedAt": "..."
}
```

Never trust displayName validation exclusively on the frontend. Perform validation server-side.

---

## 21. Recommended name API

`POST /api/onboarding/name`

Request:

```json
{ "name": "Josh" }
```

Success — HTTP 200:

```json
{ "accepted": true, "displayName": "Josh" }
```

Rejected — HTTP 400:

```json
{
  "accepted": false,
  "code": "NAME_NOT_ALLOWED",
  "message": "This name is not allowed. Please try again"
}
```

Do not expose the exact blocked word or moderation rule in the response.

---

## 22. Returning user API

`POST /api/onboarding/used-before`

Request: `{ "usedBefore": true }` → Response: `{ "success": true, "nextStep": "TUTORIAL_REMINDER" }`

For `false` → `{ "success": true, "nextStep": "TUTORIAL" }`

---

## 23. Tutorial reminder API

`POST /api/onboarding/tutorial-reminder`

Request `{ "tutorialRequested": true }` → `{ "success": true, "nextStep": "TUTORIAL" }`

Request `{ "tutorialRequested": false }` → `{ "success": true, "nextStep": "MAIN_MENU" }`

---

## 24. Onboarding status API

`GET /api/onboarding/status`

```json
{
  "displayName": "Josh",
  "onboardingComplete": false,
  "currentStep": "TUTORIAL_REMINDER"
}
```

This allows interrupted onboarding to resume instead of restarting every time the application opens.

---

## 25. Main menu context API

The menu's date can normally be generated directly by the frontend using the user's local device timezone.

If backend-controlled app context is preferred — `GET /api/app-context`:

```json
{
  "user": { "displayName": "Josh" },
  "onboardingComplete": true
}
```

The frontend should calculate the local display date:

```ts
const formattedDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());
// "Saturday, August 8"
```

Do not store this formatted date permanently.

---

## 26. Name validation pseudocode

```js
function validateDisplayName(rawName) {
    const name = rawName.trim();

    if (!name) {
        return invalid();
    }

    if (name.length > MAX_NAME_LENGTH) {
        return invalid();
    }

    const normalized = normalizeUnicode(name);
    const canonical = normalizeForSafetyComparison(normalized);

    if (containsBlockedLanguage(canonical)) {
        return invalid();
    }

    if (containsKnownObfuscatedBlockedLanguage(canonical)) {
        return invalid();
    }

    return {
        valid: true,
        displayName: sanitizeForDisplay(name)
    };
}
```

Frontend error: "This name is not allowed. Please try again"

Also prevent unsafe user strings from being interpreted as HTML. Render user names as TEXT, not raw HTML.

---

## 27. Backend security principles

Always:

- Validate on server
- Sanitize user input
- Parameterize database queries
- Escape rendered text
- Apply reasonable length restrictions
- Apply rate limiting to public endpoints
- Do not trust frontend state
- Avoid exposing moderation/blocklist internals
- Use HTTPS in production
- Store secrets in environment variables
- Never commit API keys or secrets to GitHub

Example environment variables:

```
DATABASE_URL=
SESSION_SECRET=
OPENAI_API_KEY=
```

If AI functionality is eventually used, API calls should generally originate from a protected backend rather than exposing private API keys in the mobile/frontend bundle.

---

## 28. Frontend/backend separation

**Frontend** is responsible for: rendering pixel-art UI, displaying Carlo, animations, button states, dialogue boxes, routing animations, menu layouts, showing returned error messages, device-local date formatting, accessibility, user interaction.

**Backend** is responsible for: name acceptance/rejection, saving user profile, onboarding state, tutorial completion state, returning-user state, user authentication when implemented, persisting preferences, protected AI/API calls, server-side validation, database interaction.

---

## 29. Core navigation flow

```
App Launch
    ↓
START SCREEN
    ↓
Press START
    ↓
Pixel Starburst
    ↓
MEET CARLO
    ↓
Name Entry
    ↓
Backend Validation
    ↓
Accepted?
    ├── NO → Error → Name Entry
    │
    └── YES
          ↓
Carlo Welcome
          ↓
"Have you used Saintly Strive before {name}?"
          ↓
     ┌────┴────┐
    NO         YES
     ↓          ↓
 Tutorial    "Would you like
     ↓        a tutorial reminder?"
 Main Menu        ↓
              ┌───┴───┐
             YES      NO
              ↓        ↓
          Tutorial   Main Menu
              ↓
          Main Menu
```

---

## 30. Main menu navigation destinations

Six top-level areas currently defined:

1. PRAYER
2. SAINTLY DEVOTIONS
3. HOLINESS PATHWAY
4. DAILY PLANNER
5. SCRIPTURE AND JOURNAL
6. OPTIONS AND ABOUT

Do not invent detailed functionality inside these sections unless requirements are subsequently provided.

---

## 31. Design consistency rule

**THIS IS IMPORTANT.**

Every newly created Saintly Strive screen should look like part of the same 8-bit game. Maintain:

- Same Carlo sprite style
- Same Eucharist sprite style
- Same Saintly Strive logo
- Same yellow title treatment
- Same cyan borders/buttons
- Same black grid
- Same neon star accents
- Same pixel typography
- Same button depth/pressed mechanics
- Same spacing discipline
- Same Catholic visual identity

Do not regenerate major characters, logos, or icons in dramatically different styles.

---

## 32. Development priority

**Phase 1 — Core shell:** global pixel design system, typography, background, buttons, dialogue boxes, mobile safe-area layout.

**Phase 2 — Onboarding:** start screen, starburst transition, Carlo name screen, name validation, personalized welcome, returning-user question, tutorial-reminder question, onboarding persistence.

**Phase 3 — Main menu:** dynamic date, 6-card grid, card interactions, navigation routes.

**Phase 4 — Feature modules:** Prayer, Saintly Devotions, Holiness Pathway, Daily Planner, Scripture and Journal, Options and About.

**Phase 5 — Account / cloud:** user accounts, database, sync, preferences, saved journals/plans/devotions as requirements are developed.

---

## 33. Important product constraints

Saintly Strive is explicitly Catholic. Faith-related content should remain consistent with Catholic teaching.

Do not:

- Invent sacraments
- Present AI as a priest
- Claim sacramental authority
- Replace clergy
- Present generated theological opinions as Church doctrine

When authoritative teaching is required, design the system so approved Catholic sources can eventually be cited or referenced.

---

## 34. Current handoff goal

Continue building the Saintly Strive application from these established requirements. Before changing UX architecture, preserve the onboarding and main-menu flows above.

When generating frontend code:

- Build reusable components.
- Do not duplicate visual styles unnecessarily.
- Create reusable PixelButton, PixelCard, PixelDialog, PixelIcon, PixelBackground, CarloSprite, EucharistSprite, and BrandTitle components where appropriate.

When generating backend code:

- Implement APIs cleanly.
- Separate routing, validation, business logic, and database operations.
- Do not put security-critical validation only in the frontend.
- Preserve onboarding state across sessions.
- Keep API contracts typed where possible.

Most importantly: **PRESERVE THE ESTABLISHED SAINTLY STRIVE VISUAL IDENTITY AND USER FLOW.**
