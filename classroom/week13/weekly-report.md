# Week 13 weekly report

Team 1 — StudentHub. November 28, 2026. Sprint 3: QA/handoff. Documentation homework due December 2, end of day, Asia/Seoul.

## Goal and result

Keep the [final promise](../final-demo-roadmap.md#final-demo-promise) fixed. Replace outdated README/personal paths with current roles, evidence, honest limits and a reader route. Update [main roadmap](../../roadmap.md) to reflect handoff rather than old release assumptions.

- [README](../../README.md), [setup](../../docs/setup-guide.md), [architecture](../../docs/architecture.md).
- [Single area map](../week10/ai-use-and-code-ownership-audit.md#codebase-area-map--current-source-of-truth), [AI addendum](ai-use-and-code-ownership-audit.md).
- [Feature list](final-feature-list.md), [verification](verification.md), [peer notes](peer-test-notes.md), [handoff](final-handoff.md).
- [Release](release.md), [issues/reminders](issues-and-reminders.md).
- [outer_person review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/blob/main/classroom/week13/special_thanks_to_ujjjal.md)

[Code b258c29](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/b258c29) unifies role navigation/styles, protects drafts and recovers from slow/partial reads. 49 frontend and 47 isolated school tests passed; build outputs linked in verification. [Week 12 pictures](../week12/bishal_check/README.md) are historical.

### Student and Parent video guides

Bal Raju recorded and uploaded the Student and Parent walkthroughs on December 2. Both are linked under **Using Video Guidance** in the [StudentHub README](../../README.md) and stored together in [classroom/User_guideline/Videos](../User_guideline/Videos/).

- Student walkthrough — [Watch on Google Drive](https://drive.google.com/file/d/1bVMpQP2zX_ykx6nxDsdCMM_p9BppnmA5/view?usp=sharing) · [GitHub MP4](../User_guideline/Videos/Recording%202026-12-02%20125232.mp4)
- Parent walkthrough — [Watch on Google Drive](https://drive.google.com/file/d/18Q0IbmNkHV_Ul7O_q90eBsXrvJpKIHZR/view?usp=sharing) · [GitHub MP4](../User_guideline/Videos/Recording%202026-12-02%20130647.mp4). Parent access remains optional in the final demo.

## Individual contributions

| Student | Current evidence | Confirmation |
| --- | --- | --- |
| Galan Bishal (@bishal482) | Directed priorities, requested course/README/roadmap work and publication; [receipt](individual-evidence.md) | Codex implementation/testing disclosed |
| Ansh Sharma (@anshsharma123) | Attempted the fresh-clone handoff. Installs and builds completed, then the disposable demo stopped at database authentication. Also recorded the [Ansh Admin and Teacher guide](../Ansh%20Admin%20and%20Teacher%20guide/). | [Ansh's Week 13 evidence](ansh-week13-individual-evidence.md) with terminal screenshot. AI setup guidance disclosed. |
| Buddha Raj Giri (@BudhaRajgiri) | Reviewed the README, setup guide, architecture handoff and canonical area map; needed guided explanation of the frontend/API/backend/database connection. | [Individual review evidence](evidence/BudhaRajgiri/Week13-Individual-Evidence.md). No fresh setup, tests, deployment check or independent handoff is claimed. |
| Bal Raju (@CoderRaaju) | Added a repeatable handoff route for canteen publication and student read-back, with the focused test linked from architecture. Recorded and uploaded the [Student and Parent video guides](#student-and-parent-video-guides). | [Week 13 individual evidence](coderraaju-week13-individual-evidence.md). Codex reviewed sources and drafted the change. [Isolated MySQL output](evidence/coderraaju-week13-canteen-mysql.txt) records 15 passes, 0 failures, 0 skips (Codex-run). [Local browser output](evidence/coderraaju-week13-canteen-browser.txt) records draft, publish and withdrawal checks passed (Codex-run). Human retest pending. |


## Risks and next actions

Permanent baseline/first-admin artifacts remain absent despite historical #77 closure. Disposable fictional demo is available but is not a permanent-install fallback. Ansh’s assisted attempt identified a local database authentication blocker. [Ujjal's cross-team review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/120) reports 8/8 scoped cases passed, including hosted role navigation and fictional homework read-back. Exact deployed revision and a wholly uncoached local setup trial remain unverified. No permanent-install fallback verified. [Definitions of Done/reminders](issues-and-reminders.md).

Earlier QA: [Galan result](../week12/galan-qa-result.md), [Week 12 report](../week12/weekly-report.md). Documentation PR review and actual non-author trial are separate from prepared documents.

## Publication result

[PR #113](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/pull/113) merged; Railway Active and deployment successful for merge 65b92bf; public login page loaded. Both GitHub checks passed. [Direct revision/run links and observation limits](release.md). #110, #111 and #112 are closed on GitHub. See [Peer Test Notes](peer-test-notes.md) for the scope of the cross-team result and the remaining setup evidence.
