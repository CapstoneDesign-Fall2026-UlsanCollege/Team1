# Password reset requests

Students, parents and teachers use **Forgot password?** and submit their login ID and registered email. Matching active accounts get one pending request. All valid submissions receive the same confirmation so account existence is not revealed. Anyone without a saved email must contact the school administrator. Teacher emails are maintained in Accounts → Teacher list → Create/Edit teacher. Existing teachers need a real email entered by an administrator; none are guessed or backfilled.

Administrators open **Requests**, refresh the queue, and review an account holder. Verify identity independently through a trusted school contact or in person before checking the verification box. Enter and confirm a new password, then reset it. Share that password privately with the verified account holder. Requests can also be rejected.

## Security and storage

- New passwords require at least 12 characters and at most 72 UTF-8 bytes.
- Passwords are hashed with bcrypt, never saved as plain text.
- Successful resets invalidate the account holder's existing sessions.
- Only administrators can list or resolve requests.
- Public submissions are limited to five per IP address per 15 minutes in each running backend instance.
- Repeated submissions do not create duplicate pending rows.
- The database update and request completion run in a transaction.
- Reviewed requests retain status, reviewer ID, and review time.
- No email delivery is configured. This is an administrator-reviewed process, not an automatic email reset link.

## Deployment

The backend creates `password_reset_requests` on startup with `CREATE TABLE IF NOT EXISTS`. The database account needs permission to create the table. The equivalent migration is `database/migrations/004_password_reset_requests.sql`. Existing student records are preserved.

## Verification on 2026-10-10

- All 18 backend tests passed, including access control, identity-verification requirement, password byte limits, hashing, session revocation, request replay, rejection, rate limiting, and response privacy.
- Frontend TypeScript check and production build passed.
- Browser checks with mocked API responses passed: request form, confirmation, back to login, admin review verification guard, reset submission, and 390px mobile layout.
- Cloud migration and live database reset have not been tested. After deployment, verify the workflow using a dedicated test student before resetting real student accounts.

## November 29, 2026 repair

Railway returned HTTP 503 from reset requests because a CASE expression comparing student/parent email columns hit incompatible text collations. The reset query now compares normalized role-specific email bytes, avoiding cross-column collation coercion. Teacher account links and active directory status are checked too.

`ensureSchoolSchema` adds nullable `school_teachers.email` only when absent, preserving existing records. Migration 015 is a manual one-time alternative, not an additional step after automatic startup upgrade. Teacher create/edit validates and stores normalized email. Student/parent emails keep their existing profile sources. Parent password resets still require an initial password change; administrator review and session revocation remain enforced.

Checks use fictional isolated data, including mixed email collations, invalid/unknown emails, duplicate requests, inactive teachers and verified administrator resolution. The original October results below are historical; current release evidence is in the linked GitHub repair issue. No automatic email-delivery service has been added.
