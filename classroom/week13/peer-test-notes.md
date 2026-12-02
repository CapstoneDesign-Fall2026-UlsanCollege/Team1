# Peer Test Notes

Ansh Sharma (@anshsharma123) reported an assisted setup attempt on November 29. Ujjal Poudel later reported a scoped cross-team review of the hosted application and documentation. A wholly uncoached local setup trial remains pending. [Assistant verification](verification.md) records separate checks.

## Ansh’s assisted setup attempt

- Starting point: fresh clone at `7f399fc`, Windows PowerShell 5.1, Node.js v26.13.0. The setup guide specifies Node.js 24.
- The README link to the Setup Guide was clear. Both package installs and both builds completed.
- Expected: the disposable demo prints its local URL and fixture login details. Actual: startup stopped with `AUTH_SWITCH_PLUGIN_ERROR` for `auth_gssapi_client`. Browser and teacher-to-student checks were unreached.
- Help: AI guidance through the written steps. No teammate walkthrough.
- Next check: verify a supported local configuration on Node.js 24, document how to handle the observed error, and have a reader repeat the step. [Ansh's Week 13 evidence](ansh-week13-individual-evidence.md) and [terminal screenshot](evidence/ansh-week13-setup-blocker.png).

## Ujjal’s cross-team review

- **Tester and access:** Ujjal Poudel (@ujjalpoudel75), Team 4, December 2, 2026 (KST). The reviewer reports using the hosted app, authorized fictional homework, and the public project documents. Exact deployed SHA, device and browser version were not supplied.
- **Steps and result:** Ujjal reported 8/8 scoped cases passed, including public login-page access, signed-in role navigation, fictional teacher-to-student homework read-back after refresh, and finding the setup, architecture, canonical area map and checks. Parent navigation was optional. The documentation check was AI-guided. No specific confusion or fresh screenshots were reported. [Consolidated result](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/120).
- **Limits and next check:** The review did not run a fresh local setup or exercise the canteen draft-to-published-to-withdrawn sequence. [Bal Raju's handoff change](coderraaju-week13-individual-evidence.md) links that sequence and its focused test. [Codex’s isolated MySQL run](evidence/coderraaju-week13-canteen-mysql.txt) passed all 15 tests, including the publication lifecycle. A non-author can repeat the route and record the exact revision and observed result. Permanent setup evidence remains unverified.

## Route for the pending uncoached trial

Begin at [README](../../README.md), then [setup](../../docs/setup-guide.md). If local MySQL privileges permit, run the disposable demo and try teacher homework → student read. Otherwise use a read/understand route: locate the frozen promise, the teacher→student boundary/test in [architecture](../../docs/architecture.md), and the single area map. Record view/understand only if no app was run.

Prefer a student from another team; otherwise a teammate who did not write the instructions. Use approved repository access and fictional data. No private walkthrough first; pause at confusion. Never share credentials or real student data.

| Actual-result field | Current value |
| --- | --- |
| Tester/exact login | Not supplied |
| Date/device/browser/commit | Not supplied |
| Starting state/access route | Tester to record |
| Steps actually attempted | No independent attempt reported |
| Expected | Find safe setup, relevant boundary/check and area map |
| Actual | Pending |
| Worked/confused/help given | Pending observations |
| Access limit and safe direct proof | Pending |
| Observation versus proposed cause | No cause inferred |
| Doc fix and same-step retest | Pending trial |

Galan coordinates a volunteer, not an assumed tester. Due December 2 end of day. If blocked, record exact access limit rather than invent a pass. [Completion criteria](issues-and-reminders.md).


## Local canteen browser check — December 2

Codex used Chromium on the disposable fictional demo at `5dfd7a1`. Fresh student sign-ins showed no published menu after saving a draft, the fictional item priced 75 and marked Available after publication, and no published menu after withdrawal. The owner reloaded and found the item and price retained in the draft. [Browser output](evidence/coderraaju-week13-canteen-browser.txt). Human retest pending.
