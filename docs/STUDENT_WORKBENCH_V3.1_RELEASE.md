# Student Workbench V3.1 — release candidate

Added: basic/detail display levels, single navigation across concepts, formative quiz, waveform LAB, CASE and review, compact desktop device + lesson panes, explicit mobile equipment/study switch.

Fixed: CASE active menu state and title, and unexpected device/learning panel width changes on lesson transitions.

Preserved: canonical settings pending/accept/cancel, waveform engine, 7 monitoring examples and settings in detailed mode, CORE/LAB/CASE sessions and independent Boyacto learning room. Engine/model/source content modules are unchanged.

Release plan: run prior engine tests against saved legacy markup; add V3.1 browser responsive regression tests against the active index.html; whitelist static web assets only for published Pages. No real PB980 clinical fidelity claim or actual student/phone usability validation.

## Pages publication hardening

GitHub Pages publishes from repository root (not the CI student-only ZIP). Jekyll `_config.yml` now excludes faculty guides, worksheets, source docs, tests, scripts, prototype/legacy assets, and project metadata. Public GitHub repository files remain accessible via GitHub source history; the web site only advertises executable student runtime files. Verify the exact built Pages artifact has no docs, faculty guide, or tests after deployment.
