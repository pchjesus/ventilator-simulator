# Student Experience Rebuild — Visual & interaction design review (DRAFT)
> Branch: `design/v060-student-experience-rebuild` · Feature base: `feat/v0.6.0-bplus-integrated-learning` (`ff3c8097`) · **UI proposal only; not approved for main**.

## Target learner and guiding task
New nursing learner should be able to (1) identify fixed vs generated data, (2) locate CORE/LAB, (3) discover device settings, (4) enter fictional CASE, without learning a crowded toolbox first. Experienced learner can still enter the equipment immediately. Device configuration and educational waveforms must remain simultaneously inspectable in equipment mode.

## Fresh IA comparison
| Candidate | Main structure | Tradeoff |
|---|---|---|
| A / universal dashboard | all controls, charts, lessons and CASE presented together on first arrival | fast all-at-once scan for experts; high novice cognitive load and tiny text |
| **B / three-purpose learning studio (implemented for review)** | high-clarity entry → 01 equipment / 02 CORE & LAB / 03 CASE, optional layout controls and existing focus mode | clearer initial choice and readable content; experienced operators do one explicit destination click |

## Entirely new visual system
- Distinct studio masthead and editorial training hero; three decorative wave traces are explicitly **illustration, not simulated data**.
- Three large outcome-driven navigation cards, contrast-safe selection rail, micro lift/focus feedback. Existing app.js state events unchanged.
- Restructured explanation hierarchy (student heading → data distinctions → stage wayfinding → CORE/quiz/LAB/CASE), with new typography, spacing, background, borders, affordances and reduced duplication.
- New dark equipment-console visual grammar for fixed seven-readout strip, three continuous graphs and seven settings with unchanged original live DOM.
- Retain native dialog/control/quiz/LAB/CASE handlers and full Boyacto `learn.html`, CSS, JS, state untouched.
- Stagger-free, one-off decorative SVG trace, subtle per-panel entrance, toggle hover/press feedback. No independent animation clock; `prefers-reduced-motion` supported.

## Safety, state, security and scope
- No changes to `src/app.js`, `src/sim-model.js`, source clinical data or grading. No storage, authentication, server or unapproved state migration.
- No claim of real PB980 fidelity, actual observations or validated patient response.
- Keep device setting Pending/Accept/Cancel, CORE 6 / quiz 10, LAB 3 / six questions and CASE 4 / 12 questions. Testing must verify these and original transitions.
- Student web ZIP includes only CSS and existing static runtime; faculty explanations and answer sheets are excluded.
- Original separate Boyacto learning room is a strict invariant.

## Test contract and acceptance
- **Automation:** Node syntax/unit suites; Chromium legacy plus new 320/360/390/700/960/1100/1440 navigation, horizontal overflow, state and reduced-motion; screenshot evidence.
- **Browser visualization:** inspect actual desktop/tablet/mobile images and adjust before user review.
- **NOT RUN until separately conducted:** physical phones, 200% zoom/screen reader, actual learners and professional clinical validation.
- Rollback: target feature-branch base SHA or revert isolated redesign PR. Never merge directly to main before explicit visual acceptance.
- Unresolved product decisions from v0.6.0 PR #35 (worksheet form, external learning-room navigation policy) remain unchanged and unapproved.

## Design Atlas traceability
- `design-kkakgi/guidelines/quick-start/Universal_Visual_Design_v1.3_QUICK_START.md`: task-first IA, two candidate layouts, preserve contracts, test.
- `design-kkakgi/references/MOTION_INDICATOR_ATLAS_v0.1_20261105.md`: active destination ≠ learner completion; tab selected feedback; real state, reduced motion.
- `design-kkakgi/references/UI_MOTION_BEHAVIOR_ADDENDUM_v0.1_20261108.md`: motion is spatial feedback not fictitious calculation.
- `design-kkakgi/references/UI_LAYOUT_FIRST_USE_ATLAS_v0.1_20261111.md`: first-use hierarchy and direct-entry paths.
