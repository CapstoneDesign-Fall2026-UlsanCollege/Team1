-- Preserve existing teaching-subject links while allowing several subjects per teacher.
-- Normal application startup also upgrades the legacy single-column key when needed.
ALTER TABLE school_teacher_subjects DROP PRIMARY KEY, ADD PRIMARY KEY (teacher_id, course_id);
