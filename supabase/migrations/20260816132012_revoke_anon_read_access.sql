/*
# Revoke SELECT, UPDATE, DELETE from anon on submission tables

## Purpose
Ensure the anon role (public visitors) can ONLY insert submissions
and can never read, modify, or delete them — even if RLS policies
were accidentally changed in the future. This is defense-in-depth.

## Changes
1. Revoke SELECT, UPDATE, DELETE from `anon` on `contact_submissions`
2. Revoke SELECT, UPDATE, DELETE from `anon` on `career_applications`
3. Keep INSERT granted to `anon` (needed for public form submissions)

## Important Notes
1. RLS is still enabled and only INSERT policies exist for anon.
2. Even without these revokes, RLS would block SELECT/UPDATE/DELETE
   because there are no matching policies. But revoking the table-level
   privileges adds a second layer of security.
3. The `authenticated` role retains all privileges for future admin use.
*/

REVOKE SELECT ON contact_submissions FROM anon;
REVOKE UPDATE ON contact_submissions FROM anon;
REVOKE DELETE ON contact_submissions FROM anon;

REVOKE SELECT ON career_applications FROM anon;
REVOKE UPDATE ON career_applications FROM anon;
REVOKE DELETE ON career_applications FROM anon;
