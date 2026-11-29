# Ansh Sharma — Week 13 individual evidence

I attempted the StudentHub handoff on November 29, 2026, as `@anshsharma123`. I used a fresh GitHub clone at [7f399fc](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/commit/7f399fc7270c20bbbb926f463625fbf276a623e4) on a Windows PC with PowerShell 5.1. AI helped me navigate and interpret the written steps. I received no teammate walkthrough.

## What I tried

- I found the [Setup Guide](../../docs/setup-guide.md) in the [README](../../README.md) without difficulty.
- Backend and frontend dependency installs completed. npm reported 98 and 80 packages added respectively and zero vulnerabilities for each install. The backend install also printed an install-script warning for esbuild.
- The guide specifies Node.js 24. My PC ran Node.js v26.13.0, so this run only records behavior on that version.
- The backend TypeScript build completed. The frontend production build completed in 1.47 seconds with a Vite warning about a JavaScript chunk larger than 500 kB.

## Where setup stopped

From `backend`, I ran `node --env-file=.env .\scripts\teacher-review.mjs` for the disposable demo. I expected the terminal to print `http://127.0.0.1:3019/` and temporary fictional account details. The process exited before printing either. It returned `AUTH_SWITCH_PLUGIN_ERROR` and reported that the server requested the unknown authentication plugin `auth_gssapi_client`.

[Terminal screenshot showing the frontend build and startup error](evidence/ansh-week13-setup-blocker.png)

The local setup was blocked at database authentication. I did not reach the browser or attempt the teacher-to-student homework workflow. No temporary credentials were displayed. This run leaves the application workflow and the behavior on Node.js 24 unverified.

## Suggested next check

The written route did not tell me what to do when the database requested this plugin. For [Issue #111](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team1/issues/111), the setup owner can verify the disposable route on Node.js 24 with a supported local database configuration and document what a reader should do if authentication fails. A reader can then retry the same step using the updated guide.

I performed the steps on my PC and captured the screenshot. AI helped interpret the guide and prepare this report.
