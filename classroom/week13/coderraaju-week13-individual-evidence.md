# Bal Raju — Week 13 individual evidence

**GitHub** @CoderRaaju  
**Team** Team 1 — StudentHub  
**Date** December 2, 2026 (KST)

## Contribution

Added a reader route for verifying how a canteen head's publication choices affect what a student sees. The route starts from the README and reuses the existing setup guide and canonical area map. It gives the reader a fictional-data workflow, the focused API test command, and expected results. This covers the published-canteen portion of the [frozen final demo promise](../final-demo-roadmap.md#final-demo-promise).

## Bounded documentation check

**Checked revision** [`51e8dce`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/51e8dce388429ddca00e35c8499abc5c2ed090b4)  
**Access and runner** Public GitHub source, reviewed by Codex at Bal Raju's request. No application sign-in or local MySQL run was performed for this check.

| Step | Expected | Observed on the reviewed revision |
| --- | --- | --- |
| Start from the [README](../../README.md) | Find setup and the architecture/area map. | The README links all three. The architecture page also links the [canonical area map](../week10/ai-use-and-code-ownership-audit.md#codebase-area-map--current-source-of-truth). |
| Follow the Menu publication row in [architecture](../../docs/architecture.md) | Find the focused check for draft visibility, publication, and withdrawal. | The row pointed to the general school suite and the local verification receipt. The focused canteen lifecycle test and its opt-in command were not linked there. |
| Inspect the [focused test source](../../backend/tests/canteen-menu.test.mjs) | Confirm it covers the same publication boundary. | The source asserts that an unpublished draft is hidden, publishing exposes the item to the student, and unpublishing hides it again. The MySQL lifecycle case requires `RUN_MENU_DB_TESTS=1`. |

## Change and remaining verification

The [updated architecture route](../../docs/architecture.md#repeat-the-canteen-publication-check) now gives both the fictional browser sequence and the focused MySQL command. The [Week 12 result](../week12/coderraaju-week12-individual-evidence.md) remains dated historical evidence. [Ujjal's Week 13 review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/120) reports hosted canteen and student navigation. It did not run the publication lifecycle. A non-author retest of the new instructions is pending. [Shared Peer Test Notes](peer-test-notes.md).

**AI assistance** Codex traced the written route, checked the test source, and drafted the documentation at Bal Raju's request. This record makes no claim that Bal Raju personally ran a browser or database test in Week 13.
