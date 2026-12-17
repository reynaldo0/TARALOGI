# DESIGN.md
# Interactive Learning Platform for Computer Science Students
## Design System & Mobile Experience Specification

**Design direction:** Fluid Learning — playful, focused, modern academic technology  
**Primary platform:** Mobile web  
**Design priority:** 360–430 px viewport  
**Language:** Bahasa Indonesia  
**Primary navigation:** Floating bottom navigation

---

## 1. Design Vision

Create a mobile learning experience that feels alive, approachable, and carefully crafted. It should combine the clarity of a modern productivity app with the energy of an interactive learning product.

The interface must not resemble:
- A generic admin dashboard.
- A desktop website compressed to mobile.
- A rigid grid of identical cards.
- A childish game interface.
- A template made entirely from gradients and shadows.

Instead, the design should feel **fluid, tactile, warm, confident, and focused**.

### Experience principles

1. **Focus over density:** one primary task per screen.
2. **Movement with meaning:** animation explains state changes; it is not decoration alone.
3. **Friendly guidance:** the interface helps without interrupting.
4. **Thumb-first interaction:** primary controls are easy to reach.
5. **Visible progress:** users always understand where they are and what comes next.
6. **Consistent patterns:** familiar controls reduce cognitive effort.
7. **Honest affordances:** every interactive element behaves as it looks like it should.

---

## 2. Brand Personality

### Personality attributes

- Curious.
- Encouraging.
- Intelligent.
- Optimistic.
- Contemporary.
- Human.

### Voice and microcopy

Use concise, supportive Indonesian.

Good examples:
- “Lanjutkan perjalanan belajarmu”
- “Coba satu simulasi, yuk.”
- “Hampir selesai!”
- “Jawabanmu belum tepat. Coba lihat petunjuk ini.”
- “Kamera belum tersedia. Kamu tetap bisa mencoba visualisasi 3D.”

Avoid:
- Blaming language.
- Overly formal technical sentences in everyday UI.
- Excessive exclamation marks.
- Empty motivational copy with no useful next action.

---

## 3. Visual Identity

### 3.1 Color system

Use a calm, light base with a confident violet primary and a fresh teal secondary. Warm amber adds energy to highlights. Colors must be used with restraint.

| Token | Hex | Role |
|---|---|---|
| `primary-50` | `#F1F0FF` | Soft selected surfaces |
| `primary-100` | `#E5E3FF` | Pills and subtle backgrounds |
| `primary-500` | `#635BFF` | Primary action and active state |
| `primary-600` | `#5148E5` | Pressed/strong action |
| `primary-700` | `#4038BF` | High-emphasis text on light surfaces |
| `teal-50` | `#E9FAF7` | Success/progress tint |
| `teal-500` | `#25B8A6` | Secondary accent |
| `amber-50` | `#FFF6E9` | Warm highlight surface |
| `amber-500` | `#F3A64A` | Accent |
| `rose-50` | `#FFF0F2` | Error surface |
| `rose-500` | `#E45D70` | Error |
| `green-500` | `#24A47A` | Success |
| `ink-900` | `#20243A` | Main text |
| `ink-700` | `#454A63` | Secondary heading |
| `ink-500` | `#858BA3` | Muted text |
| `line` | `#E9EAF2` | Subtle border |
| `canvas` | `#F6F7FC` | App background |
| `surface` | `#FFFFFF` | Cards and sheets |

### Color usage rules

- Primary violet is reserved for the most important action, active navigation, and key progress.
- Teal communicates positive progress or supporting action.
- Amber is for highlights, not warnings by default.
- Rose is reserved for error or destructive contexts.
- Do not use multiple saturated gradients in one viewport.
- Text on colored surfaces must maintain readable contrast.
- Do not communicate status through color alone; pair with labels/icons.

### 3.2 Dark mode

Dark mode is optional for the first prototype. If implemented, define a complete token mapping rather than applying a blanket inversion.

Suggested dark surfaces:
- App canvas: deep blue-black.
- Card surface: elevated charcoal-blue.
- Primary: slightly brighter violet.
- Body text: warm near-white.
- Borders: low-contrast cool gray.

Do not ship a nonfunctional theme toggle.

---

## 4. Typography

### Typeface

Preferred:
- **Plus Jakarta Sans** for a distinctive contemporary feel.
- Fallback: Inter, system-ui, sans-serif.

### Type scale

| Style | Size | Weight | Line height | Use |
|---|---:|---:|---:|---|
| Display | 32–36 px | 700–800 | 1.12 | Welcome hero |
| H1 | 27–30 px | 700 | 1.2 | Page title |
| H2 | 21–24 px | 700 | 1.25 | Section title |
| H3 | 17–19 px | 650–700 | 1.3 | Card title |
| Body large | 16 px | 400–500 | 1.55 | Intro copy |
| Body | 14–15 px | 400–500 | 1.5 | Main content |
| Caption | 12–13 px | 400–500 | 1.4 | Metadata |
| Label | 12–14 px | 600 | 1.3 | Form labels |
| Button | 14–15 px | 650–700 | 1 | CTA |

Avoid body text below 12 px. Use tabular numerals for scores, timers, and progress counts where useful.

---

## 5. Spacing, Shape, and Elevation

### 5.1 Spacing scale

Use a consistent 4 px base:
- 4 px: icon/text micro gap.
- 8 px: compact control gap.
- 12 px: internal small spacing.
- 16 px: standard component spacing.
- 20 px: page horizontal padding on mobile.
- 24 px: card padding and section spacing.
- 32 px: major section separation.
- 40–48 px: hero breathing room.

### 5.2 Radius scale

| Token | Radius | Usage |
|---|---:|---|
| `radius-sm` | 10 px | Small chips |
| `radius-md` | 14 px | Inputs and compact controls |
| `radius-lg` | 20 px | Standard cards |
| `radius-xl` | 26 px | Feature cards |
| `radius-2xl` | 30 px | Hero surfaces and bottom sheet |
| `radius-pill` | 999 px | Pills, badges, floating controls |

Use varied but related shapes. Not every card needs the same silhouette; however, related components must share a consistent radius family.

### 5.3 Elevation

Prefer subtle borders and soft shadows.

- Level 0: background, no shadow.
- Level 1: card with thin border and very soft shadow.
- Level 2: floating bottom nav, popover, or elevated action.
- Level 3: modal/bottom sheet.

Avoid heavy black shadows, excessive blur, and stacked glow effects.

---

## 6. Signature Visual Language: Wave & Organic Forms

Wave forms are a signature of the product. They should make the experience feel fluid without reducing clarity.

### 6.1 Where to use waves

- Welcome hero background.
- Home greeting/continue-learning hero.
- Section transitions on selected screens.
- Completion screen or session recap.
- Small decorative motifs behind feature illustrations.

### 6.2 Wave construction

Prefer responsive SVG paths or CSS pseudo-elements. The shape should scale with the container and not rely on fixed bitmap assets.

Wave behavior:
- Use one dominant wave per screen at most.
- Keep text and controls on a stable surface.
- Use low-opacity secondary blobs for depth.
- Avoid wavy edges behind dense text.
- Clip decorative shapes to their card/container.
- Do not create large decorative elements that increase layout height unexpectedly.

### 6.3 Organic accents

Use:
- Soft rounded blobs.
- Asymmetric card corners in limited hero contexts.
- Curved progress tracks.
- Small floating dots or geometric nodes.
- Abstract coding motifs such as brackets, binary dots, memory blocks, and flow nodes.

Avoid:
- Random squiggles on every card.
- Excessive glassmorphism.
- Decorative shapes that look clickable but are not.

---

## 7. Iconography

Use Lucide React consistently.

Recommended icon mapping:

| Meaning | Icon |
|---|---|
| Home | `House` |
| Learn | `BookOpen` |
| Practice | `FlaskConical` or `Layers3` |
| Quick Learning | `Zap` |
| Profile | `UserRound` |
| Simulator | `Calculator` |
| Memory | `MemoryStick` |
| AR / 3D | `Cuboid` |
| Challenge | `Brain` |
| Help | `CircleHelp` |
| FAQ | `MessageCircleQuestion` |
| Chat assistant | `Sparkles` |
| Progress | `ChartNoAxesColumnIncreasing` |
| Time | `Clock3` |
| Completed | `CircleCheck` |
| Retry | `RotateCcw` |
| Back | `ArrowLeft` |

Rules:
- Use one icon family and consistent stroke weight.
- Typical icon sizes: 18, 20, 22, or 24 px.
- Do not mix emoji and line icons as the primary navigation language.
- Icon-only buttons need accessible labels.
- Use filled/solid icon states sparingly for active navigation.

---

## 8. Mobile App Shell

### 8.1 Main shell

The app shell consists of:
- A page content region.
- Optional compact top header.
- Floating bottom navigation.
- Safe-area-aware bottom padding.
- Optional floating Help/Chat entry point.

Page content should scroll naturally. Do not create nested scroll areas unless required by a focused experience.

### 8.2 Header

Use a compact header:
- Back button on nested routes.
- Short page title.
- Optional help or contextual action on the right.
- Avoid oversized navigation bars that consume valuable vertical space.

Home may use a greeting header with avatar and notification/help entry point.

### 8.3 Floating bottom navigation

This is the primary navigation signature.

**Visual specification**
- Fixed near the bottom edge.
- Horizontal inset around 14–18 px.
- Height around 66–74 px, plus safe-area consideration.
- White surface in light mode.
- Large rounded capsule silhouette.
- Soft shadow and subtle border.
- Five equally distributed destinations.
- Icon size around 21–23 px.
- Labels around 10–11 px, medium weight.
- Active item uses a moving violet pill/bubble or a compact expanded active surface.
- Active icon and label use high contrast.
- Inactive items use muted ink.

**Active-state behavior**
- Animate the indicator between items.
- Use a spring-like transition with restrained overshoot.
- Active state must be obvious without relying only on color.
- Do not shift the entire bar or cause layout jank.
- Respect reduced-motion preference.

**Touch behavior**
- Entire item is clickable.
- Minimum touch target 44 × 44 px.
- Add pressed feedback.
- Keep labels short.

**Visibility rules**
- Visible on Home, Learn catalog, lesson detail, simulator hub, challenge hub, Help, FAQ, and Profile.
- Hidden during focused tasks: login, register, Quick Learning session, simulator workspace, AR workspace, and challenge session.
- Always provide a clear return action on focused screens.

---

## 9. Component Design Specifications

### 9.1 Buttons

**Primary**
- Violet filled surface.
- White label.
- 48–52 px height.
- Rounded pill or 16 px radius.
- Clear pressed and disabled states.

**Secondary**
- Soft violet tinted surface or outlined surface.
- Dark violet label.
- Same dimensions as primary when paired.

**Tertiary**
- Text button for low-emphasis actions.
- Clear hit area.

**Icon button**
- Circular or rounded-square container.
- 44 px minimum touch target.
- Accessible label.

Never use a button style for an action that is not interactive.

### 9.2 Cards

Use a small set of card families:
- Feature card.
- Lesson card.
- Progress card.
- Challenge card.
- Recommendation card.
- Information/help card.

Card anatomy:
- Optional icon/illustration.
- Title.
- One-line or two-line description.
- Optional metadata/progress.
- Optional CTA.

Cards should have clear hierarchy and not contain too many competing actions.

### 9.3 Inputs

- Label above field.
- 48–54 px field height.
- 14–16 px text.
- Clear focus ring.
- Inline error below field.
- Password visibility toggle.
- Avoid placeholder-only labeling.
- Use appropriate keyboard types on mobile.

### 9.4 Progress indicators

Use:
- Thin rounded progress bars for lesson completion.
- Circular progress only for a single focused metric.
- Step dots for onboarding.
- Card count for Quick Learning.

Always pair visual progress with a numeric or textual indication where useful.

### 9.5 Bottom sheets and dialogs

- Bottom sheet for short mobile actions.
- Full-screen sheet for complex focused tasks.
- Rounded top corners around 26–30 px.
- Dimmed scrim.
- Clear close/back action.
- Destructive action requires explicit confirmation.
- Ensure keyboard and safe-area behavior.

### 9.6 Toasts and inline alerts

- Toast for brief confirmation.
- Inline alert for field or task-specific errors.
- Use icon + short heading + actionable description.
- Do not hide essential recovery instructions in a toast that disappears too quickly.

---

## 10. Screen-by-Screen Design Direction

### 10.1 Welcome — `/welcome`

**Goal:** create a strong first impression and make the next step obvious.

Composition:
1. Full-height mobile canvas.
2. Large organic hero field with a soft violet/blue gradient.
3. Abstract illustration representing code, learning cards, or floating concept blocks.
4. Short headline with clear hierarchy.
5. Concise supporting text.
6. Primary “Mulai Belajar” CTA.
7. Secondary “Sudah punya akun?” action.

Use a wave transition between hero and lower content. Do not put too much copy above the CTA.

### 10.2 Login — `/login`

**Goal:** fast, calm sign-in.

Composition:
- Small brand mark and welcome title.
- Email and password fields.
- Show/hide password.
- Primary sign-in button.
- Demo access shortcut.
- Register link.
- Inline validation.

Use a soft decorative blob, but keep the form surface calm and highly readable.

### 10.3 Register — `/register`

**Goal:** simple account creation.

Composition:
- Back action.
- Short heading and reassurance that this is a local demo profile.
- Name, email, password, confirm password.
- Inline validation.
- Primary create-account CTA.
- Login link.

Avoid unnecessary profile fields.

### 10.4 Onboarding — `/onboarding`

Three concise steps:
1. Explore learning modules.
2. Practice with simulator and visualization.
3. Learn faster with Quick Learning and challenges.

Use a large illustration/shape per step, progress dots, “Lanjut”, and “Lewati”. Keep the copy short and contextual.

### 10.5 Home — `/home`

**Goal:** answer three questions immediately:
- Where am I in my learning?
- What should I do next?
- Which feature can I try?

Recommended vertical order:
1. Greeting row with avatar/help action.
2. Compact progress or streak summary.
3. Large “Continue learning” hero card with wave.
4. Four feature shortcuts in a balanced grid or horizontal scroll.
5. Recommended lesson.
6. Recent activity.

Use visual rhythm: one large hero, compact shortcuts, then calmer content cards. Avoid a wall of equal-sized tiles.

### 10.6 Learning catalog — `/learn`

- Page title and short description.
- Search field.
- Category chips.
- Four category cards.
- Progress state on each card.
- Optional “continue” section.

Category visual language:
- Programming: brackets/code motif.
- Algorithms: connected nodes/flow motif.
- Number systems: binary digits and conversion motif.
- Memory addressing: memory blocks/address motif.

Use distinctive but related illustrations, not four identical cards with different icons only.

### 10.7 Lesson detail — `/learn/[slug]`

- Compact top bar with back and progress.
- Category and estimated duration.
- Large title.
- Learning objective callout.
- Content broken into short sections.
- Code/example block when relevant.
- Summary card.
- CTA to related practice.
- Mark complete action.

Keep reading width comfortable. Use clear section headings and generous line spacing.

### 10.8 Simulator hub — `/simulator`

Present two strong choices:
- Number System Converter.
- Memory Addressing / RAM Simulator.

Each choice includes:
- Recognizable icon/illustration.
- What the user will learn.
- Short estimated duration.
- Clear start action.

Use an educational tone rather than calculator-app styling.

### 10.9 Simulator workspace — `/simulator/[type]`

Focused layout:
1. Back/title row.
2. Small step indicator or mode label.
3. Input surface.
4. Primary “Jalankan Simulasi” action.
5. Processing state.
6. Result surface.
7. Step-by-step explanation.
8. Recent history or reset action.

The result should be visually prominent, but the explanation must remain easy to find. Do not show all possible fields at once; reveal relevant inputs for the selected simulator.

### 10.10 AR / 3D — `/ar`

- Darker immersive visualization surface may be used within the page.
- Large 3D viewport.
- Compact instruction overlay.
- Object name and concept label.
- Rotate, zoom, reset controls.
- Camera action only after explicit tap.
- Persistent “Gunakan Demo 3D” fallback.

Use a stable visual frame so controls remain easy to reach. If the camera fails, preserve the page and explain how to continue.

### 10.11 Challenge hub — `/challenge`

- Greeting/intro.
- Progress and points summary.
- Category list.
- Difficulty chips.
- Challenge cards with duration and points.
- Clear start action.

Make categories easy to scan. Do not use a dense table.

### 10.12 Challenge session — `/challenge/[id]`

- Focused header with back/exit.
- Progress count.
- Category/difficulty metadata.
- Question card.
- Answer options or input.
- Submit CTA.
- Feedback state with icon, text, and explanation.
- Next question action.

Do not reveal the answer before submission. Avoid bottom navigation while a challenge is in progress.

### 10.13 Quick Learning — `/quick-learn`

This screen should feel distinct from the rest of the app.

- Minimal header with exit and progress count.
- Large central learning card.
- One key idea per card.
- Visual cue for swipe directions.
- Previous/next buttons as accessible alternatives.
- Smooth card transition.
- End-of-session recap and mini quiz.

The card should occupy the central visual area while keeping controls within thumb reach. Avoid distracting background motion.

### 10.14 Help System — `/help`

- Friendly title.
- Search help.
- Frequently used topics.
- Feature-specific guide cards.
- Repeat tutorial action.
- Link to FAQ and chatbot.

Help should feel like an integrated companion, not a separate documentation website.

### 10.15 FAQ — `/faq`

- Search at top.
- Horizontal category chips with overflow handled gracefully.
- Accordion list.
- Clear empty search state.
- Chatbot handoff CTA.

Accordion rows should have generous touch targets and clear expanded state.

### 10.16 Profile — `/profile`

- Profile identity card.
- Learning stats.
- Completed lessons/challenges.
- Recent activity.
- Help and FAQ shortcuts.
- Preferences.
- Reset demo data.
- Logout.

Destructive/reset actions should be visually separated from ordinary settings and require confirmation.

---

## 11. Motion and Interaction Language

Motion should communicate continuity, hierarchy, and feedback.

### 11.1 Timing guidance

| Interaction | Duration |
|---|---:|
| Press feedback | 100–140 ms |
| Button/icon state | 140–180 ms |
| Tab indicator | 220–320 ms |
| Card entrance | 220–300 ms |
| Bottom sheet | 260–340 ms |
| Quick Learning card transition | 220–320 ms |
| Success feedback | 300–450 ms |

Use ease-out for entrances and ease-in for exits. Avoid animating large layout properties when transform/opacity can achieve the effect.

### 11.2 Motion moments

- Active nav pill glides to selected destination.
- Cards lift or scale subtly when pressed.
- Progress fills smoothly after completion.
- Toast enters gently and exits without blocking.
- Bottom sheet rises from the bottom.
- Quick Learning card follows swipe direction.
- Challenge feedback appears after submission.
- Success state uses a restrained celebratory accent.

### 11.3 Reduced motion

When `prefers-reduced-motion` is enabled:
- Remove parallax and decorative looping motion.
- Reduce large transitions.
- Keep state changes immediate and understandable.
- Do not remove feedback entirely.

---

## 12. States and Feedback Design

Every interactive component needs designed states.

### Buttons
- Default.
- Pressed.
- Disabled.
- Loading.
- Success where relevant.

### Inputs
- Default.
- Focus.
- Filled.
- Error.
- Disabled.

### Cards
- Default.
- Pressed/selected.
- Completed.
- Locked only if the product actually implements a lock condition.

### Learning states
- Not started.
- In progress.
- Completed.

### Challenge states
- Unanswered.
- Selected.
- Submitting.
- Correct.
- Incorrect.
- Explanation shown.

### Simulator states
- Empty input.
- Invalid input.
- Ready.
- Processing.
- Success.
- Recoverable failure.

### AR states
- Intro.
- Camera permission requested.
- Camera available.
- Camera unavailable/denied.
- 3D demo active.

### Empty states
Empty states should explain why the area is empty and give one useful next action.

---

## 13. Content and Illustration Direction

Use a coherent visual system for educational illustrations.

### Illustration style

- Abstract 3D or dimensional geometric forms.
- Soft gradients and gentle shadows.
- Rounded shapes.
- Limited color palette.
- Clear metaphor for the topic.
- Consistent lighting and perspective.

### Topic metaphors

- Programming: floating code brackets, syntax blocks, terminal-inspired shapes.
- Algorithms: connected nodes, branching paths, flow arrows.
- Number systems: binary digits, conversion rings, stacked number tiles.
- Memory: address blocks, memory lanes, storage cells.
- Challenge: puzzle-like nodes and logic paths.
- Quick Learning: layered flashcards and directional motion.

Do not use random stock imagery that conflicts with the app's visual identity. If no illustration asset is available, create lightweight CSS/SVG compositions.

---

## 14. Responsive Rules

### Mobile

- Page horizontal padding: around 20 px.
- Main content width: full available width.
- Single-column layout by default.
- Use horizontal scrolling only for intentional chip/card rails.
- Keep bottom nav safe-area aware.
- Maintain enough bottom padding for scroll content.

### Desktop preview

On larger viewports:
- Place the app inside a centered mobile canvas, max width approximately 430–480 px.
- Use a subtle neutral/gradient outer background.
- Keep the app's mobile navigation and dimensions.
- Do not expand the interface into a desktop dashboard.
- Optionally add a restrained device frame, but do not make it dominate the product.

### Safe areas

Use CSS environment variables:
- `env(safe-area-inset-top)`.
- `env(safe-area-inset-bottom)`.

Ensure fixed controls do not overlap system gestures or device notches.

---

## 15. Design Tokens and CSS Guidance

Use centralized tokens, preferably CSS variables, so the interface can be tuned globally.

Example:

```css
:root {
  --color-primary: #635BFF;
  --color-primary-strong: #5148E5;
  --color-secondary: #25B8A6;
  --color-accent: #F3A64A;

  --color-canvas: #F6F7FC;
  --color-surface: #FFFFFF;
  --color-ink: #20243A;
  --color-muted: #858BA3;
  --color-line: #E9EAF2;

  --radius-card: 20px;
  --radius-feature: 26px;
  --radius-sheet: 30px;
  --radius-pill: 999px;

  --page-gutter: 20px;
  --shadow-card: 0 8px 28px rgba(35, 38, 75, 0.06);
  --shadow-floating: 0 12px 34px rgba(35, 38, 75, 0.13);
}
```

The final implementation should map these tokens to Tailwind v4 theme variables or reusable utility patterns. Avoid scattering unrelated hex values throughout components.

---

## 16. Design QA Checklist

### Composition
- [ ] One primary action is visually dominant per screen.
- [ ] Page title and content hierarchy are clear.
- [ ] No screen feels like a generic admin dashboard.
- [ ] Wave/organic accents support rather than obscure content.
- [ ] There is enough breathing room around interactive controls.

### Navigation
- [ ] Bottom nav is visually distinctive.
- [ ] Active state is clear and animated tastefully.
- [ ] Labels are concise.
- [ ] Safe-area spacing is correct.
- [ ] Focused tasks hide the nav only when a clear exit path exists.

### Components
- [ ] Button sizes and states are consistent.
- [ ] Inputs have labels and clear errors.
- [ ] Cards have consistent shape/elevation.
- [ ] Sheets and dialogs work on narrow screens.
- [ ] Icon sizes and stroke weights are consistent.

### Interaction
- [ ] Motion reinforces user action.
- [ ] No animation blocks task completion.
- [ ] Swipe has button alternatives.
- [ ] Feedback is clear for success and failure.
- [ ] Reduced-motion preference is respected.

### Responsive
- [ ] 360 px width has no horizontal overflow.
- [ ] 390 px width feels balanced.
- [ ] 430 px width does not stretch content awkwardly.
- [ ] Desktop shows a centered mobile experience.
- [ ] Keyboard and safe areas do not cover key actions.

---

## 17. Final Design Quality Bar

The final UI should be recognizable as one cohesive product. It should have:
- A signature fluid wave language.
- A distinctive floating bottom navigation with animated active state.
- A carefully controlled violet/teal/warm palette.
- Modern typography and deliberate spacing.
- Focused task screens for simulator, AR, challenge, and Quick Learning.
- Friendly but professional microcopy.
- Consistent empty, loading, error, and success states.
- A mobile-first composition that remains excellent at 360 px.

**Design test:** if the bottom navigation, typography, color, and wave decoration were removed, the remaining interface should still have a clear hierarchy and be easy to use. Visual polish must reinforce usability—not replace it.
