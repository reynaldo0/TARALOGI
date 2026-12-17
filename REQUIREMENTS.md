# REQUIREMENTS.md
# Interactive Learning Platform for Computer Science Students
## Product Requirements Document (PRD) — Mobile-First Local Prototype

**Document status:** Implementation-ready  
**Product type:** Mobile-first learning web application  
**Target platform:** Next.js web app, optimized for mobile browsers  
**Primary language:** Bahasa Indonesia  
**Persistence:** Browser Local Storage  
**Backend requirement:** None  
**Maximum primary pages:** 16

---

## 1. Product Overview

### 1.1 Product vision

Build a polished, interactive learning platform for first-year Computer Science students at Universitas Negeri Jakarta. The application introduces foundational computer science concepts through short learning content, interactive simulators, 3D visualization, problem-solving challenges, and one-handed microlearning.

The experience must feel like a thoughtfully designed mobile application—not a desktop website squeezed into a phone viewport. It should be approachable for new users, visually engaging, easy to navigate with one hand, and responsive to user actions.

### 1.2 Product objective

The prototype must demonstrate that a student can:

1. Create a local demo account or sign in using a demo account.
2. Discover learning modules and continue a lesson.
3. Practice number-system conversion and memory-addressing concepts.
4. Explore a 3D visualization experience with a reliable fallback.
5. Complete problem-solving challenges and review feedback.
6. Learn in short sessions using swipe-based Quick Learning.
7. Find help through tutorials, Help System, FAQ, and a local chatbot.
8. Retain learning progress and preferences after refreshing the browser.

### 1.3 Product positioning

**A friendly, hands-on learning companion for foundational computer science.**

The product should balance academic credibility with a playful, contemporary visual language. It must not look childish, overly corporate, or like a generic admin dashboard.

---

## 2. Source of Product Requirements

This specification is grounded in the two supplied project documents:

- **Analisis Model Kognitif dalam Rancangan Antarmuka UI/UX Aplikasi.**
- **Laporan Rencana Penerapan User Support dalam Rancangan Antarmuka UI/UX Aplikasi.**

The source documents define four core learning features:

1. Interactive Simulator.
2. AR-Based Visualization.
3. Problem Solving Challenge.
4. One-Handed Microlearning / Quick Learning Mode.

They also define four cognitive models for evaluating the experience:

- Cognitive Load Theory.
- GOMS.
- Norman's Seven Stages of Action.
- Mental Model.

And five user-support mechanisms:

- Help System.
- Tutorial / Interactive Onboarding.
- FAQ.
- Error Messages.
- Chatbot / AI Learning Assistant.

The prototype must preserve these product concepts. Where real device capabilities or online services are unavailable, the application must provide an honest local demonstration rather than imply that a production service exists.

---

## 3. Users and Usage Context

### 3.1 Primary users

First-year Computer Science students who are learning foundational topics and may be unfamiliar with some interactive learning tools.

### 3.2 User needs

- Understand concepts without reading dense blocks of text.
- Know what action to take next.
- See how a calculation or simulation reaches its result.
- Receive clear feedback after submitting an answer.
- Learn in short sessions on a mobile phone.
- Recover from errors without losing context.
- Access help without abandoning the current learning task.

### 3.3 Mobile usage context

Assume users may:
- Hold the device with one hand.
- Use a narrow viewport.
- Have limited attention during short learning sessions.
- Be unfamiliar with AR, 3D manipulation, or swipe conventions.
- Need to revisit a tutorial after initially skipping it.

All essential tasks must remain possible without relying exclusively on gestures.

---

## 4. Scope and Constraints

### 4.1 In scope

- Mobile-first responsive interface.
- Local demo authentication.
- Local profile and preferences.
- Learning catalog and lesson details.
- Interactive number conversion simulator.
- Memory/RAM allocation visual demonstration.
- 3D visualization demo and optional camera capability detection.
- Challenge categories, questions, scoring, and explanations.
- Swipe-based Quick Learning.
- Onboarding and contextual coach marks.
- Help System and FAQ.
- Rule-based local chatbot.
- Error, loading, empty, and success states.
- Local progress and activity history.
- Desktop presentation as a centered mobile preview.

### 4.2 Out of scope

- Real backend or cloud synchronization.
- Production-grade authentication and authorization.
- Online AI inference.
- Real-time multiplayer or leaderboards.
- Server-side analytics.
- Guaranteed AR plane detection on all devices.
- Real user accounts shared across browsers or devices.
- Payment, subscriptions, or external learning management integration.

### 4.3 Non-negotiable constraints

- Maximum 16 primary routes/pages.
- Local-only operation for core prototype flows.
- No API key or external service required to demonstrate the app.
- No dead buttons or decorative controls that pretend to work.
- No false claims that a local chatbot is a live AI service.
- No false claims that a 3D fallback is full AR tracking.
- All primary screens must be usable at 360 px viewport width.

---

## 5. Information Architecture and Page Limits

The application must have no more than 16 primary pages. Dialogs, overlays, bottom sheets, toasts, and embedded assistants do not count as separate pages.

| # | Route | Page | Required capability |
|---:|---|---|---|
| 1 | `/welcome` | Welcome | Product introduction, sign-in and registration entry points |
| 2 | `/login` | Login | Local account sign-in, validation, demo access |
| 3 | `/register` | Register | Create local demo account |
| 4 | `/onboarding` | Onboarding | Three-step introduction, skip and resume |
| 5 | `/home` | Home | Learning overview, resume learning, feature shortcuts |
| 6 | `/learn` | Learning catalog | Four core topic categories, search/filter |
| 7 | `/learn/[slug]` | Lesson detail | Structured lesson content and completion |
| 8 | `/simulator` | Simulator hub | Choose conversion or memory simulator |
| 9 | `/simulator/[type]` | Simulator workspace | Input, step-by-step process, result, history |
| 10 | `/ar` | AR / 3D visualization | Camera guidance, 3D demo, controls, fallback |
| 11 | `/challenge` | Challenge hub | Categories, difficulty, score and progress |
| 12 | `/challenge/[id]` | Challenge session | Question, answer, submit, feedback, explanation |
| 13 | `/quick-learn` | Quick Learning | Swipe cards, progress, recap and mini quiz |
| 14 | `/help` | Help System | Searchable contextual help and tutorial replay |
| 15 | `/faq` | FAQ | Six categories, search, accordion, chatbot handoff |
| 16 | `/profile` | Profile | Local account, statistics, preferences, reset and logout |

### 5.1 Navigation model

Primary bottom navigation:
- Home.
- Learn.
- Practice.
- Quick Learn.
- Profile.

“Practice” opens the Simulator hub, which also links to AR and Challenge. The other feature pages remain directly accessible from relevant cards and shortcuts.

Hide the bottom navigation on focused tasks where it would compete with the activity:
- Login and registration.
- Onboarding overlays where appropriate.
- Quick Learning session.
- Simulator workspace.
- AR / 3D workspace.
- Challenge session.

When hidden, provide a clear back or exit action and a confirmation if leaving would discard an unfinished task.

---

## 6. Functional Requirements

Priority labels:
- **P0:** Essential for a credible working prototype.
- **P1:** Important for completeness and polish.
- **P2:** Enhancement if time permits.

### 6.1 Authentication and session

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| AUTH-01 | P0 | User can register a local demo account. | Valid registration creates a user record and initial progress. |
| AUTH-02 | P0 | User can log in with a local account. | Correct credentials establish a persistent local session. |
| AUTH-03 | P0 | User can enter through a demo account shortcut. | Demo access works without manual account creation. |
| AUTH-04 | P0 | User can log out. | Active session is cleared and user returns to welcome/login. |
| AUTH-05 | P0 | Session survives page refresh. | A valid stored session restores the signed-in state. |
| AUTH-06 | P0 | Protected app pages require a local session. | Unauthenticated access redirects to login. |
| AUTH-07 | P1 | Registration validates duplicate email. | Existing local email cannot be registered twice. |
| AUTH-08 | P1 | Password visibility can be toggled. | User can show/hide password without losing input. |
| AUTH-09 | P1 | Reset demo data is available. | Confirmation precedes clearing local app data. |

**Security note:** local credentials are for a disposable prototype only. Do not store real personal passwords. Do not describe this as secure production authentication. A client-side route guard is a demonstration convenience, not a security boundary.

### 6.2 Onboarding

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| ONB-01 | P0 | First-time users see a three-step introduction. | Steps introduce learning modules, practice tools, and Quick Learning. |
| ONB-02 | P0 | User can skip onboarding. | Skip completes onboarding and opens Home. |
| ONB-03 | P0 | Onboarding completion persists locally. | Refresh does not repeatedly show initial onboarding. |
| ONB-04 | P1 | User can replay the guide from Help. | Replay opens the same guide without deleting progress. |
| ONB-05 | P1 | Contextual coach marks are available. | Simulator, AR, and Quick Learning can show contextual tips. |

### 6.3 Home and learning catalog

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| LEARN-01 | P0 | Home shows a personalized greeting. | Name comes from the active local profile. |
| LEARN-02 | P0 | Home shows learning progress. | Progress derives from stored completed lessons/challenges. |
| LEARN-03 | P0 | Home provides shortcuts to four core features. | Each shortcut opens the correct destination. |
| LEARN-04 | P0 | Catalog displays four required topic categories. | Programming, Algorithms, Number Systems, Memory Addressing are present. |
| LEARN-05 | P0 | User can open lesson detail. | Selected lesson content and metadata render correctly. |
| LEARN-06 | P0 | User can mark a lesson complete. | Completion is stored and reflected on Home and Catalog. |
| LEARN-07 | P1 | User can search or filter lessons. | Results update based on query/category. |
| LEARN-08 | P1 | Lesson page links to related practice. | CTA opens the relevant simulator or challenge. |

### 6.4 Interactive Simulator

The simulator must clearly separate **input**, **process**, and **result**. It must show a successful execution state and explain the result in understandable steps.

#### Number conversion

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| SIM-01 | P0 | User can choose a conversion type. | At least decimal↔binary and decimal↔hexadecimal are available. |
| SIM-02 | P0 | User can enter a value and execute conversion. | Valid input returns the mathematically correct result. |
| SIM-03 | P0 | Invalid input is rejected with actionable guidance. | Invalid characters/ranges produce an inline error. |
| SIM-04 | P0 | Result includes a step-by-step explanation. | User can understand how the output was obtained. |
| SIM-05 | P1 | Recent conversions are stored locally. | History survives refresh and can be cleared. |

#### Memory / RAM simulation

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| SIM-06 | P0 | User can enter supported memory parameters. | Fields have labels, units, and examples. |
| SIM-07 | P0 | System visualizes memory blocks/allocation. | Diagram reflects the selected input and computed output. |
| SIM-08 | P0 | System explains the allocation result. | Output is accompanied by a concise explanation. |
| SIM-09 | P1 | User can reset the simulation. | Inputs and visual state return to defaults. |

The exact educational model and assumptions used by the RAM simulator must be stated in the interface. Do not imply a complete operating-system memory manager if the prototype demonstrates only a simplified allocation model.

### 6.5 AR-Based Visualization

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| AR-01 | P0 | AR page explains the interaction before camera use. | User sees concise instructions and a deliberate start action. |
| AR-02 | P0 | 3D Demo Mode is always available. | The feature remains usable without camera permission. |
| AR-03 | P0 | 3D object supports visible interaction. | Rotate, zoom, and reset controls work. |
| AR-04 | P0 | Camera errors have a recovery path. | Permission denial/unavailable camera shows Demo 3D action. |
| AR-05 | P1 | Camera is requested only after explicit user action. | No unsolicited camera prompt on page load. |
| AR-06 | P1 | Object labels and explanations are available. | User can identify the concept represented. |

If true AR plane tracking is not implemented, label the fallback **3D Demo** or **Visualisasi 3D**, not “AR aktif”. Camera availability does not itself mean AR tracking is implemented.

### 6.6 Problem Solving Challenge

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| CH-01 | P0 | Challenge hub provides categories. | Logic, algorithms, programming, and number systems are available. |
| CH-02 | P0 | User can choose a difficulty. | Easy, medium, and hard are distinguishable. |
| CH-03 | P0 | User can open and answer a challenge. | Question and answer control match the question type. |
| CH-04 | P0 | Submission produces feedback. | Correct/incorrect state and explanation are shown. |
| CH-05 | P0 | Score and completion are stored locally. | Progress updates after submission. |
| CH-06 | P1 | User can proceed to the next question. | Next action is available after feedback. |
| CH-07 | P1 | User can review completed challenges. | Profile or challenge hub shows stored results. |

Provide at least three seeded questions per category, with varied difficulty and explanations.

### 6.7 Quick Learning Mode

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| QUICK-01 | P0 | Quick Learning presents short learning cards. | Each card focuses on one key idea. |
| QUICK-02 | P0 | User can swipe right to continue. | Gesture advances the card with visual feedback. |
| QUICK-03 | P0 | User can swipe left to revisit/review. | Gesture behavior is explained before use. |
| QUICK-04 | P0 | Visible controls provide gesture alternatives. | Previous/next controls work without swiping. |
| QUICK-05 | P0 | Session progress is visible. | Current card and total count are displayed. |
| QUICK-06 | P0 | Session ends with recap and mini quiz. | User sees a completion state and result. |
| QUICK-07 | P1 | Progress persists locally. | Completed session is reflected in profile/home. |
| QUICK-08 | P1 | First-use coach mark demonstrates gestures. | User can dismiss and replay guidance. |

A Quick Learning session should be designed for approximately 2–3 minutes. Avoid requiring a long reading session.

### 6.8 User Support

#### Help System

- Searchable help topics.
- Guidance for getting started, navigation, lessons, simulator, AR, challenges, and Quick Learning.
- Clear “repeat tutorial” action.
- Help can be accessed from relevant pages without losing current work.

#### FAQ

Six required categories:
1. General Information.
2. Learning Materials.
3. Interactive Simulator.
4. AR Visualization.
5. Quick Learning.
6. Problem Solving Challenge.

Requirements:
- Search by keyword.
- Filter by category.
- Accordion expand/collapse.
- Helpful empty search state.
- Link to chatbot when an answer is not available.

#### Error messages

Support the following error families:
- Input Validation Error.
- Learning Error.
- System Error.
- Connection Error.
- AR & Simulator Error.
- Session & Progress Error.

Each error should state:
1. What happened.
2. Why it may have happened, where known.
3. What the user can do next.
4. A recovery action.

Do not use browser `alert()` as the only error UI.

#### Local chatbot

The chatbot is a local rule-based learning assistant, not a connected AI model.

It must support:
- Learning Assistance.
- Feature Guidance.
- Problem Solving Assistance.
- Learning Recommendation.
- General Assistance.

UI requirements:
- Floating assistant entry point.
- Welcome message.
- Suggested quick prompts.
- Message input and send action.
- Conversation history for the current local session.
- Contextual recommendations to relevant pages.
- Honest fallback when no rule matches.

### 6.9 Profile and preferences

- Display active user's name and email.
- Show points, completed lessons, completed challenges, and activity.
- Provide access to Help and FAQ.
- Provide preference controls only when implemented.
- Allow logout.
- Allow reset of demo data after confirmation.
- Explain that clearing browser data may remove locally stored progress.

---

## 7. Data Model and Local Persistence

Use a single namespaced storage layer. Suggested keys:

```text
icl_users
icl_session
icl_progress_<userId>
icl_preferences_<userId>
icl_simulator_history_<userId>
icl_challenge_results_<userId>
icl_quick_learning_<userId>
icl_onboarding_<userId>
```

Suggested TypeScript models:

```ts
export type DemoUser = {
  id: string;
  name: string;
  email: string;
  password: string; // prototype only; never use real credentials
  createdAt: string;
};

export type LocalSession = {
  userId: string;
  createdAt: string;
};

export type UserProgress = {
  completedLessons: string[];
  completedChallenges: string[];
  totalPoints: number;
  streak: number;
  lastActiveDate: string | null;
};

export type SimulatorRecord = {
  id: string;
  type: "number-conversion" | "memory";
  input: Record<string, string | number>;
  result: string;
  createdAt: string;
};

export type ChallengeResult = {
  challengeId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  pointsEarned: number;
  completedAt: string;
};

export type UserPreferences = {
  theme: "light" | "dark" | "system";
  soundEnabled: boolean;
  onboardingCompleted: boolean;
};
```

### Persistence rules

- Parse and validate all stored JSON.
- Handle missing, malformed, or outdated values gracefully.
- Do not access `localStorage` during server rendering.
- Hydrate client state after mount.
- Keep React state synchronized after writes.
- Scope progress to the current local user.
- Logging out clears the active session, not the user's progress.
- Reset demo data requires explicit confirmation.
- Provide sensible defaults if no stored data exists.

### Demo seed data

Include:
- One demo user or a clear demo sign-in path.
- At least four learning categories.
- Several lesson entries in each category.
- At least three challenges per category.
- FAQ entries across all six categories.
- Local chatbot rules and sample prompts.

---

## 8. Technical Requirements

### Stack

- Next.js App Router.
- TypeScript strict mode.
- Tailwind CSS v4.
- Lucide React icons.
- Optional Framer Motion for polished transitions.
- Optional React Three Fiber / Three.js for interactive 3D.
- No external backend or API dependency.

### Architecture expectations

- Reusable UI components.
- Clear separation of data, business logic, storage, and presentation.
- Typed route data.
- Small focused components.
- Consistent error handling.
- No giant page component containing the entire application.
- No fake controls or placeholder links.

### Suggested folder structure

```text
src/
  app/
    (public)/
      welcome/page.tsx
      login/page.tsx
      register/page.tsx
    (app)/
      layout.tsx
      onboarding/page.tsx
      home/page.tsx
      learn/page.tsx
      learn/[slug]/page.tsx
      simulator/page.tsx
      simulator/[type]/page.tsx
      ar/page.tsx
      challenge/page.tsx
      challenge/[id]/page.tsx
      quick-learn/page.tsx
      help/page.tsx
      faq/page.tsx
      profile/page.tsx
  components/
    app-shell/
    navigation/
    ui/
    learning/
    simulator/
    challenge/
    visualization/
    support/
  context/
    AuthProvider.tsx
    AppStateProvider.tsx
  data/
    lessons.ts
    challenges.ts
    faqs.ts
    helpTopics.ts
    chatbotRules.ts
  hooks/
    useAuth.ts
    useLocalStorage.ts
    useProgress.ts
  lib/
    storage.ts
    auth.ts
    progress.ts
    simulator.ts
    validation.ts
  types/
    index.ts
```

This is a suggested organization, not a requirement to create empty abstractions. Add a module only when it has a clear responsibility.

---

## 9. UX and Cognitive Design Requirements

The source project uses four cognitive models. Translate them into concrete interface decisions.

### 9.1 Cognitive Load Theory

- Split complex content into short sections.
- Separate simulator input, process, and result.
- Use progressive disclosure for advanced information.
- Keep AR instructions concise and contextual.
- Present one key idea per Quick Learning card.
- Avoid simultaneous dense text, controls, and visual explanations.

### 9.2 GOMS

- Reduce unnecessary steps for common tasks.
- Make the next action obvious.
- Keep navigation patterns consistent.
- Avoid asking users to repeat selections unnecessarily.
- Provide direct routes from lessons to relevant practice.

### 9.3 Norman's Seven Stages of Action

- Make goals and available actions visible.
- Provide clear affordances for controls.
- Show processing or execution status.
- Confirm successful simulator execution.
- Confirm challenge submission.
- Explain outcomes and provide next steps.
- Make undo, retry, reset, or recovery available where appropriate.

### 9.4 Mental Model

- Use familiar icons and labels.
- Use consistent answer controls across challenge types where possible.
- Explain swipe direction before relying on it.
- Show recognizable rotate/zoom controls in 3D.
- Use familiar calculator-like input patterns for conversions.

---

## 10. Responsive and Accessibility Requirements

### Viewport targets

Test at:
- 360 × 800.
- 375 × 812.
- 390 × 844.
- 412 × 915.
- 430 × 932.

### Responsive behavior

- No horizontal scrolling at target widths.
- Content respects safe-area insets.
- Bottom navigation never covers page actions.
- Keyboard does not obscure critical form controls.
- Use `100dvh` where appropriate.
- Use scrollable content regions carefully.
- Desktop displays a centered mobile app canvas with a neutral outer background.

### Accessibility

- Semantic HTML.
- Labels for every form control.
- Accessible names for icon-only buttons.
- Visible keyboard focus.
- Adequate text contrast.
- Status not conveyed by color alone.
- Minimum touch target around 44 × 44 px.
- Swipe actions have button alternatives.
- Respect reduced-motion preferences.
- Avoid essential content inside hover-only interactions.

---

## 11. Quality Assurance and Acceptance

### Functional QA

- [ ] Register creates a local user.
- [ ] Login works with valid credentials.
- [ ] Invalid login displays helpful feedback.
- [ ] Demo access works.
- [ ] Session persists after refresh.
- [ ] Logout clears active session.
- [ ] Protected pages redirect when signed out.
- [ ] Onboarding state persists and can be replayed.
- [ ] Bottom navigation routes correctly.
- [ ] Active navigation matches current route.
- [ ] Learning catalog and details work.
- [ ] Lesson completion persists.
- [ ] Number conversions return correct results.
- [ ] Invalid simulator inputs are rejected.
- [ ] RAM demo responds to input.
- [ ] Simulator history persists.
- [ ] 3D demo works without camera permission.
- [ ] Camera is requested only after user action.
- [ ] Challenge scoring and feedback work.
- [ ] Quick Learning swipe and buttons work.
- [ ] Quick Learning progress persists.
- [ ] Help and FAQ search work.
- [ ] FAQ accordions work.
- [ ] Chatbot responds to supported local prompts.
- [ ] Chatbot fallback is honest and useful.
- [ ] Reset data asks for confirmation.
- [ ] No visible control is inert.

### Visual QA

- [ ] Mobile layout is the primary design.
- [ ] 360 px width has no overflow.
- [ ] Bottom navigation has a distinctive active state.
- [ ] Wave/organic shapes are responsive and do not obstruct content.
- [ ] Typography hierarchy is consistent.
- [ ] Cards and controls use consistent radii.
- [ ] Empty, loading, error, and success states are designed.
- [ ] Motion is smooth and not excessive.
- [ ] Desktop is a mobile preview, not a separate dashboard.

### Engineering QA

- [ ] TypeScript build passes.
- [ ] Production build passes.
- [ ] No hydration mismatch from Local Storage.
- [ ] No uncaught runtime errors in primary flows.
- [ ] Malformed Local Storage data does not crash the app.
- [ ] Dynamic routes handle unknown IDs/slugs.
- [ ] No external API is required for core flows.

---

## 12. Delivery Definition

The prototype is ready for presentation when:
- All 16 or fewer primary pages are implemented.
- The four learning features are demonstrable.
- All five user-support mechanisms are accessible.
- Authentication and progress work locally.
- Every visible control has a meaningful behavior.
- The app is polished at common mobile widths.
- The limitations of local authentication, chatbot, and AR/3D mode are communicated honestly.
- The app can be started locally using the documented development command.

**Final product standard:** a cohesive, attractive, interactive mobile learning prototype suitable for a UI/UX presentation and live demonstration.
