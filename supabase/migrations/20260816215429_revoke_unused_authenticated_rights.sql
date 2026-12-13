/*
# Remove unused standing rights over submitted personal data

## Purpose
The authenticated role held SELECT, INSERT, UPDATE and DELETE on both tables of
personal data, across all columns. Row level security currently denies the read
and write commands because the only policies are the two FOR INSERT ones, so the
grants were latent rather than live. They are still standing privilege that no
feature needs: the application ships no sign-in screen and never reads or
mutates these tables, it only inserts.

## Findings addressed
- F7: authenticated held unnecessary read, update and delete rights

## Changes
1. Revoke SELECT, UPDATE and DELETE on contact_submissions from authenticated.
2. Revoke SELECT, UPDATE and DELETE on career_applications from authenticated.

## Important Notes
1. INSERT is deliberately kept, because both insert policies are granted TO
   anon, authenticated and removing the grant would make that role list
   inconsistent with the privileges.
2. No application query is affected. Neither service module performs a select,
   update or delete against these tables; both only call .insert(). Operator
   access continues to work through the Supabase dashboard and the service role,
   which bypass these grants.
3. If an authenticated admin area is added later, grant the specific privileges
   back together with the row level security policies that scope them.
*/

REVOKE SELECT, UPDATE, DELETE ON contact_submissions FROM authenticated;
REVOKE SELECT, UPDATE, DELETE ON career_applications FROM authenticated;
