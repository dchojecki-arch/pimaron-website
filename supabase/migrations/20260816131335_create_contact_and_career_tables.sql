/*
# Create contact_submissions and career_applications tables

## Purpose
Enables public website visitors to submit B2B contact inquiries and career
applications. Submissions are write-only from the public internet — visitors
can INSERT but never SELECT, UPDATE, or DELETE. All reads are restricted to
authenticated (admin) users via the service role or a future admin panel.

## 1. New Tables

### contact_submissions
- `id` (uuid, PK, auto-generated)
- `created_at` (timestamptz, defaults to now())
- `company` (text, required) — company name
- `first_name` (text, required)
- `last_name` (text, required)
- `email` (text, required) — business email
- `phone` (text, nullable) — optional phone
- `country` (text, required)
- `service` (text, required) — which service they're interested in
- `project_location` (text, nullable) — where the project is
- `estimated_start_date` (date, nullable) — when they want to start
- `team_size` (text, nullable) — estimated team size range
- `message` (text, required) — the inquiry body
- `language` (text, required) — submission language (en/de/pl)
- `source_page` (text, nullable) — which page the form was submitted from
- `privacy_consent` (boolean, required, default false)
- `privacy_consent_timestamp` (timestamptz, nullable) — when consent was given
- `status` (text, required, default 'new') — workflow status

### career_applications
- `id` (uuid, PK, auto-generated)
- `created_at` (timestamptz, defaults to now())
- `first_name` (text, required)
- `last_name` (text, required)
- `email` (text, required)
- `phone` (text, nullable)
- `country` (text, required)
- `position` (text, nullable) — area of interest / desired position
- `experience` (text, nullable) — years or description of experience
- `message` (text, nullable) — cover note
- `cv_path` (text, nullable) — storage path to uploaded CV file
- `language` (text, required) — submission language
- `privacy_consent` (boolean, required, default false)
- `privacy_consent_timestamp` (timestamptz, nullable)
- `status` (text, required, default 'new')

## 2. Security (RLS)

Both tables have RLS enabled. Policies:
- INSERT: `TO anon, authenticated` with `WITH CHECK (true)` — public visitors
  can submit. No auth required to submit.
- SELECT/UPDATE/DELETE: NO policies for anon — only the service role
  (which bypasses RLS) or authenticated admin users can read/manage
  submissions. This means the public cannot list, read, or browse
  submissions under any circumstances.

## 3. Important Notes
1. The `status` column defaults to 'new' so every submission starts in the
   same workflow state.
2. `privacy_consent` defaults to false; the application sets it to true and
   records the timestamp when the user checks the consent box.
3. No user_id column — these are public submissions, not tied to accounts.
4. Indexes on created_at and status for admin querying efficiency.
*/

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  company text NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text NOT NULL,
  service text NOT NULL,
  project_location text,
  estimated_start_date date,
  team_size text,
  message text NOT NULL,
  language text NOT NULL,
  source_page text,
  privacy_consent boolean NOT NULL DEFAULT false,
  privacy_consent_timestamp timestamptz,
  status text NOT NULL DEFAULT 'new'
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Insert-only policy for anon (public can submit, never read)
DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;
CREATE POLICY "anon_insert_contact"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Create career_applications table
CREATE TABLE IF NOT EXISTS career_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text NOT NULL,
  position text,
  experience text,
  message text,
  cv_path text,
  language text NOT NULL,
  privacy_consent boolean NOT NULL DEFAULT false,
  privacy_consent_timestamp timestamptz,
  status text NOT NULL DEFAULT 'new'
);

ALTER TABLE career_applications ENABLE ROW LEVEL SECURITY;

-- Insert-only policy for anon (public can submit, never read)
DROP POLICY IF EXISTS "anon_insert_career" ON career_applications;
CREATE POLICY "anon_insert_career"
ON career_applications FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Indexes for admin querying
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_career_applications_created_at ON career_applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_career_applications_status ON career_applications(status);
