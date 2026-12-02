# Bal Raju — Week 13 individual evidence

**GitHub** @CoderRaaju  
**Team** Team 1 — StudentHub  
**Date** December 2, 2026 (KST)

## Contribution

Added a reader route for verifying how a canteen head's publication choices affect what a student sees. The route starts from the README and reuses the existing setup guide and canonical area map. It gives the reader a fictional-data workflow, the focused API test command, and expected results. This covers the published-canteen portion of the [frozen final demo promise](../final-demo-roadmap.md#final-demo-promise).

## Bounded documentation check

**Checked revision** [`51e8dce`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/51e8dce388429ddca00e35c8499abc5c2ed090b4)  
**Access and runner** Public GitHub source, reviewed by Codex at Bal Raju's request. The initial documentation check was read-only. The follow-up MySQL run is recorded below.

| Step | Expected | Observed on the reviewed revision |
| --- | --- | --- |
| Start from the [README](../../README.md) | Find setup and the architecture/area map. | The README links all three. The architecture page also links the [canonical area map](../week10/ai-use-and-code-ownership-audit.md#codebase-area-map--current-source-of-truth). |
| Follow the Menu publication row in [architecture](../../docs/architecture.md) | Find the focused check for draft visibility, publication, and withdrawal. | The row pointed to the general school suite and the local verification receipt. The focused canteen lifecycle test and its opt-in command were not linked there. |
| Inspect the [focused test source](../../backend/tests/canteen-menu.test.mjs) | Confirm it covers the same publication boundary. | The source asserts that an unpublished draft is hidden, publishing exposes the item to the student, and unpublishing hides it again. The MySQL lifecycle case requires `RUN_MENU_DB_TESTS=1`. |

## Change and remaining verification

The [updated architecture route](../../docs/architecture.md#repeat-the-canteen-publication-check) now gives both the fictional browser sequence and the focused MySQL command. The [Week 12 result](../week12/coderraaju-week12-individual-evidence.md) remains dated historical evidence. [Ujjal's Week 13 review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/120) reports hosted canteen and student navigation. It did not run the publication lifecycle. A non-author retest of the new instructions is pending. [Shared Peer Test Notes](peer-test-notes.md).

## Focused MySQL verification

Codex ran the suite on December 2, 2026 (KST), at [`6ba60de`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/6ba60deb1138716846304b5b724454e597b3ccb9) using Node.js 24.22.3 and MySQL 8.4.13 in an isolated local container with fictional data. The backend build succeeded. The focused test reported **15 passed, 0 failed, 0 skipped**, including the draft, publish, edit and withdrawal read-back case. The test schema count was zero after the suite. [Full TAP output](evidence/coderraaju-week13-canteen-mysql.txt).

**AI assistance** Codex ran the focused suite, traced the written route, checked the test source, and drafted the documentation at Bal Raju's request. This record makes no claim that Bal Raju personally ran a browser or database test in Week 13.
