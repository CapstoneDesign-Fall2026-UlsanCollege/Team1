# Architecture and handoff

[README](../README.md) → [setup](setup-guide.md) → relevant check below. The [existing audit area map](../classroom/week10/ai-use-and-code-ownership-audit.md#codebase-area-map--current-source-of-truth) remains the single stewardship map. [Week 13 addendum](../classroom/week13/ai-use-and-code-ownership-audit.md) adds evidence without assigning new stewards.

```mermaid
flowchart TD
    B[Vue App and role navigation] --> R[API client: credentials and read deadline]
    R --> E[Express authentication and role scope]
    E --> S[School planning and room conflicts]
    E --> T[Teacher homework and attendance]
    E --> C[Canteen draft and publication]
    S --> DB[(MySQL)]
    T --> DB
    C --> DB
    T --> V[Student and linked-parent reads]
    C --> V
```

| Boundary | Source | Check |
| --- | --- | --- |
| Navigation/dirty forms | `WorkspaceNav.vue`, `ParentWorkspace.vue`, `CanteenWorkspace.vue` | [Local workflow](../classroom/week13/verification.md) |
| Read timeout | `frontend/src/safe-read.ts`, `api.ts` | `frontend/tests/safe-read.test.mjs`; [output](../classroom/week13/evidence/frontend-tests.txt) |
| Authentication/student scope | `backend/src/database-app.ts`, `school-planning.ts` | `backend/tests/school-planning.test.mjs`; [output](../classroom/week13/evidence/school-planning-tests.txt) |
| Timetable/rooms | `backend/src/school-planning.ts`, `school-rooms.ts` | Same suite: conflict and transaction checks |
| Homework/attendance | `backend/src/teacher-workspace.ts` | Same suite; [workflow guide](teacher-daily-workflow.md) |
| Menu publication | `backend/src/canteen-menu.ts`, `DailyMenu.vue` | Same suite and [local receipt](../classroom/week13/verification.md). See [Repeat the canteen publication check](#repeat-the-canteen-publication-check). |
| Hosted build | `Dockerfile`, `railway.json` | [Deployment](deployment.md) |

Cross-area dependency: teacher homework saves preserve class/offering/teacher identity before student/parent reads can expose them. A toast alone does not establish persistence: check a fresh role read. Parent secondary notices/menu failures leave main child records usable. GET requests have a 20-second deadline; writes are not automatically aborted or replayed because a save may already have reached the server.

If a support person is unavailable, use the audit contacts and source/check links above. Another teammate can run the isolated suite and record command, revision and exact observation. Proposed backups remain proposed until accepted; no private walkthrough or dump is required.

Normal startup extends a provisioned schema. The review harness constructs a fictional base schema; it is a bounded demonstration, not permanent install proof. [Current actions](../classroom/week13/issues-and-reminders.md).

## Repeat the canteen publication check

Start with the [disposable demo setup](setup-guide.md#safe-disposable-demonstration) and use fictional fixture accounts. In Daily Menu, save a fictional item as a draft for today's Nepal service date. Open the student canteen view and confirm the draft item is absent. Publish it as the canteen head, then refresh the student view on the same date and check that the item and price appear. Withdraw the menu and refresh the student view again to confirm the item is absent. End the fixture using the setup guide's cleanup step.

For the isolated API equivalent, follow the [setup prerequisites and backend build](setup-guide.md#install-and-configure), then run the following from the repository root with a private local MySQL configuration in `backend/.env` and permission to create and drop the temporary schema.

```powershell
Push-Location backend
$env:RUN_MENU_DB_TESTS='1'
try {
    node --test tests/canteen-menu.test.mjs
} finally {
    Remove-Item Env:RUN_MENU_DB_TESTS
    Pop-Location
}
```

In the [focused test source](../backend/tests/canteen-menu.test.mjs), look for **isolated MySQL daily menu lifecycle** and **draft, publish, edit and unpublish survive database reads**. A successful run reports the lifecycle case with zero failures and skips and removes its own `studenthub_menu_test_...` schema. [Earlier local run](../classroom/week12/evidence/coderraaju-canteen-2026-11-24.txt).
