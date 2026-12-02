# Student Workbench V3.2 — Five learning interiors (design review)

## Boundaries
- Preserve V3.1 header, device console, basic/detail mode, selected layout ratio, committed settings, waveform generator, all 7 readouts/settings, CORE 10 questions, LAB phases, CASE 4 scenarios and Boyacto independent room.
- Refactor only presentation of five learning interiors: concept, formative quiz, waveform LAB, CASE, review; use same styling rules in extra help, circuit and alarm.
- This is NOT question difficulty separation or question rewriting. Basic/detail changes optional explanations, never correctness, scoring, patient values or learning state.

## Presentation
- Concepts: two-column, 6 scannable topics where pane width allows; one column on mobile, full explanations in expandable cards.
- Quiz: distinct question / choices / rationale. Visible answer letter; per-option explanations collapsible in basic and initially open in detailed.
- LAB: four-step track tied to existing phase visibility; readable experiment selectors and common-axis plot.
- CASE: selection cards, learn-objective disclosure, patient vignette and questions remain accessible.
- Review: three immediate return actions; no new score or badge.
- Help / Circuit / Alarm: consistent typography and compact panels. Boyacto unchanged.

## Risk / QA
- Existing quiz/CASE renderers recreate elements; idempotent MutationObservers decorate nodes after render without owning events or state.
- Test panel proportions on tab transitions, quiz answer/next, LAB phase, CASE sessions, device edit/pending/accept/cancel, responsive widths and offline review.
- Draft review branch only. No main merge, Pages deployment, scoring changes or new question content.