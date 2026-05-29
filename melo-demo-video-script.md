# Melo School OS — Production Script & Recording Flow

> **Read this document top to bottom. Record in the order listed.**
> You'll record everything in one session. The editor separates teaser vs. full later.

---

## Before You Touch Record

### Demo Data Setup
Open all four apps and confirm this data exists:

| App | URL | Check |
|---|---|---|
| Admin | `http://localhost:3002/admin/dashboard` | Dashboard loads with stats |
| Admin Students | `http://localhost:3002/academic/students` | 6+ students visible |
| Admin Billing | `http://localhost:3002/billing` | 3+ fee items, mix of paid/owing |
| Results Entry | `http://localhost:3002/assessments/results/entry` | Can enter scores for a class |
| Report Cards | `http://localhost:3002/assessments/report-cards` | 1+ finished report card viewable |
| Teacher | `http://localhost:3001/planning/lesson-plans` | Lesson plan page loads |
| Parent Portal | `http://localhost:3003` | Parent dashboard loads |
| Public Site | `http://localhost:3005` | School homepage loads |

### Browser Prep
- [ ] Zoom browser to **125%** (Ctrl + scroll or Ctrl + +)
- [ ] Hide bookmarks bar (Ctrl+Shift+B in Chrome)
- [ ] Close ALL other tabs — no Gmail, no Twitter, nothing
- [ ] Notifications OFF (Focus Assist on Windows)
- [ ] Dark mode consistent across apps (or light — pick one, don't mix)
- [ ] Pre-open each URL in separate browser windows (not tabs — windows, so you can Alt+Tab cleanly)

### Screen Recording
- **Resolution**: 1920×1080, 30fps
- **Tool**: OBS, ShareX, or built-in screen recorder
- **Cursor**: Visible. Move slowly and deliberately. No frantic clicking.
- **Record each section as a SEPARATE clip** — easier to edit

### Voiceover
- **Record VO separately** in a quiet room, or record screen + VO simultaneously if your mic setup is clean
- **Mic**: Close to mouth. Lapel or USB condenser. Not laptop mic.
- **Tone**: Calm. Steady. Like you're explaining something important to someone you respect. Not pitching. Not performing. Not whispering either — confident and clear.
- **Pace**: Slightly slower than conversation. Give the words space.

---

# RECORDING SESSION

> Record each section below as its own clip.
> File naming: `take-01-hook.mp4`, `take-02-problem.mp4`, etc.
> Do 2 takes of each. Pick the better one in editing.

---

## TAKE 01 — Hook (5 seconds)

**What's on screen:**
Split view. Left half: a messy Excel spreadsheet with student names, red-highlighted cells, and chaotic formatting. Right half: the Melo admin dashboard, clean and warm.

> If you can't do a live split-screen, record the Excel mess separately and the dashboard separately. The editor composites them.

**On-Screen Text (add in editing):**
```
"Your school runs on Excel, WhatsApp, and hope."
```
Gold Instrument Serif text, centered. Gold underline animates in.

**Voiceover:**
> "Your school runs on Excel, WhatsApp, and hope."

That's it. 5 seconds. Hard stop.

**Edit marker:** `[HARD CUT TO NEXT]`

---

## TAKE 02 — The Problem (10 seconds)

**What's on screen:**
Quick cuts, 2-3 seconds each:
1. A messy Excel broadsheet (zoom into the chaos — red cells, merged rows, broken formulas)
2. A WhatsApp chat screenshot with fee reminder messages (blur names/numbers)
3. A stack of paper report cards on a desk (photo or generated image)

> If you don't have these ready, record just the Excel sheet in detail and the editor adds the rest as overlays.

**On-Screen Text (add in editing):**
```
"Scattered records. Manual results. Fee tracking stress."
```

**Voiceover:**
> "Every term, the same cycle. Scattered student records. Manual result compilation. Chasing parents for fees on WhatsApp. It's exhausting."

**Edit marker:** `[CROSSFADE TO DASHBOARD — this is the relief moment]`

---

## TAKE 03 — The Reveal / Dashboard (15 seconds)

**What's on screen:**
Admin dashboard at `localhost:3002/admin/dashboard`.

**Recording instructions:**
1. Start with the full dashboard visible. Let it sit for 2 seconds.
2. Slowly move your cursor to the left sidebar navigation.
3. Hover over **Academic** — let the dropdown/submenu show for 1 second.
4. Hover over **Assessments** — same, 1 second.
5. Hover over **Billing** — same, 1 second.
6. Return cursor to center. Let the dashboard overview stats be visible.

**On-Screen Text (add in editing):**
```
"Melo School OS"
```
Then below it:
```
"One connected system."
```

**Voiceover:**
> "Melo School OS replaces all of that with one connected system. Admin. Results. Fees. Parents. Teachers. Everything your school needs — in one place."

---

## TAKE 04 — Student Records & Academic Structure (30 seconds)

**What's on screen:**
Navigate from dashboard → Academic → Students.

**Recording instructions:**
1. Click **Academic → Students** in the sidebar. Wait for page load. (2 sec)
2. Show the student list. If there's a search bar, type a student's first name — show the search working. (3 sec)
3. Click into **one student profile**. Let the profile page load and sit for 3 seconds so the viewer can see fields: name, class, photo, details.
4. Go back to the sidebar. Click **Classes**. Show the class list briefly. (2 sec)
5. Click **Subjects**. Show the subject list briefly. (2 sec)
6. If Session/Term selector exists, click it and show the dropdown. (2 sec)

**On-Screen Text (add in editing):**
```
"Students. Classes. Subjects. Sessions."
```
Then:
```
"All structured. No more spreadsheets."
```

**Voiceover:**
> "Once your school structure is set up — classes, subjects, sessions, terms — everything else builds on top of it. Student records are searchable and organized. You set it up once, and results, billing, and parent access all use the same data. No more rebuilding spreadsheets every session."

---

## TAKE 05 — Results Entry & Report Cards (40 seconds)

> **This is the most important section. Take your time. Do 3 takes if needed.**

**What's on screen — Part A (Results Entry):**
Navigate to `Assessments → Results Entry`.

**Recording instructions (Part A):**
1. Select a class from the dropdown (e.g., JSS 1A). Wait for it to load.
2. Select a subject (e.g., Mathematics).
3. You should see a score entry grid/table with student names.
4. Click into the first student's score field. Type a score (e.g., `72`). Tab to next field. Type `65`. Tab. Type `88`. Tab. Type `54`.
5. Enter 4-5 scores at a natural pace — not rushed, not slow. The editor speeds this up to 1.3x later.
6. If there's a Save button, click it.

**What's on screen — Part B (Report Card):**
Navigate to `Assessments → Report Cards`.

**Recording instructions (Part B):**
1. Click into a student's report card (the one you just entered scores for, or the pre-loaded sample).
2. Let the report card load fully.
3. **PAUSE HERE — let the report card sit on screen for 5 full seconds.** This is the hero moment.
4. Slowly scroll down the report card so the viewer sees: school logo/header, grading table, subject scores, grades, teacher remarks, principal signature area.
5. If there's a Print/Download button, hover over it (don't click — just show it exists).

**On-Screen Text (add in editing):**
Part A:
```
"Teachers enter scores directly."
```
Part B:
```
"Report cards — clean, branded, professional."
```

**Voiceover:**
> "This is usually where schools waste the most time. With Melo, teachers enter assessment and exam scores directly into the system."
>
> *(pause — transition to report card)*
>
> "The system calculates grades, compiles the broadsheet, and generates report cards that match your school's format. Clean, branded, and professional — every single term, without rebuilding spreadsheets from scratch."

**Edit marker:** `[SLOW DOWN on report card reveal. Let it breathe. Add subtle paper-unfold sound effect.]`

---

## TAKE 06 — Billing & Fees (35 seconds)

**What's on screen:**
Navigate to `Billing`.

**Recording instructions:**
1. Show the billing overview/dashboard. If there are summary cards (Total Revenue, Outstanding, Paid), let them be visible for 3 seconds.
2. Scroll down to show student fee statuses — look for green (paid) and red (owing) indicators. Let the list be visible for 3 seconds.
3. Click into **one student's fee record**. Show the detail: fee items, amounts, balance.
4. If there's an invoice or receipt view, click into it briefly.
5. *Optional:* If you can show the parent portal payment screen (the Paystack flow), Alt+Tab to the parent portal (`localhost:3003`) and show the billing/payment page from the parent's side. 3 seconds max.

**On-Screen Text (add in editing):**
```
"Who paid. Who owes. Instantly."
```
Then:
```
"Direct settlement to your school's bank account via Paystack."
```

**Voiceover:**
> "As a school owner, this is one of the biggest benefits. You can see who has paid, who is owing, and what the outstanding balance is — at any moment. No waiting for someone to manually compile it."
>
> "Parents can pay directly through the portal. Funds settle into your school's own bank account through Paystack. No middleman holding your money."

---

## TAKE 07 — Parent Portal (25 seconds)

**What's on screen:**
Alt+Tab to Parent Portal at `localhost:3003`.

> **If possible, record this in a narrow browser window (phone width ~400px) so it looks like a mobile experience. Or record on an actual phone if the portal is accessible over your local network.**

**Recording instructions:**
1. Show the parent dashboard. Let it sit for 2 seconds.
2. Click into **Results** or **Report Cards** — show the parent's view of their child's grades. (3 sec)
3. Click into **Fees/Billing** — show the fee statement from the parent's perspective. (3 sec)
4. If there's a notification or announcement section, flash it briefly.
5. Back to dashboard. Done.

**On-Screen Text (add in editing):**
```
"What parents see on their phone."
```
Then:
```
"Results. Fees. Updates. No more calls to the office."
```

**Voiceover:**
> "Parents get their own portal. They can check results, view fee statements, and see school updates — without calling the school."
>
> "You stay in control of what's published and when. Parents see what matters. You reduce the interruptions."

---

## TAKE 08 — Teacher Workspace (20 seconds)

**What's on screen:**
Alt+Tab to Teacher app at `localhost:3001/planning/lesson-plans`.

**Recording instructions:**
1. Show the lesson plan page. If there are existing lesson plans, let the list be visible. (2 sec)
2. Click into one lesson plan to show the detail/content. (3 sec)
3. If there's an AI "Generate" or "Assist" button, show it — hover over it or click it to show the generation flow. But **keep it to 5 seconds max.** Don't deep-dive.
4. Go back to the lesson plan list. Done.

> **If the teacher app or AI feature isn't polished enough to show, SKIP the screen recording entirely.** Just record the voiceover and the editor will use a text card with "Teacher Workspace" and a brief UI screenshot.

**On-Screen Text (add in editing):**
```
"Teachers get their own workspace."
```

**Voiceover:**
> "Teachers also have a dedicated workspace. Lesson plans, assessments, and results entry — all connected back to the school system instead of living in random notebooks and WhatsApp group chats."

> **Do NOT say**: "AI-powered" / "revolutionary" / "game-changing"
> **Do say**: If you mention AI at all: "The system can help teachers draft lesson material faster."

---

## TAKE 09 — School Website (10 seconds)

**What's on screen:**
Alt+Tab to Public Site at `localhost:3005`.

**Recording instructions:**
1. Show the school homepage. Let it load fully. (2 sec)
2. Scroll down once — show one content section below the fold. (3 sec)
3. That's it. Done. Don't over-demonstrate.

> **If the public site isn't polished enough, SKIP this recording entirely.** The editor uses a text card instead.

**On-Screen Text (add in editing):**
```
"Professional school website — managed from your dashboard."
```

**Voiceover:**
> "If you want a professional school website, the system can generate one that pulls directly from your admin data. Admissions, events, school information — all managed from one place."

---

## TAKE 10 — Onboarding & Support (8 seconds)

**What's on screen:**
No screen recording needed. This is a graphic card the editor creates:
- Ivory background (#fafaf8)
- Thin gold border
- Three items with subtle check animations:
  - ✓ School Setup
  - ✓ Staff Training
  - ✓ Ongoing Support

**Voiceover:**
> "We don't just give you login details and disappear. We handle the full setup — classes, subjects, grading, fees, user accounts — and train your staff. With ongoing support after launch."

---

## TAKE 11 — Closing & CTA (15 seconds)

**What's on screen:**
Two shots:

**Shot A (5 sec):** Return to the admin dashboard. Beauty shot — full dashboard visible, warm and clean. Let it sit.

**Shot B (10 sec):** Closing card (editor creates this):
- Dark charcoal background (#0a0a0a)
- Melo gold monogram "M" logo centered
- Below: *"Run your school with absolute clarity."* (Instrument Serif, ivory text)
- Below that: *"Book your personalized demo"* (DM Sans, gold text)
- Contact info:
  ```
  WhatsApp: +234 815 265 7887
  ```
- Hold for 5 seconds minimum

**Voiceover:**
> "Melo School OS. Run your school with absolute clarity."
>
> *(brief pause — 1 beat)*
>
> "Let us walk you through the system with your actual school structure — your classes, your grading, your fee setup. Book a personalized demo. The number is on screen, or just send a WhatsApp message."

---

# POST-RECORDING

## What the Editor Gets

Hand off these files to yourself / your editor:

```
📁 melo-demo-raw/
├── take-01-hook.mp4
├── take-02-problem.mp4
├── take-03-reveal.mp4
├── take-04-students.mp4
├── take-05a-results-entry.mp4
├── take-05b-report-card.mp4
├── take-06-billing.mp4
├── take-07-parent-portal.mp4
├── take-08-teacher.mp4          (optional)
├── take-09-website.mp4          (optional)
├── take-10-onboarding.mp4       (VO only)
├── take-11a-dashboard-beauty.mp4
├── take-11b-cta.mp4             (VO only — card is designed in post)
├── vo-raw/                      (if VO recorded separately)
│   ├── vo-01-hook.wav
│   ├── vo-02-problem.wav
│   └── ... etc
└── assets/
    ├── excel-chaos-screenshot.png
    ├── whatsapp-fee-chat.png     (blurred)
    └── melo-logo-gold.png
```

## Editor Assembly Order

### Full Walkthrough (4:00) — assemble all takes in order:
```
01-hook → 02-problem → 03-reveal → 04-students → 05a+05b-results →
06-billing → 07-parent → 08-teacher → 09-website → 10-onboarding → 11-cta
```

### WhatsApp Teaser (75 sec) — cherry-pick these sections:
```
01-hook → 02-problem (shortened) → 03-reveal (shortened) →
05b-report-card (hero moment only) → 06-billing (dashboard shot only) →
07-parent (3 sec flash) → 11-cta
```

The teaser is a **highlight reel** cut from the same raw footage. Not a separate recording session.

## Music & Sound Direction (for editor)

| Element | What to Use |
|---|---|
| **Background music** | Search "editorial ambient" or "minimal corporate warm" on Artlist, Epidemic Sound, or YouTube Audio Library. Low tempo, warm pads, no drums or minimal soft percussion. NOT corporate jingle. NOT lo-fi hip hop. Think Apple keynote background. |
| **UI click SFX** | Optional soft click/tap when navigating pages. Search "soft UI click" on Freesound.org. |
| **Text overlay SFX** | Subtle whoosh when on-screen text appears. Very quiet — it should feel, not heard. |
| **Report card reveal** | Subtle paper unfold or soft "reveal" chime. This is the one moment where a sound effect is earned. |
| **Music volume** | 15-20% under voiceover at all times. VO is the priority. |

## Caption Style (for editor)

| Setting | Value |
|---|---|
| Font | DM Sans Bold |
| Size | 48-56px (readable on phone screens) |
| Position | Bottom center, 10% from bottom edge |
| Background | Semi-transparent dark bar (rgba(10,10,10,0.7)) |
| Text color | White (#ffffff) |
| Keyword highlights | Gold (#ca8a04) for: *results, fees, report cards, parents, billing, portal* |
| Always on | Yes — most WhatsApp viewers watch on mute |

## Final Exports

| Deliverable | Filename | Resolution | Format |
|---|---|---|---|
| WhatsApp teaser | `melo-teaser-v1.mp4` | 1080×1920 (9:16) or 1920×1080 (16:9) | H.264, 10-15 Mbps |
| Full walkthrough | `melo-walkthrough-v1.mp4` | 1920×1080 (16:9) | H.264, 10-15 Mbps |
| Captions (teaser) | `melo-teaser-v1.srt` | — | SRT |
| Captions (walkthrough) | `melo-walkthrough-v1.srt` | — | SRT |

---

## Final Gut Check Before You Record

Read these out loud to yourself before you start:

1. **I am not a YouTuber.** I am a founder showing a school owner something that will make their life easier. Calm. Clear. Practical.
2. **I am not selling.** I am demonstrating. The product sells itself if I show it clearly.
3. **I do not need to show everything.** Each section has 20-40 seconds. Show the best part, move on. The live demo is where they see everything.
4. **Slow cursor. Deliberate clicks.** Every mouse movement is part of the presentation.
5. **If a feature isn't polished, skip it.** A missing feature is better than a broken one on camera.
