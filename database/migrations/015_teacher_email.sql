-- Runtime ensureSchoolSchema checks and adds this column automatically.
-- Manual alternative: run once only if the column is absent.
ALTER TABLE school_teachers ADD COLUMN email VARCHAR(254) NULL;
