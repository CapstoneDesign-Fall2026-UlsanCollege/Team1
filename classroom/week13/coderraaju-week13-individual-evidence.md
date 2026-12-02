# Individual Evidence — Bal Raju, Week 13

**Student** Bal Raju (`CoderRaaju`)  
**Team** Team 1 — StudentHub  
**Reporting date** December 2, 2026 (Asia/Seoul)  
**Related issues** [#54 — menu publication](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/54) · [#56 — item availability](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/56) · [#111 — reader handoff](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/111) · [#120 — cross-team review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/120)

## Contribution summary

The Week 13 contribution makes the canteen publication check repeatable for a new reader. Codex traced the published instructions at Bal Raju’s request, added the missing route to the architecture handoff, and verified the focused API suite against a disposable MySQL instance.

| Contribution / result | Direct evidence |
| --- | --- |
| Found where the original handoff stopped short of the focused canteen check | [Before: architecture at 51e8dce](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/51e8dce388429ddca00e35c8499abc5c2ed090b4/docs/architecture.md) |
| Added step-by-step browser instructions, expected outcomes, and a focused MySQL command | [After: repeat the canteen publication check](../../docs/architecture.md#repeat-the-canteen-publication-check) · [PR #121 files](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/pull/121/files) |
| Built the backend and ran the canteen suite with the database case enabled | [Environment and command](evidence/coderraaju-week13-canteen-mysql.txt#L1) · [15 passed, 0 failed, 0 skipped](evidence/coderraaju-week13-canteen-mysql.txt#L102) |
| Confirmed that the test schema was removed | [Schema cleanup](evidence/coderraaju-week13-canteen-mysql.txt#L112) |
| Linked the result in the team's shared records | [Weekly Report](weekly-report.md#individual-contributions) · [Peer Test Notes](peer-test-notes.md#ujjals-cross-team-review) · [Week 13 index](README.md) |

## My Week 13 task

Carry the [Week 12 canteen QA](../week12/coderraaju-week12-individual-evidence.md) into the handoff by giving a new reader a direct route from the README to the publication check. The original architecture row pointed to the general school suite and a local receipt. The update lets a reader find the focused canteen test and repeat it without asking an area steward for the command. [Project README](../../README.md) · [Setup Guide](../../docs/setup-guide.md) · [Canonical codebase area map](../week10/ai-use-and-code-ownership-audit.md#codebase-area-map--current-source-of-truth)

## Frozen demo behavior being checked

**Save a draft → student sees no menu → publish → student sees the menu → edit or update availability → student sees the saved change → withdraw → student sees no menu.**

The check supports the published-canteen portion of the existing StudentHub demo. [Final Demo Roadmap](../final-demo-roadmap.md#final-demo-promise) · [Week 13 final feature list](final-feature-list.md)

## Test environment

| Field | Recorded setup | Evidence |
| --- | --- | --- |
| Documentation review revision | Public GitHub source at `51e8dce`; followed the README, setup, architecture and area map | [Starting README](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/51e8dce388429ddca00e35c8499abc5c2ed090b4/README.md) · [Original architecture](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/51e8dce388429ddca00e35c8499abc5c2ed090b4/docs/architecture.md) |
| Tested revision | Backend and focused test at [`6ba60de`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/6ba60deb1138716846304b5b724454e597b3ccb9) | [Revision in run log](evidence/coderraaju-week13-canteen-mysql.txt#L1) · [Fixture setup in source](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L35) |
| Runtime | Debian 13, Node.js v24.22.3, npm 11.19.1, MySQL 8.4.13 | [Runtime versions](evidence/coderraaju-week13-canteen-mysql.txt#L2) |
| Starting state and access | Disposable localhost MySQL container, random test schema, fictional admin/student/canteen-head accounts and a controlled Nepal service date | [Fixture setup](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L35) · [Test app and sessions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L48) |
| Runner and method | Codex ran the backend build and automated API reads/writes through the local test server. The current run had no browser session. | [Build and test commands](evidence/coderraaju-week13-canteen-mysql.txt#L6) · [API request helper](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L55) |

## Expected and actual results

**15 passed, 0 failed, 0 skipped.** The MySQL lifecycle case ran all 10 nested checks. The results below combine the recorded passing subtests with the assertions in the exact tested source. [Full TAP log](evidence/coderraaju-week13-canteen-mysql.txt)

| Check | Expected result | Actual result | Evidence |
| --- | --- | --- | --- |
| Date, input, hours and reader-window checks | Use Nepal dates and reject invalid values. | The suite accepted the expected Nepal midnight rollover, rejected impossible dates and malformed menu/hour inputs, and verified the five-day reader window. | [Date output](evidence/coderraaju-week13-canteen-mysql.txt#L11) · [Input output](evidence/coderraaju-week13-canteen-mysql.txt#L17) · [Hours output](evidence/coderraaju-week13-canteen-mysql.txt#L23) · [Window output](evidence/coderraaju-week13-canteen-mysql.txt#L96) |
| Role and starting state | Require a signed-in student for the student feed, restrict editing to the canteen role, and start with an empty student menu. | Anonymous student read returned HTTP 401. Admin/student requests to owner menu endpoints returned 403. The student’s initial menu and canteen information were empty. | [Passed subtest](evidence/coderraaju-week13-canteen-mysql.txt#L30) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L63) |
| Save draft | Save in the canteen workspace and keep it hidden from the student. | Save returned HTTP 200. The owner read returned version 1 and price 5000. The student read returned `menu: null`. | [Passed lifecycle](evidence/coderraaju-week13-canteen-mysql.txt#L36) · [Draft assertion](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L76) |
| Publish | Expose the saved menu for the selected service date. | Publish returned HTTP 200. The student response contained the selected service date and an update timestamp. | [Publish assertion](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L81) · [Passed lifecycle](evidence/coderraaju-week13-canteen-mysql.txt#L36) |
| Edit and read back | Show the saved item name and price on a fresh student API read. | The student API returned **Updated fictional meal** and price **6500** after the edit. | [Edit assertion](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L84) · [Passed lifecycle](evidence/coderraaju-week13-canteen-mysql.txt#L36) |
| Withdraw | Hide the menu and keep the saved draft available to the canteen role. | Withdrawal returned HTTP 200. The student read returned `menu: null`. The canteen role retrieved the same date’s record and republished it successfully. | [Withdrawal assertion](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L87) · [Passed lifecycle](evidence/coderraaju-week13-canteen-mysql.txt#L36) |
| Restart and date rollover | Keep the saved menu across restart and hide it from the next day’s student read. | After restart the student read returned the edited item. The next service date returned no student menu. The old date still held price 6500. | [Passed subtest](evidence/coderraaju-week13-canteen-mysql.txt#L42) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L92) |
| Invalid and competing writes | Reject invalid data and prevent a concurrent or stale write from overwriting the saved menu. | Invalid writes returned HTTP 400 without creating a menu. Competing first writes returned one 200 and one 409. A later stale write also returned 409. | [Rollback output](evidence/coderraaju-week13-canteen-mysql.txt#L48) · [Concurrency output](evidence/coderraaju-week13-canteen-mysql.txt#L54) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L99) |
| Sold out and restore | Preserve name and price, leave other dates unchanged, and persist availability after restart. | The student read returned `sold_out` with the same name and price. The earlier date’s status stayed `unknown`. After restoration and restart, the student read returned `available`. | [Passed subtest](evidence/coderraaju-week13-canteen-mysql.txt#L60) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L112) |
| Hours and closure notice | Keep draft details private and show published hours and closure for the correct date. | Student draft read was empty. After publish, Monday opening showed 10:00 and the closure flag was present. The notice cleared from the student response on the next service date. | [Passed subtest](evidence/coderraaju-week13-canteen-mysql.txt#L66) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L123) |
| Item suggestions and copy to days | Suggest current NPR prices and create only missing dates as drafts. | The suggestion returned price 95 and excluded the legacy KRW item. A mixed copy created one missing draft and skipped the existing date. Repeating the copy created zero drafts. | [Suggestions output](evidence/coderraaju-week13-canteen-mysql.txt#L72) · [Copy output](evidence/coderraaju-week13-canteen-mysql.txt#L78) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L137) |
| Legacy currency and cleanup | Preserve the old won price and remove the isolated test schema. | The migrated item stayed **5000 KRW**. The process exited with status 0 and the post-run schema query returned **0 remaining test schemas**. | [Currency output](evidence/coderraaju-week13-canteen-mysql.txt#L84) · [Cleanup output](evidence/coderraaju-week13-canteen-mysql.txt#L112) · [Assertions](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L166) |

## Repeatable test steps

1. Use Node.js 24 and follow the [backend build and local database configuration](../../docs/setup-guide.md#install-and-configure). Use an isolated local MySQL instance with permission to create and drop the fixture schema.
2. From `backend/`, set `RUN_MENU_DB_TESTS=1` and run `node --test --test-reporter=tap tests/canteen-menu.test.mjs`. The [architecture handoff](../../docs/architecture.md#repeat-the-canteen-publication-check) includes the PowerShell version.
3. Check for the **isolated MySQL daily menu lifecycle** result and zero failures and skips. The [test cleanup](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/6ba60deb1138716846304b5b724454e597b3ccb9/backend/tests/canteen-menu.test.mjs#L172) drops the temporary schema. Compare your results with the [Week 13 test output](evidence/coderraaju-week13-canteen-mysql.txt).
4. For a human browser repeat, use the [fictional disposable demo](../../docs/setup-guide.md#safe-disposable-demonstration). Check the student view at draft, publication and withdrawal on the same Nepal service date. Record revision, browser and device, expected and actual results, and any blocker in [Peer Test Notes](peer-test-notes.md).

## Week 13 contribution summary and disposition

The local run verified the canteen-to-student publication boundary on the recorded revision. A non-author browser retest of the revised handoff remains pending. Ujjal Poudel separately reported hosted student and canteen navigation, including access to a published menu and owner controls. His report did not exercise the draft/publish/withdraw sequence or record an exact deployed SHA. [Ujjal’s consolidated report](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/120) · [Published release record](release.md)

The Week 12 iPhone Safari walkthrough and Playwright screenshots retain their original dates and attribution. The Week 13 evidence includes the documentation diff, focused test source, TAP output and the browser run below. Codex reviewed the route, drafted the updates, and ran the automated API and browser checks at Bal Raju’s request. [Week 12 browser and phone evidence](../week12/coderraaju-week12-individual-evidence.md) · [Week 13 AI-use record](ai-use-and-code-ownership-audit.md)


## December 2 — actual local browser result

**Runner and environment** Codex used Playwright with Chromium 156.0.8078.79 on Debian 13, viewport 1280 × 800, against the disposable fictional demo built at [`5dfd7a1`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/5dfd7a12ca80904a9651fbb827672e6fa16c4d2e). The canteen view started with no items. Each student observation used a fresh browser context and sign-in. [Browser output](evidence/coderraaju-week13-canteen-browser.txt)

| Step | Expected | Actual |
| --- | --- | --- |
| Save draft | The canteen head can save the item and the student cannot see it. | Owner showed **Draft · hidden from students**. The student saw the no-published-menu message and the sample item was absent. |
| Publish | The student sees the saved item, price and availability. | A fresh student session showed **Week 13 fictional browser lunch**, price **75**, and **Available**. |
| Withdraw | The student no longer sees the item and the owner retains the draft. | A fresh student session returned to the no-published-menu message. After the owner reloaded, the item and price 75 remained in the unpublished draft. |

**Result** All three browser checks passed locally. An independent human handoff retest remains pending.
