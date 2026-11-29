# Peer Test Notes

Ansh Sharma (@anshsharma123) reported an assisted setup attempt on November 29. The uncoached handoff trial remains pending. [Assistant verification](verification.md) records separate checks.

## Ansh’s assisted setup attempt

- Starting point: fresh clone at `7f399fc`, Windows PowerShell 5.1, Node.js v26.13.0. The setup guide specifies Node.js 24.
- The README link to the Setup Guide was clear. Both package installs and both builds completed.
- Expected: the disposable demo prints its local URL and fixture login details. Actual: startup stopped with `AUTH_SWITCH_PLUGIN_ERROR` for `auth_gssapi_client`. Browser and teacher-to-student checks were unreached.
- Help: AI guidance through the written steps. No teammate walkthrough.
- Next check: verify a supported local configuration on Node.js 24, document how to handle the observed error, and have a reader repeat the step. [Ansh's Week 13 evidence](ansh-week13-individual-evidence.md) and [terminal screenshot](evidence/ansh-week13-setup-blocker.png).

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
