/*
# Validate contact submissions at the database instead of only in the browser

## Purpose
The insert policy on contact_submissions used WITH CHECK (true), so a direct
REST request could store a record with privacy_consent = false, with a status
other than 'new' so it never appears in an operator queue, and with unbounded
text in every field. Every one of those rules previously existed only in the
Zod schemas and the service module, both of which run in the browser.

## Findings addressed
- F2: consent could be recorded as not given
- F3: status was client-controlled
- F4: no length bound on any text field

## Changes
1. Replace policy anon_insert_contact with one that requires
   privacy_consent = true, status = 'new', a well-formed email address, and a
   maximum length on every text column.

## Important Notes
1. `message` gets an upper bound only, with no lower bound, because the
   multi-step project form legitimately submits an empty message
   (StartProjectForm maps an absent message to '').
2. Bounds are set well above realistic form input so no legitimate submission
   is rejected: 200 for names and company, 5000 for the free-text message.
3. Role list and command are unchanged, so the public forms keep working.
*/

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;

CREATE POLICY "anon_insert_contact"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    privacy_consent = true
    AND status = 'new'
    AND char_length(company) BETWEEN 1 AND 200
    AND char_length(first_name) BETWEEN 1 AND 100
    AND char_length(last_name) BETWEEN 1 AND 100
    AND char_length(email) BETWEEN 3 AND 254
    AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    AND char_length(country) BETWEEN 2 AND 100
    AND char_length(service) BETWEEN 1 AND 100
    AND char_length(message) <= 5000
    AND char_length(language) BETWEEN 2 AND 5
    AND (phone IS NULL OR char_length(phone) <= 50)
    AND (project_location IS NULL OR char_length(project_location) <= 200)
    AND (team_size IS NULL OR char_length(team_size) <= 50)
    AND (source_page IS NULL OR char_length(source_page) <= 300)
  );
