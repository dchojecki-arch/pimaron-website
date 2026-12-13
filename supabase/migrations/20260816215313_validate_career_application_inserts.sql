/*
# Validate career applications at the database instead of only in the browser

## Purpose
The insert policy on career_applications used WITH CHECK (true), so a direct
REST request could store an application with privacy_consent = false, with a
status other than 'new', with unbounded text, and with a cv_path naming an
arbitrary storage object the submitter never uploaded.

## Findings addressed
- F2: consent could be recorded as not given
- F3: status was client-controlled
- F4: no length bound on any text field
- F8: cv_path was an unconstrained client-supplied string

## Changes
1. Replace policy anon_insert_career with one that requires
   privacy_consent = true, status = 'new', a well-formed email address, a
   maximum length on every text column, and a cv_path that either is null or
   matches the same ^cvs/<safe-name>.(pdf|doc|docx)$ shape the storage policy
   now enforces for the object name.

## Important Notes
1. cv_path stays nullable because the CV upload is optional on the form.
2. The cv_path pattern is deliberately identical to the storage policy pattern
   so the two cannot drift apart.
3. Role list and command are unchanged, so the public form keeps working.
*/

DROP POLICY IF EXISTS "anon_insert_career" ON career_applications;

CREATE POLICY "anon_insert_career"
  ON career_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    privacy_consent = true
    AND status = 'new'
    AND char_length(first_name) BETWEEN 1 AND 100
    AND char_length(last_name) BETWEEN 1 AND 100
    AND char_length(email) BETWEEN 3 AND 254
    AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    AND char_length(country) BETWEEN 2 AND 100
    AND char_length(language) BETWEEN 2 AND 5
    AND (phone IS NULL OR char_length(phone) <= 50)
    AND (position IS NULL OR char_length(position) <= 200)
    AND (experience IS NULL OR char_length(experience) <= 200)
    AND (message IS NULL OR char_length(message) <= 5000)
    AND (cv_path IS NULL OR cv_path ~ '^cvs/[A-Za-z0-9._-]{1,120}\.(pdf|doc|docx)$')
  );
