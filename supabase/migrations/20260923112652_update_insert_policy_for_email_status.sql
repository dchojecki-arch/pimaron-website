/*
# Update insert policy to validate new columns

## Purpose
Ensure anon inserts can only use default values for email_status and
source_form, preventing clients from setting arbitrary status values.

## Changes
- Recreate the anon_insert_contact policy adding checks for:
  - email_status must be 'pending'
  - source_form must be 'contact' or 'rfq'
*/

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;

CREATE POLICY "anon_insert_contact"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    privacy_consent = true
    AND status = 'new'
    AND email_status = 'pending'
    AND source_form IN ('contact', 'rfq')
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
